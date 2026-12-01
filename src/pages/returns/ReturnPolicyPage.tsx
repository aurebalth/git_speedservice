import React from 'react';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, Mail, Phone, RefreshCw, ShieldCheck, Truck } from 'lucide-react';
import { SITE_CONFIG } from '../../data/siteConfig';

const returnAddress = '34, Avenue de Wagram, 75008 Paris, France';

export const ReturnPolicyPage: React.FC = () => (
  <>
    <Helmet>
      <title>Politique de retour et de remboursement | Speed Services</title>
      <meta
        name="description"
        content="Consultez les conditions de rétractation, de retour, d’échange et de remboursement de Speed Services : délais, frais, produits d’hygiène et adresse de retour."
      />
      <meta name="robots" content="index,follow" />
      <link rel="canonical" href="https://speedservices.store/conditions-de-retour" />
    </Helmet>

    <main className="min-h-[70vh] bg-slate-50 py-10 sm:py-14">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <Link to="/" className="mb-5 inline-flex items-center gap-2 text-sm font-semibold text-sky-700 hover:underline">
          <ArrowLeft size={16} /> Retour à la boutique
        </Link>

        <article className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
          <header className="bg-[#003366] px-6 py-8 text-white sm:px-10 sm:py-10">
            <div className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-sky-200">
              <RefreshCw size={16} /> Service client · Speed Services
            </div>
            <h1 className="text-3xl font-black tracking-tight sm:text-4xl">Politique de retour et de remboursement</h1>
            <p className="mt-3 max-w-3xl text-sm leading-6 text-white/85 sm:text-base">
              Retrouvez les règles applicables aux demandes de rétractation, aux produits défectueux ou endommagés,
              aux échanges et aux remboursements de vos commandes Speed Services.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-semibold sm:text-sm">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2"><ShieldCheck size={15} /> Droits légaux préservés</span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-2"><Truck size={15} /> Retours centralisés en France</span>
            </div>
          </header>

          <div className="space-y-9 px-6 py-8 text-sm leading-7 text-slate-700 sm:px-10 sm:py-10 sm:text-base">
            <section className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-sky-800">Retours commerciaux UE</p>
                <p className="mt-2 text-3xl font-black text-slate-900">30 jours</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Pour les articles neufs, non utilisés et non descellés, à compter de la réception. Le droit légal de rétractation de 14 jours reste garanti.</p>
              </div>
              <div className="rounded-2xl border border-emerald-100 bg-emerald-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-emerald-800">Produit défectueux / erreur</p>
                <p className="mt-2 text-lg font-black text-slate-900">Frais pris en charge</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Speed Services prend en charge les frais de retour lorsque le produit est défectueux, endommagé ou incorrect.</p>
              </div>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-slate-600">Changement d’avis</p>
                <p className="mt-2 text-lg font-black text-slate-900">Retour à la charge du client</p>
                <p className="mt-1 text-xs leading-5 text-slate-600">Les frais directs de retour sont supportés par le client lorsque le droit de rétractation s’applique.</p>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">1. Droit de rétractation légal et délai commercial de 30 jours</h2>
              <p>
                Pour les achats à distance réalisés par un consommateur dans l’Union européenne, vous disposez en principe
                d’un délai de <strong>14 jours calendaires</strong> pour exercer votre droit de rétractation, sans avoir à
                justifier votre décision. Pour une commande de biens, ce délai commence le jour où vous-même, ou une personne
                que vous avez désignée autre que le transporteur, prenez physiquement possession du dernier bien reçu dans
                le cadre d’une commande livrée en plusieurs fois.
              </p>
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <p className="font-bold text-slate-900">Engagement commercial Speed Services : jusqu’à 30 jours</p>
                <p className="mt-2">En complément du droit légal de rétractation de 14 jours, Speed Services accepte les demandes de retour pour changement d’avis jusqu’à 30 jours après la réception, pour les produits neufs, non utilisés et conservés dans leur emballage d’origine intact, avec leurs éventuels scellés sanitaires non ouverts. Les frais directs de retour restent à la charge du client. Cette facilité commerciale ne s’applique pas aux produits qui ne peuvent légalement être repris après ouverture pour des raisons de santé ou d’hygiène. Elle ne limite jamais les droits légaux en cas de défaut, de dommage ou d’erreur de livraison.</p>
              </div>
              <p>
                Pour exercer ce droit, transmettez votre décision sans ambiguïté dans le délai légal au moyen du formulaire
                en ligne : référence de commande et adresse e-mail utilisées lors de l’achat sont nécessaires pour retrouver
                la commande. Vous pouvez également contacter notre service client par écrit. La notification de votre
                rétractation dans le délai légal ne dépend pas de la date à laquelle le colis est ensuite reçu par notre
                service retours.
              </p>
              <p>
                Après avoir communiqué votre décision de rétractation, vous devez renvoyer les biens au plus tard dans les
                14 jours suivant cette communication, selon les modalités qui vous seront indiquées. Pour un retour commercial
                demandé après le délai légal de rétractation, les produits doivent être retournés dans les 30 jours suivant
                leur réception et respecter les conditions d’état précisées ci-dessus. Conservez votre preuve d’expédition et votre numéro de suivi.
              </p>
              <div className="rounded-2xl border border-sky-100 bg-sky-50 p-5">
                <p className="font-bold text-slate-900">Exercer votre rétractation ou signaler un problème</p>
                <p className="mt-1 text-sm text-slate-600">Le formulaire existant permet d’identifier votre commande et d’enregistrer votre demande.</p>
                <Link to="/retractation" className="mt-4 inline-flex items-center justify-center gap-2 rounded-xl bg-[#003366] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#0b4a82]">
                  Accéder au formulaire de retour <ArrowLeft className="rotate-180" size={16} />
                </Link>
              </div>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">2. Frais de retour</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="rounded-2xl border border-slate-200 p-5">
                  <h3 className="font-bold text-slate-900">Simple changement d’avis</h3>
                  <p className="mt-2">Lorsque vous exercez votre droit de rétractation sans défaut du produit, les frais directs de renvoi sont à votre charge.</p>
                </div>
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5">
                  <h3 className="font-bold text-slate-900">Produit défectueux, endommagé ou incorrect</h3>
                  <p className="mt-2">Si le produit est défectueux, a été endommagé pendant le transport ou ne correspond pas à votre commande, Speed Services prend en charge les frais de retour. Contactez-nous avant l’expédition afin de recevoir les instructions adaptées.</p>
                </div>
              </div>
              <p>
                En cas de rétractation portant sur l’ensemble de la commande, les frais de livraison standard initiaux sont
                remboursés conformément aux règles applicables. Si vous avez choisi un mode de livraison plus coûteux que
                le mode standard proposé, le supplément correspondant n’est pas remboursé.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">3. Produits d’hygiène et produits scellés</h2>
              <p>
                Speed Services commercialise notamment des couches pour bébés, des protections pour adultes, des produits
                d’hygiène féminine, des produits pour animaux, des lingettes et des articles de soin. Le fait qu’un produit
                appartienne à l’une de ces catégories ou que son carton de transport ait été ouvert ne suffit pas, à lui seul,
                à supprimer le droit de rétractation.
              </p>
              <p>
                L’exception légale concernant certains biens scellés pour des raisons de santé ou d’hygiène ne peut être
                appliquée que lorsque le produit lui-même a été livré dans un emballage ou scellé de protection sanitaire
                adapté et qu’il ne peut objectivement plus être renvoyé pour des raisons de santé ou d’hygiène après ouverture.
                La situation est appréciée au cas par cas, selon la nature du produit et le scellé concerné.
              </p>
              <p>
                Lorsque cette exception ne s’applique pas, le droit de rétractation demeure. Une manipulation du produit
                allant au-delà de ce qui est nécessaire pour en vérifier la nature et les caractéristiques peut toutefois
                entraîner une responsabilité pour la dépréciation du bien, dans les conditions prévues par la loi.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">4. Remboursements</h2>
              <p>
                Lorsqu’un remboursement est dû à la suite d’une rétractation, il intervient au plus tard dans les 14 jours
                suivant la date à laquelle Speed Services est informé de votre décision. Toutefois, lorsque la loi le permet,
                le remboursement peut être différé jusqu’à la récupération des biens ou jusqu’à ce que vous fournissiez une
                preuve de leur expédition, la date retenue étant celle du premier de ces événements.
              </p>
              <p>
                Le remboursement est effectué en utilisant le même moyen de paiement que celui utilisé lors de la commande,
                sauf accord exprès de votre part pour un autre moyen et à condition qu’aucun frais supplémentaire ne vous
                soit facturé. Les remboursements liés à un produit défectueux ou à une erreur de livraison sont traités
                conformément aux garanties et droits légaux applicables.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">5. Produits défectueux et garantie légale</h2>
              <p>
                Si un article est défectueux, endommagé ou ne correspond pas à la commande, sélectionnez le motif adapté dans
                le formulaire et décrivez le problème. Vous pouvez joindre des précisions utiles à l’examen de votre demande.
                Les frais de retour sont pris en charge par Speed Services lorsque le défaut, le dommage ou l’erreur est confirmé.
              </p>
              <p>
                Pour les ventes aux consommateurs dans l’Union européenne, la garantie légale de conformité s’applique
                indépendamment du droit de rétractation. Elle est en principe de deux ans à compter de la délivrance du bien,
                sous réserve des règles nationales applicables et des éventuelles dispositions plus favorables. La présente
                politique ne limite aucun droit impératif dont vous bénéficiez.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">6. Échanges</h2>
              <p>
                Les demandes d’échange sont acceptées sous réserve de la disponibilité de la référence souhaitée et de la
                validation de la demande par notre service client. Utilisez le formulaire de retour en sélectionnant « Autre
                demande concernant ma commande » et précisez l’article souhaité en remplacement. Les modalités pratiques et
                les éventuels frais applicables vous seront communiqués avant l’organisation de l’échange.
              </p>
              <p>
                Lorsqu’un échange est demandé en raison d’un produit défectueux, endommagé ou incorrect, les frais de retour
                sont pris en charge par Speed Services.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">7. Commandes livrées en Suisse</h2>
              <p>
                Pour les commandes livrées en Suisse, il n’existe pas de droit légal général de rétractation pour un simple
                changement d’avis après un achat en ligne. Speed Services ne prévoit pas de droit volontaire général de
                rétractation pour ces commandes. Les demandes relatives à un produit défectueux, endommagé ou incorrect
                restent examinées au regard des droits applicables.
              </p>
            </section>

            <section className="space-y-3">
              <h2 className="text-xl font-black text-slate-900">8. Adresse et procédure de retour</h2>
              <div className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
                <div className="flex items-center gap-2 font-bold text-slate-900"><Truck size={18} className="text-sky-700" /> Adresse centralisée des retours</div>
                <address className="mt-3 not-italic font-semibold text-slate-800">{returnAddress}</address>
                <p className="mt-3 text-sm">N’expédiez pas de colis avant d’avoir transmis votre demande et reçu les consignes adaptées à votre situation. Indiquez la référence de commande ou de demande afin que le colis puisse être identifié. Cette consigne ne doit pas retarder l’envoi de votre notification de rétractation dans le délai légal.</p>
              </div>
              <ol className="list-decimal space-y-2 pl-5">
                <li>Ouvrez le <Link to="/retractation" className="font-semibold text-sky-700 underline">formulaire de rétractation et de retour</Link>.</li>
                <li>Renseignez la référence de commande et l’adresse e-mail utilisées lors de l’achat.</li>
                <li>Sélectionnez le motif et décrivez les articles concernés.</li>
                <li>Attendez les instructions de retour avant d’expédier le colis, sauf si vous avez déjà reçu des instructions adaptées.</li>
                <li>Conservez votre preuve d’envoi et votre numéro de suivi.</li>
              </ol>
            </section>

            <section className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
              <h2 className="text-xl font-black text-slate-900">9. Contacter Speed Services</h2>
              <p className="mt-2">Pour toute question concernant une rétractation, un retour, un échange ou un remboursement, contactez notre service client en indiquant votre référence de commande.</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                <a href={`mailto:${SITE_CONFIG.email}`} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 font-semibold text-sky-800 hover:bg-sky-50">
                  <Mail size={19} /> {SITE_CONFIG.email}
                </a>
                <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="flex items-center gap-3 rounded-xl bg-slate-50 p-4 font-semibold text-sky-800 hover:bg-sky-50">
                  <Phone size={19} /> {SITE_CONFIG.phoneDisplay}
                </a>
              </div>
            </section>

            <p className="text-xs leading-5 text-slate-500">
              Les présentes conditions ne privent pas le consommateur des droits impératifs prévus par la législation applicable.
              En cas de contradiction, les dispositions légales obligatoires prévalent.
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-6">
              <p className="flex items-center gap-2 text-xs font-medium text-slate-500"><CheckCircle2 size={15} className="text-emerald-600" /> Politique de retour Speed Services Distribution</p>
              <Link to="/retractation" className="text-sm font-bold text-sky-700 hover:underline">Faire une demande de retour</Link>
            </div>
          </div>
        </article>
      </div>
    </main>
  </>
);
