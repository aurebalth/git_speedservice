
import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ClipboardList, Download, Loader2, Package, ShieldCheck, Truck } from 'lucide-react';

const API_URL = '/.netlify/functions/return-request';
const returnAddress = '34, Avenue de Wagram, 75008 Paris, France';

type RequestType = 'WITHDRAWAL' | 'DEFECTIVE' | 'DAMAGED' | 'WRONG_ITEM' | 'OTHER';

export const ReturnRequestPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const confirmationToken = searchParams.get('confirmation') || '';
  const [orderReference, setOrderReference] = useState('');
  const [email, setEmail] = useState('');
  const [requestType, setRequestType] = useState<RequestType>('WITHDRAWAL');
  const [itemsConcerned, setItemsConcerned] = useState('');
  const [receivedDate, setReceivedDate] = useState('');
  const [details, setDetails] = useState('');
  const [website, setWebsite] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState<{ requestId: string; message: string } | null>(null);
  const [confirmationDone, setConfirmationDone] = useState(false);

  const submitRequest = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          orderReference,
          email,
          requestType,
          itemsConcerned,
          receivedDate,
          details,
          website,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || `Erreur (${response.status}).`);
      }

      setSuccess({
        requestId: data.requestId,
        message: data.message,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Une erreur est survenue.');
    } finally {
      setLoading(false);
    }
  };

  const confirmWithdrawal = async () => {
    if (loading || !confirmationToken) return;
    setLoading(true);
    setError('');

    try {
      const response = await fetch(API_URL, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          action: 'confirm-withdrawal',
          token: confirmationToken,
        }),
      });

      const data = await response.json().catch(() => ({}));
      if (!response.ok) {
        throw new Error(data.error || `Erreur (${response.status}).`);
      }

      setConfirmationDone(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Impossible de confirmer cette demande.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Helmet>
        <title>Rétractation et retours | Speed Services</title>
        <meta
          name="description"
          content="Exercez votre droit de rétractation ou transmettez une demande de retour à Speed Services. Retrouvez les informations et la procédure de retour."
        />
        <meta name="robots" content="noindex,follow" />
        <link rel="canonical" href="https://speedservices.store/retractation" />
      </Helmet>

      <main className="min-h-[70vh] bg-slate-50 py-12">
        <div className="mx-auto max-w-3xl px-4 sm:px-6">
          <Link
            to="/"
            className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:underline"
          >
            <ArrowLeft size={16} /> Retour à la boutique
          </Link>

          <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
            <div className="bg-[#003366] px-6 py-7 text-white sm:px-9">
              <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
                <ClipboardList size={16} /> Service après-vente
              </div>
              <h1 className="text-2xl font-black sm:text-3xl">Rétractation et retours</h1>
              <p className="mt-2 text-sm text-white/80">
                Consultez nos{' '}
                <a href="/conditions-de-retour" className="font-semibold underline">
                  conditions de retour et de remboursement
                </a>{' '}
                avant de transmettre votre demande.
              </p>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-white/80">
                Vous pouvez exercer votre droit de rétractation lorsque celui-ci s’applique,
                ou signaler un produit défectueux, endommagé ou une erreur de livraison.
              </p>
            </div>

            {confirmationToken ? (
              <div className="space-y-5 p-6 sm:p-9">
                {confirmationDone ? (
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
                    <CheckCircle2 size={26} className="mb-2" />
                    <h2 className="text-lg font-bold">Annulation confirmée</h2>
                    <p className="mt-1 text-sm">
                      Votre annulation est confirmée. Vous disposez de 14 jours pour expédier
                      les produits concernés. Un e-mail récapitulatif vous est envoyé si
                      l’envoi automatique est activé.
                    </p>
                  </div>
                ) : (
                  <>
                    <h2 className="text-xl font-bold text-slate-900">
                      Confirmer votre demande d’annulation
                    </h2>
                    <p className="text-sm leading-relaxed text-slate-600">
                      Vous avez demandé à exercer votre droit de rétractation. En confirmant
                      ci-dessous, vous confirmez votre demande pour l’achat associé au lien
                      sécurisé reçu par e-mail.
                    </p>
                    <button
                      type="button"
                      onClick={() => void confirmWithdrawal()}
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#003366] px-5 py-3.5 text-sm font-bold text-white hover:bg-[#0b4a82] disabled:opacity-60"
                    >
                      {loading ? (
                        <Loader2 className="animate-spin" size={17} />
                      ) : (
                        <CheckCircle2 size={17} />
                      )}
                      Confirmer l’annulation
                    </button>
                  </>
                )}
                {error && (
                  <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                    {error}
                  </p>
                )}
              </div>
            ) : success ? (
              <div className="space-y-4 p-6 sm:p-9">
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-900">
                  <CheckCircle2 size={28} className="mb-2" />
                  <h2 className="text-lg font-bold">Demande enregistrée</h2>
                  <p className="mt-1 text-sm leading-relaxed">{success.message}</p>
                  <p className="mt-3 font-mono text-sm font-bold">
                    Référence : {success.requestId}
                  </p>
                </div>
                <p className="text-xs leading-relaxed text-slate-500">
                  Conservez cette référence. Les demandes sont enregistrées dans l’espace
                  sécurisé de Speed Services. N’expédiez pas de colis avant d’avoir reçu
                  les instructions de retour.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center gap-2 text-sm font-bold text-sky-700 hover:underline"
                >
                  Retour à la boutique <ArrowLeft className="rotate-180" size={15} />
                </Link>
              </div>
            ) : (
              <form onSubmit={submitRequest} className="space-y-6 p-6 sm:p-9">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-sky-100 bg-sky-50 p-4">
                  <div>
                    <p className="text-sm font-bold text-slate-900">
                      Annuler un achat / exercer votre rétractation
                    </p>
                    <p className="mt-1 text-xs text-slate-600">
                      Pour une commande livrée aux Pays-Bas, vous recevrez un e-mail sécurisé
                      pour confirmer votre demande. Cette étape permet d’enregistrer votre
                      annulation.
                    </p>
                  </div>
                  <a
                    href="/formulaire-type-retractation.txt"
                    download
                    className="inline-flex items-center gap-2 text-xs font-bold text-sky-800 hover:underline"
                  >
                    <Download size={15} /> Formulaire type
                  </a>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="return-order"
                      className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                    >
                      Référence de commande *
                    </label>
                    <input
                      id="return-order"
                      required
                      maxLength={60}
                      value={orderReference}
                      onChange={(e) => setOrderReference(e.target.value)}
                      placeholder="Ex. SS-20261125-AB12CD34"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="return-email"
                      className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                    >
                      E-mail utilisé lors de la commande *
                    </label>
                    <input
                      id="return-email"
                      type="email"
                      required
                      maxLength={160}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="vous@exemple.fr"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="return-type"
                    className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                  >
                    Objet de la demande *
                  </label>
                  <select
                    id="return-type"
                    value={requestType}
                    onChange={(e) => setRequestType(e.target.value as RequestType)}
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                  >
                    <option value="WITHDRAWAL">
                      Annuler un achat / exercer mon droit de rétractation
                    </option>
                    <option value="DEFECTIVE">Produit défectueux</option>
                    <option value="DAMAGED">Produit ou colis endommagé</option>
                    <option value="WRONG_ITEM">Produit reçu incorrect</option>
                    <option value="OTHER">Autre demande concernant ma commande</option>
                  </select>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="received-date"
                      className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                    >
                      Date de réception (facultatif)
                    </label>
                    <input
                      id="received-date"
                      type="date"
                      value={receivedDate}
                      onChange={(e) => setReceivedDate(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="items-concerned"
                      className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                    >
                      Articles concernés (facultatif)
                    </label>
                    <input
                      id="items-concerned"
                      value={itemsConcerned}
                      onChange={(e) => setItemsConcerned(e.target.value)}
                      maxLength={1200}
                      placeholder="Nom du produit, taille ou SKU"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="return-details"
                    className="mb-1.5 block text-xs font-bold uppercase text-slate-700"
                  >
                    Précisions {requestType !== 'WITHDRAWAL' ? '*' : '(facultatif)'}
                  </label>
                  <textarea
                    id="return-details"
                    rows={4}
                    required={requestType !== 'WITHDRAWAL'}
                    maxLength={3000}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder={
                      requestType === 'WITHDRAWAL'
                        ? 'Vous pouvez ajouter une précision (facultatif).'
                        : 'Décrivez le problème et les articles concernés.'
                    }
                    className="w-full resize-y rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none focus:border-sky-500"
                  />
                </div>

                <div
                  aria-hidden="true"
                  className="absolute -left-[10000px] top-auto h-px w-px overflow-hidden"
                >
                  <label htmlFor="website">Ne pas remplir</label>
                  <input
                    id="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                  />
                </div>

                <div className="space-y-3 rounded-2xl border border-sky-100 bg-sky-50 p-4 text-xs leading-relaxed text-sky-950">
                  <p className="flex items-start gap-2 font-semibold">
                    <ShieldCheck size={16} className="mt-0.5 shrink-0" />
                    Pour les achats consommateurs livrés dans l’Union européenne, le droit
                    légal de rétractation est en principe de 14 jours à compter de la
                    réception, sous réserve des exceptions légales.
                  </p>

                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <p className="font-bold">
                      Engagement commercial Speed Services : jusqu’à 30 jours
                    </p>
                    <p className="mt-1">
                      En complément du délai légal de 14 jours, vous pouvez demander un
                      retour pour simple changement d’avis jusqu’à 30 jours après réception,
                      pour les commandes éligibles livrées dans l’Union européenne. Les
                      produits doivent être neufs, non utilisés, conservés dans leur
                      emballage d’origine intact et avec leurs éventuels scellés sanitaires
                      non ouverts. Les frais directs de retour restent à votre charge.
                      Cette facilité commerciale ne remplace ni ne réduit vos droits légaux.
                    </p>
                  </div>

                  <p>
                    En cas de simple changement d’avis, les frais de retour sont à la charge
                    du client. En cas de produit défectueux, endommagé ou incorrect, Speed
                    Services prend les frais de retour à sa charge, conformément aux
                    garanties et droits légaux applicables.
                  </p>
                  <p>
                    Pour les produits scellés pour des raisons d’hygiène, l’exception au
                    droit de rétractation ne s’applique que lorsque le produit lui-même est
                    muni d’un scellé de protection sanitaire distinct et qu’après son
                    ouverture il ne peut objectivement plus être remis en vente pour des
                    raisons de santé ou d’hygiène. Un simple carton de transport ouvert ne
                    suffit pas à exclure automatiquement le droit.
                  </p>
                  <p>
                    Pour les commandes livrées en Suisse, il n’existe pas de droit légal
                    général de rétractation pour un simple changement d’avis ; les demandes
                    pour produit défectueux ou erreur de livraison restent examinées.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4 text-xs leading-relaxed text-slate-600">
                  <p className="mb-1 flex items-center gap-2 font-bold text-slate-800">
                    <Truck size={15} /> Adresse centralisée des retours
                  </p>
                  {returnAddress}
                  <p className="mt-2">
                    N’expédiez pas le colis avant d’avoir transmis votre demande et reçu les
                    instructions adaptées à votre situation.
                  </p>
                </div>

                {error && (
                  <p role="alert" className="rounded-xl bg-rose-50 p-3 text-sm text-rose-700">
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#003366] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#0b4a82] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? (
                    <Loader2 className="animate-spin" size={17} />
                  ) : (
                    <Package size={17} />
                  )}
                  Envoyer ma demande
                </button>

                <p className="text-center text-[11px] text-slate-400">
                  La demande est enregistrée dans l’administration Speed Services. Un e-mail
                  de suivi est envoyé lorsque le service d’e-mail transactionnel est
                  configuré.
                </p>
              </form>
            )}
          </div>
        </div>
      </main>
    </>
  );
};
