const DEFAULT_NOTIFICATION_EMAIL = 'contact@brandscollectionsbv.com';

export function emailIsConfigured() {
  return Boolean(process.env.RESEND_API_KEY && process.env.TRANSACTIONAL_FROM_EMAIL);
}

export async function sendTransactionalEmail({ to, subject, text, idempotencyKey, attachments = [] }) {
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.TRANSACTIONAL_FROM_EMAIL;
  if (!apiKey || !from) return { sent: false, reason: 'NOT_CONFIGURED' };
  if (!to || !/^\S+@\S+\.\S+$/.test(String(to))) return { sent: false, reason: 'INVALID_RECIPIENT' };

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
        ...(idempotencyKey ? { 'Idempotency-Key': String(idempotencyKey).slice(0, 200) } : {}),
      },
      body: JSON.stringify({
        from,
        to: [String(to)],
        reply_to: process.env.TRANSACTIONAL_REPLY_TO || DEFAULT_NOTIFICATION_EMAIL,
        subject: String(subject || 'Message Speed Services').slice(0, 180),
        text: String(text || '').slice(0, 18000),
        ...(Array.isArray(attachments) && attachments.length ? { attachments } : {}),
      }),
      signal: AbortSignal.timeout(10000),
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error('Transactional email provider error:', response.status, payload?.message || payload?.name || 'unknown');
      return { sent: false, reason: 'PROVIDER_ERROR', status: response.status };
    }
    return { sent: true, id: payload.id || null };
  } catch (error) {
    console.error('Transactional email request failed:', error?.message || 'unknown');
    return { sent: false, reason: 'NETWORK_ERROR' };
  }
}

export function getNotificationEmail() {
  return process.env.TRANSACTIONAL_NOTIFICATION_EMAIL || DEFAULT_NOTIFICATION_EMAIL;
}

export async function sendPaidOrderConfirmation(order) {
  if (!order || order.status !== 'PAID' || order.orderConfirmationEmailSentAt) return { sent: Boolean(order?.orderConfirmationEmailSentAt), skipped: true };
  const customerEmail = String(order.customer?.email || '').trim().toLowerCase();
  if (!customerEmail) return { sent: false, reason: 'NO_CUSTOMER_EMAIL' };
  const lines = Array.isArray(order.items) ? order.items.map((item) => `- ${item.productName || item.label || 'Produit'} — ${item.variantLabel || item.label || ''} × ${item.quantity}`).join('\n') : '';
  const text = [
    `Bonjour ${order.customer?.fullName || ''},`,
    '',
    `Nous confirmons la réception de votre paiement pour la commande ${order.reference}.`,
    '',
    'Récapitulatif :',
    lines,
    '',
    `Sous-total produits : ${Number(order.subtotal || 0).toFixed(2)} EUR`,
    `Livraison : ${Number(order.shippingFee || 0).toFixed(2)} EUR`,
    `Total payé : ${Number(order.total || 0).toFixed(2)} EUR`,
    '',
    'Délai de livraison annoncé : 5 à 7 jours maximum, selon les conditions indiquées sur le site.',
    'Notice européenne harmonisée sur la garantie légale de conformité (PDF officiel) :',
    'https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=OJ%3AL_202501960',
    '',
    `Pour toute question : ${getNotificationEmail()}`,
    'Speed Services',
  ].join('\n');
  const result = await sendTransactionalEmail({
    to: customerEmail,
    subject: `Confirmation de paiement — commande ${order.reference}`,
    text,
    attachments: [{
      path: 'https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=OJ%3AL_202501960',
      filename: 'Notice-europeenne-garantie-legale-conformite-Reglement-UE-2025-1960.pdf',
    }],
    idempotencyKey: `speedservices-order-confirmation-${order.reference}`,
  });
  if (result.sent) {
    order.orderConfirmationEmailSentAt = new Date().toISOString();
    order.orderConfirmationEmailId = result.id;
  } else {
    order.orderConfirmationEmailStatus = result.reason || 'FAILED';
  }
  return result;
}
