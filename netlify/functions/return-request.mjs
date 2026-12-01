import { createHash, randomBytes, randomUUID } from 'node:crypto';
import { listJson, readJson, saveJson } from '../lib/storage.mjs';
import { getNotificationEmail, sendTransactionalEmail } from '../lib/email.mjs';

const JSON_HEADERS = { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' };
const reply = (status, data) => new Response(JSON.stringify(data), { status, headers: JSON_HEADERS });
const clean = (value, max = 1200) => typeof value === 'string' ? value.trim().slice(0, max) : '';
const validEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const ALLOWED_TYPES = new Set(['WITHDRAWAL', 'DEFECTIVE', 'DAMAGED', 'WRONG_ITEM', 'OTHER']);
const hash = (value) => createHash('sha256').update(value).digest('hex');

async function rateLimit(request) {
  const ip = request.headers.get('x-nf-client-connection-ip') || request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 'unknown';
  const key = `return-limits/${hash(ip)}`;
  const now = Date.now();
  const previous = await readJson(key).catch(() => null);
  const windowStart = previous?.windowStart && previous.windowStart > now - 60 * 60 * 1000 ? previous.windowStart : now;
  const count = windowStart === previous?.windowStart ? Number(previous?.count || 0) : 0;
  if (count >= 8) return false;
  await saveJson(key, { windowStart, count: count + 1 });
  return true;
}

async function sendRequestEmails(record, confirmationUrl = '') {
  const productLines = (record.items || []).map((item) => `- ${item.productName} / ${item.variantLabel} × ${item.quantity} (SKU ${item.sku})`).join('\n');
  const isNlConfirmation = Boolean(confirmationUrl);
  const customerText = isNlConfirmation
    ? `Bonjour ${record.customerName || ''},\n\nNous avons reçu votre demande d'annulation concernant la commande ${record.orderReference}.\n\nPour confirmer votre demande, utilisez le lien sécurisé :\n${confirmationUrl}\n\nAprès votre confirmation, vous disposerez du délai légal de 14 jours pour renvoyer les produits concernés. Ne renvoyez rien avant d'avoir reçu les instructions de retour.\n\nRéférence de suivi : ${record.id}\n\nSpeed Services`
    : `Bonjour ${record.customerName || ''},\n\nNous avons bien reçu votre demande concernant la commande ${record.orderReference}.\nRéférence de suivi : ${record.id}.\nType : ${record.requestType}.\n\nVotre demande est enregistrée et sera suivie par notre service client. N'expédiez pas de colis avant d'avoir reçu les instructions de retour.\n\nAdresse centralisée des retours (uniquement après accord et instructions) : 34, Avenue de Wagram, 75008 Paris, France.\n\nSpeed Services`;
  const adminText = [
    `Nouvelle demande Speed Services : ${record.id}`,
    `Commande : ${record.orderReference}`,
    `Client : ${record.customerName} (${record.customerEmail})`,
    `Type de client : ${record.customerType}`,
    `Pays : ${record.customerCountry}`,
    `Type de demande : ${record.requestType}`,
    `Statut : ${record.status}`,
    `Date : ${record.createdAt}`,
    '',
    'Articles commandés :',
    productLines || 'Détail non disponible',
    '',
    `Articles indiqués par le client : ${record.itemsConcerned || 'Non précisé'}`,
    `Date de réception déclarée : ${record.receivedDate || 'Non renseignée'}`,
    `Précisions : ${record.details || 'Aucune'}`,
    '',
    `Consulter l'administration : ${process.env.SITE_URL || 'https://speedservices.store'}/admin`,
  ].join('\n');

  const [customerEmailResult, adminEmailResult] = await Promise.all([
    sendTransactionalEmail({
      to: record.customerEmail,
      subject: isNlConfirmation ? `Confirmez votre demande — ${record.orderReference}` : `Demande enregistrée — ${record.orderReference}`,
      text: customerText,
      idempotencyKey: `speedservices-return-customer-${record.id}`,
    }),
    sendTransactionalEmail({
      to: getNotificationEmail(),
      subject: `Nouvelle demande SAV ${record.id} — ${record.orderReference}`,
      text: adminText,
      idempotencyKey: `speedservices-return-admin-${record.id}`,
    }),
  ]);
  return { customerEmailResult, adminEmailResult };
}

async function submitRequest(body, request) {
  if (!await rateLimit(request)) return reply(429, { error: 'Trop de demandes depuis cette connexion. Réessayez plus tard ou contactez notre service client.' });
  if (clean(body.website, 200)) return reply(200, { success: true, requestId: 'received' });

  const reference = clean(body.orderReference, 60).toUpperCase();
  const email = clean(body.email, 160).toLowerCase();
  const requestType = clean(body.requestType, 40).toUpperCase();
  const itemsConcerned = clean(body.itemsConcerned, 1200);
  const details = clean(body.details, 3000);
  const receivedDate = clean(body.receivedDate, 20);

  if (!/^[A-Z0-9-]{5,60}$/.test(reference) || !validEmail(email)) return reply(400, { error: 'Vérifiez la référence de commande et l’adresse e-mail utilisée lors de l’achat.' });
  if (!ALLOWED_TYPES.has(requestType)) return reply(400, { error: 'Type de demande invalide.' });
  if (requestType !== 'WITHDRAWAL' && details.length < 8) return reply(400, { error: 'Merci de décrire brièvement le problème rencontré.' });
  if (receivedDate && !/^\d{4}-\d{2}-\d{2}$/.test(receivedDate)) return reply(400, { error: 'Date de réception invalide.' });

  const order = await readJson(`orders/${reference}`).catch(() => null);
  if (!order || String(order.customer?.email || '').toLowerCase() !== email) return reply(404, { error: 'Commande introuvable avec ces informations. Vérifiez la référence et l’e-mail de commande.' });

  const orderCountry = clean(order.customer?.country, 60) || 'Inconnu';
  const customerType = order.customer?.customerType || (order.customer?.companyName || order.customer?.siret ? 'professional' : 'consumer');
  const euCountries = new Set(['France', 'Belgique', 'Espagne', 'Italie', 'Pays-Bas']);
  const isEuConsumerWithdrawal = requestType === 'WITHDRAWAL' && customerType !== 'professional' && euCountries.has(orderCountry);
  const requiresConfirmation = isEuConsumerWithdrawal && orderCountry === 'Pays-Bas';
  const now = new Date();
  const requestId = `SR-${now.toISOString().slice(0, 10).replaceAll('-', '')}-${randomUUID().slice(0, 8).toUpperCase()}`;
  const selectedItems = Array.isArray(order.items) ? order.items.map((item) => ({
    sku: clean(item.sku, 80),
    productName: clean(item.productName || item.label, 180),
    variantLabel: clean(item.variantLabel || item.label, 180),
    quantity: Number(item.quantity || 0),
  })) : [];
  const confirmationToken = requiresConfirmation ? randomBytes(32).toString('base64url') : '';
  const siteUrl = (process.env.SITE_URL || 'https://speedservices.store').replace(/\/$/, '');
  const confirmationUrl = confirmationToken && siteUrl.startsWith('https://')
    ? `${siteUrl}/retractation?confirmation=${encodeURIComponent(confirmationToken)}`
    : '';

  const record = {
    id: requestId,
    orderReference: reference,
    orderCreatedAt: order.createdAt || null,
    customerName: clean(order.customer?.fullName, 150),
    customerEmail: email,
    customerType,
    customerCountry: orderCountry,
    requestType,
    items: selectedItems,
    itemsConcerned,
    receivedDate: receivedDate || null,
    details,
    status: requiresConfirmation ? 'AWAITING_CUSTOMER_CONFIRMATION' : isEuConsumerWithdrawal ? 'WITHDRAWAL_REQUESTED' : 'NEW',
    requiresConfirmation,
    withdrawalNotifiedAt: isEuConsumerWithdrawal ? now.toISOString() : null,
    returnDeadlineAt: isEuConsumerWithdrawal && !requiresConfirmation ? new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString() : null,
    confirmationTokenHash: confirmationToken ? hash(confirmationToken) : null,
    confirmationExpiresAt: confirmationToken ? new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000).toISOString() : null,
    createdAt: now.toISOString(),
    updatedAt: now.toISOString(),
    adminNote: '',
    customerEmailStatus: 'PENDING',
    adminEmailStatus: 'PENDING',
  };
  await saveJson(`return-requests/${requestId}`, record, { onlyIfNew: true });

  const emailResults = await sendRequestEmails(record, confirmationUrl);
  record.customerEmailStatus = emailResults.customerEmailResult.sent ? 'SENT' : emailResults.customerEmailResult.reason || 'FAILED';
  record.customerEmailId = emailResults.customerEmailResult.id || null;
  record.adminEmailStatus = emailResults.adminEmailResult.sent ? 'SENT' : emailResults.adminEmailResult.reason || 'FAILED';
  record.adminEmailId = emailResults.adminEmailResult.id || null;
  record.updatedAt = new Date().toISOString();
  await saveJson(`return-requests/${requestId}`, record);

  const emailsConfigured = record.customerEmailStatus === 'SENT' && record.adminEmailStatus === 'SENT';
  let message;
  if (requiresConfirmation) {
    message = record.customerEmailStatus === 'SENT'
      ? 'Votre demande a été enregistrée. Un e-mail contenant un lien sécurisé de confirmation vient de vous être envoyé. Vérifiez également vos courriers indésirables.'
      : 'Votre demande est enregistrée et visible par le service administratif. L’envoi automatique des e-mails n’est pas encore configuré ; le service client doit vous transmettre le lien de confirmation.';
  } else {
    message = record.customerEmailStatus === 'SENT'
      ? 'Votre demande a été enregistrée. Un accusé de réception vient de vous être envoyé par e-mail.'
      : 'Votre demande est enregistrée et visible par le service administratif. L’accusé de réception automatique par e-mail n’est pas encore configuré.';
  }

  return reply(201, {
    success: true,
    requestId,
    status: record.status,
    requiresConfirmation,
    emailsConfigured,
    message,
  });
}

async function confirmWithdrawal(body) {
  const token = clean(body.token, 200);
  if (!/^[A-Za-z0-9_-]{40,100}$/.test(token)) return reply(400, { error: 'Lien de confirmation invalide.' });
  const tokenHash = hash(token);
  const requests = await listJson('return-requests/');
  const entry = requests.find((item) => item.confirmationTokenHash === tokenHash);
  if (!entry) return reply(404, { error: 'Ce lien de confirmation est invalide ou a déjà expiré.' });
  if (entry.status === 'WITHDRAWAL_CONFIRMED') return reply(200, { success: true, alreadyConfirmed: true, requestId: entry.id });
  if (entry.status !== 'AWAITING_CUSTOMER_CONFIRMATION' || !entry.confirmationExpiresAt || new Date(entry.confirmationExpiresAt).getTime() < Date.now()) return reply(410, { error: 'Ce lien de confirmation a expiré. Contactez Speed Services pour reprendre le traitement.' });

  const now = new Date();
  entry.status = 'WITHDRAWAL_CONFIRMED';
  entry.confirmedAt = now.toISOString();
  entry.returnDeadlineAt = new Date(now.getTime() + 14 * 24 * 60 * 60 * 1000).toISOString();
  entry.updatedAt = now.toISOString();
  entry.confirmationTokenHash = null;
  entry.confirmationExpiresAt = null;
  await saveJson(`return-requests/${entry.id}`, entry);

  const returnText = `Bonjour ${entry.customerName || ''},\n\nVotre demande de rétractation concernant la commande ${entry.orderReference} est confirmée. Vous disposez de 14 jours à compter de cette confirmation pour expédier les produits concernés.\n\nAdresse centralisée des retours :\n34, Avenue de Wagram\n75008 Paris\nFrance\n\nConservez votre preuve d'expédition et votre numéro de suivi. Pour éviter un colis non identifié, indiquez la référence ${entry.id} sur le colis ou dans le document joint.\n\nSpeed Services`;
  const [customerEmailResult, adminEmailResult] = await Promise.all([
    sendTransactionalEmail({ to: entry.customerEmail, subject: `Rétractation confirmée — ${entry.orderReference}`, text: returnText, idempotencyKey: `speedservices-withdrawal-confirmed-${entry.id}` }),
    sendTransactionalEmail({ to: getNotificationEmail(), subject: `Rétractation confirmée ${entry.id}`, text: `Le client ${entry.customerName} (${entry.customerEmail}) a confirmé sa rétractation pour la commande ${entry.orderReference}.\nDate : ${now.toISOString()}.\nDate limite de retour enregistrée : ${entry.returnDeadlineAt}.`, idempotencyKey: `speedservices-withdrawal-admin-${entry.id}` }),
  ]);
  entry.customerConfirmationEmailStatus = customerEmailResult.sent ? 'SENT' : customerEmailResult.reason || 'FAILED';
  entry.adminConfirmationEmailStatus = adminEmailResult.sent ? 'SENT' : adminEmailResult.reason || 'FAILED';
  await saveJson(`return-requests/${entry.id}`, entry);

  return reply(200, { success: true, requestId: entry.id, returnDeadlineAt: entry.returnDeadlineAt, emailSent: customerEmailResult.sent });
}

export default async function handler(request) {
  if (request.method !== 'POST') return reply(405, { error: 'Méthode non autorisée.' });
  try {
    const raw = await request.text();
    if (raw.length > 18_000) return reply(413, { error: 'Demande trop volumineuse.' });
    const body = JSON.parse(raw || '{}');
    if (body.action === 'confirm-withdrawal') return await confirmWithdrawal(body);
    if (body.action && body.action !== 'submit') return reply(400, { error: 'Action inconnue.' });
    return await submitRequest(body, request);
  } catch (error) {
    console.error('Erreur return-request:', error);
    return reply(500, { error: 'Impossible d’enregistrer la demande. Réessayez ou contactez notre service client.' });
  }
}
