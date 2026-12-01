import React from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { SITE_CONFIG } from '../../data/siteConfig';
import { Shield, FileText, Building2, ArrowLeft, RefreshCw, Truck, CheckCircle, HelpCircle } from 'lucide-react';

interface LegalPageProps {
  activeTab?: 'mentions' | 'confidentialite' | 'cgv' | 'remboursement';
}

export const LegalPage: React.FC<LegalPageProps> = ({ activeTab = 'mentions' }) => {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentTab = searchParams.get('tab') || activeTab;
  const setTab = (tabName: string) => {
    setSearchParams({ tab: tabName });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return <>
    <Helmet>
      <title>Mentions légales, CGV et retours | {SITE_CONFIG.name}</title>
      <meta name="description" content="Informations légales, confidentialité, conditions générales de vente et politique de retour de Speed Services Distribution." />
    </Helmet>

    <section className="bg-slate-900 py-14 text-white">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <Link to="/" className="mb-4 inline-flex items-center gap-2 text-xs font-semibold text-sky-400 hover:underline"><ArrowLeft size={14} /> Retour à l'accueil</Link>
        <h1 className="text-3xl font-black tracking-tight md:text-4xl">Informations légales et commerciales</h1>
        <p className="mt-2 text-sm text-slate-300 md:text-base">Informations applicables aux particuliers et aux professionnels.</p>
        <nav aria-label="Rubriques légales" className="mt-8 flex flex-wrap gap-2 border-b border-slate-700 pb-4">
          {[
            { id: 'mentions', label: 'Mentions légales', Icon: Building2 },
            { id: 'confidentialite', label: 'Confidentialité', Icon: Shield },
            { id: 'cgv', label: 'Conditions de vente', Icon: FileText },
            { id: 'remboursement', label: 'Retours et remboursements', Icon: RefreshCw },
          ].map(({ id, label, Icon }) => <button key={id} type="button" onClick={() => setTab(id)} className={`inline-flex items-center gap-2 rounded-xl px-3 py-2 text-xs font-bold transition ${currentTab === id ? 'bg-sky-500 text-slate-950' : 'bg-slate-800 text-slate-200 hover:bg-slate-700'}`}><Icon size={14} />{label}</button>)}
        </nav>
      </div>
    </section>

    <section className="min-h-[500px] bg-slate-50 py-12">
      <div className="mx-auto max-w-5xl rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-9 md:p-12">
        {currentTab === 'mentions' && <div className="space-y-7 text-sm leading-relaxed text-slate-700 md:text-base">
          <div><span className="mb-1 block text-xs font-bold uppercase tracking-widest text-sky-600">Identification du vendeur</span><h2 className="text-2xl font-black text-slate-900">Mentions légales</h2></div>
          <div className="grid gap-6 rounded-2xl border border-slate-100 bg-slate-50 p-5 md:grid-cols-2 md:p-6">
            <div className="space-y-1"><h3 className="mb-2 font-bold text-slate-900">Société</h3><p><strong>Raison sociale :</strong> Brands Collection B.V.</p><p><strong>Forme juridique :</strong> Besloten Vennootschap (B.V.)</p><p><strong>Nom commercial :</strong> Speed Services Distribution</p><p><strong>Siège social :</strong> Herengracht 450, 1017 CA Amsterdam, Pays-Bas</p><p><strong>Capital social déclaré :</strong> 50 000,00 €</p></div>
            <div className="space-y-1"><h3 className="mb-2 font-bold text-slate-900">Immatriculation et TVA</h3><p><strong>Numéro SIREN / KVK :</strong> 894 321 076</p><p><strong>TVA intracommunautaire :</strong> FR 42 894321076</p><p><strong>Capital social :</strong> 50 000,00 €</p></div>
          </div>
          <div className="space-y-1"><h3 className="font-bold text-slate-900">Contact et publication</h3><p><strong>Directeur de la publication / représentant déclaré :</strong> Aurélien Balthazar</p><p><strong>E-mail :</strong> <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-sky-700 hover:underline">{SITE_CONFIG.email}</a></p><p><strong>Téléphone :</strong> <a href={`tel:${SITE_CONFIG.phoneRaw}`} className="font-semibold text-sky-700 hover:underline">{SITE_CONFIG.phoneDisplay}</a></p></div>
          <div><h3 className="mb-2 font-bold text-slate-900">Adresse centralisée des retours</h3><p>34, Avenue de Wagram, 75008 Paris, France. Les demandes doivent être transmises via le <Link to="/retractation" className="font-semibold text-sky-700 hover:underline">formulaire de rétractation et de retour</Link> avant l’expédition d’un colis.</p></div>
        </div>}

        {currentTab === 'confidentialite' && <div className="space-y-6 text-sm leading-relaxed text-slate-700 md:text-base">
          <div><span className="mb-1 block text-xs font-bold uppercase tracking-widest text-sky-600">RGPD</span><h2 className="text-2xl font-black text-slate-900">Politique de confidentialité</h2></div>
          <p>Brands Collection B.V., exploitant Speed Services Distribution, traite les données nécessaires à la gestion de la boutique en ligne, des ventes aux particuliers et aux professionnels, des paiements, de la livraison, du service après-vente et des demandes de rétractation ou de retour.</p>
          <div className="space-y-2"><h3 className="font-bold text-slate-900">1. Données traitées</h3><p>Selon l’utilisation du site : nom, adresse e-mail, téléphone, adresse de livraison, pays, informations professionnelles facultatives, contenu de la commande, références de commande, statut de paiement et informations communiquées dans une demande de retour. Les données bancaires sont traitées par le prestataire de paiement SumUp et ne sont pas saisies dans le formulaire de retour.</p></div>
          <div className="space-y-2"><h3 className="font-bold text-slate-900">2. Finalités</h3><p>Les données sont utilisées pour exécuter les commandes, assurer le paiement, transmettre les informations nécessaires aux fournisseurs et partenaires logistiques chargés de l’expédition directe, gérer les demandes de service après-vente, prévenir la fraude et respecter les obligations légales et comptables.</p></div>
          <div className="space-y-2"><h3 className="font-bold text-slate-900">3. Destinataires et prestataires</h3><p>Les informations strictement nécessaires peuvent être transmises à SumUp pour le paiement, à Netlify pour l’hébergement et le stockage technique, ainsi qu’aux fournisseurs et transporteurs impliqués dans l’exécution de la commande ou du retour. Elles ne sont pas vendues à des tiers.</p></div>
          <div className="space-y-2"><h3 className="font-bold text-slate-900">4. Durée de conservation</h3><p>Les données sont conservées pendant la durée nécessaire à la commande, au suivi du service après-vente et aux obligations légales applicables. Les demandes de retour sont conservées dans l’espace d’administration sécurisé pour permettre leur suivi et la justification de leur traitement.</p></div>
          <div className="space-y-2"><h3 className="font-bold text-slate-900">5. Vos droits</h3><p>Selon la réglementation applicable, vous pouvez demander l’accès, la rectification, l’effacement, la limitation ou la portabilité de vos données, et vous opposer à certains traitements. Contact : <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold text-sky-700 hover:underline">{SITE_CONFIG.email}</a>.</p></div>
        </div>}

        {currentTab === 'cgv' && <div className="space-y-6 text-sm leading-relaxed text-slate-700 md:text-base">
          <div><span className="mb-1 block text-xs font-bold uppercase tracking-widest text-sky-600">Ventes B2C et B2B</span><h2 className="text-2xl font-black text-slate-900">Conditions générales de vente</h2></div>
          <p>Les présentes conditions régissent les ventes effectuées sur speedservices.store par Brands Collection B.V., sous le nom commercial Speed Services Distribution, auprès des consommateurs et des clients professionnels.</p>
          <div><h3 className="font-bold text-slate-900">1. Produits et disponibilité</h3><p>Les caractéristiques essentielles, les formats, les quantités, les visuels et les prix sont présentés sur les fiches produits. Les commandes sont soumises à la disponibilité réelle des références auprès des fournisseurs. En cas d’indisponibilité après commande, le client est contacté pour convenir de la solution appropriée.</p></div>
          <div><h3 className="font-bold text-slate-900">2. Prix et paiement</h3><p>Les prix destinés aux consommateurs sont indiqués en euros TTC. Les frais de livraison applicables sont affichés avant la validation définitive de la commande. Le paiement est réalisé par l’intermédiaire de SumUp. Les commandes professionnelles peuvent nécessiter des informations complémentaires de facturation.</p></div>
          <div><h3 className="font-bold text-slate-900">3. Livraison</h3><p>Les destinations actuellement desservies sont la France, la Belgique, la Suisse, l’Espagne, l’Italie et les Pays-Bas. Les produits peuvent être expédiés directement par les fournisseurs ou partenaires logistiques. Le délai annoncé est de 5 à 7 jours maximum, sous réserve des contraintes de transport, de douane et de disponibilité.</p><p className="mt-2">Les frais de livraison sont calculés selon le nombre d’articles : 1 à 2 articles : 1,90 € ; 3 à 5 : 3,90 € ; 6 à 7 : 5,90 € ; 8 articles et plus : 7,90 €. La livraison est offerte lorsque le montant des produits atteint au moins 50 €.</p><p className="mt-2">Pour les expéditions vers la Suisse, les éventuelles formalités, taxes ou frais d’importation applicables doivent être vérifiés et clairement communiqués au client avant la commande.</p></div>
          <div><h3 className="font-bold text-slate-900">4. Droit applicable aux consommateurs</h3><p>Les consommateurs bénéficient des droits impératifs prévus par la législation applicable à leur contrat, notamment des règles de conformité et, pour les ventes à distance au sein de l’Union européenne, du droit de rétractation légal lorsqu’il s’applique. Les règles particulières aux ventes professionnelles demeurent distinctes.</p></div>
          <div><h3 className="font-bold text-slate-900">5. Réclamations</h3><p>Pour toute question relative à une commande, un paiement ou une livraison, contactez {SITE_CONFIG.email} ou le {SITE_CONFIG.phoneDisplay} en indiquant la référence de commande.</p></div>
        </div>}

        {currentTab === 'remboursement' && <div className="space-y-7 text-sm leading-relaxed text-slate-700 md:text-base">
          <div><span className="mb-1 block text-xs font-bold uppercase tracking-widest text-sky-600">Service après-vente</span><h2 className="text-2xl font-black text-slate-900">Rétractation, retours et remboursements</h2></div>
          <div className="grid gap-3 sm:grid-cols-3">
            <div className="flex flex-col items-center rounded-2xl border border-sky-100 bg-sky-50 p-4 text-center"><Truck className="mb-2 text-sky-600" size={23}/><strong className="text-xs uppercase text-slate-900">Livraison</strong><span className="mt-1 text-xs text-slate-600">Délai annoncé de 5 à 7 jours maximum.</span></div>
            <div className="flex flex-col items-center rounded-2xl border border-emerald-100 bg-emerald-50 p-4 text-center"><CheckCircle className="mb-2 text-emerald-600" size={23}/><strong className="text-xs uppercase text-slate-900">Rétractation UE</strong><span className="mt-1 text-xs text-slate-600">En principe 14 jours après réception pour les consommateurs.</span></div>
            <div className="flex flex-col items-center rounded-2xl border border-violet-100 bg-violet-50 p-4 text-center"><RefreshCw className="mb-2 text-violet-600" size={23}/><strong className="text-xs uppercase text-slate-900">Retours centralisés</strong><span className="mt-1 text-xs text-slate-600">Adresse de retour en France.</span></div>
          </div>
          <div><h3 className="font-bold text-slate-900">1. Droit de rétractation des consommateurs dans l’Union européenne</h3><p>Pour une vente à distance à un consommateur située dans l’Union européenne, le délai légal de rétractation est en principe de 14 jours calendaires à compter du jour où le consommateur, ou un tiers désigné par lui, prend physiquement possession du bien. Le consommateur n’a pas à motiver sa décision. Les clients professionnels ne bénéficient pas de ce droit légal de rétractation.</p><p className="mt-2">Pour exercer ce droit, utilisez le lien « Annuler un achat / Rétractation » disponible sur le site et complétez le formulaire avec la référence de commande et l’adresse e-mail utilisée pour l’achat. Pour les commandes de consommateurs livrées aux Pays-Bas, après la saisie des informations de commande, le client confirme sa volonté d’annuler via un lien sécurisé envoyé par e-mail ; la confirmation permet d’enregistrer la date de départ du délai de retour. Pour les autres pays de l’Union européenne, la notification de rétractation est enregistrée à la réception du formulaire.</p><p className="mt-2">Le <a href="/formulaire-type-retractation.txt" download className="font-semibold text-sky-700 hover:underline">formulaire type de rétractation est disponible au téléchargement</a>. Le formulaire en ligne reste également accessible à tout moment.</p></div>
          <div><h3 className="font-bold text-slate-900">2. Frais de retour et remboursement</h3><p>En cas de rétractation pour simple changement d’avis, les frais directs de retour sont à la charge du client, à condition que cette information soit fournie avant la commande. En cas de rétractation totale, les frais de livraison standard initiaux sont remboursés conformément aux règles applicables. Les frais supplémentaires liés à un mode de livraison plus coûteux choisi par le client ne sont pas nécessairement remboursables.</p><p className="mt-2">En cas de produit défectueux, endommagé à la livraison ou incorrect, Speed Services prend en charge les frais de retour et traite la demande conformément aux garanties légales applicables. Les droits légaux du consommateur en matière de conformité ne sont pas limités par la présente politique.</p><p className="mt-2">Les remboursements dus sont effectués selon les délais et modalités légales, en principe via le moyen de paiement initial. Dans les cas prévus par la loi, le remboursement peut être différé jusqu’à la récupération des biens ou la réception d’une preuve d’expédition.</p></div>
          <div><h3 className="font-bold text-slate-900">3. Produits scellés pour des raisons d’hygiène</h3><p>L’exception au droit de rétractation relative aux biens scellés ne s’applique pas automatiquement à tous les produits d’hygiène ni au seul fait qu’un carton de transport a été ouvert. Elle est examinée uniquement lorsque le produit lui-même est muni d’un scellé de protection sanitaire ou d’hygiène distinct (et non le simple carton d’expédition) et que, après rupture de ce scellé, il ne peut objectivement plus être remis en vente pour des raisons de santé ou d’hygiène. L’analyse se fait au cas par cas selon la nature du produit, le scellé concerné et son état.</p><p className="mt-2">Lorsque l’exception ne s’applique pas, le droit de rétractation demeure. Une manipulation allant au-delà de ce qui est nécessaire pour vérifier la nature et les caractéristiques du produit peut engager la responsabilité du consommateur pour la dépréciation résultant de cette manipulation, dans les conditions prévues par la loi.</p></div>
          <div><h3 className="font-bold text-slate-900">4. Garantie légale de conformité dans l’Union européenne</h3><p>Pour les ventes aux consommateurs dans l’Union européenne, les produits bénéficient de la garantie légale de conformité d’au moins deux ans à compter de leur réception, sous réserve des dispositions nationales plus favorables. En cas de défaut de conformité, le consommateur peut demander les remèdes prévus par la loi, notamment réparation ou remplacement sans frais et, lorsque les conditions légales sont réunies, une réduction du prix ou un remboursement. La <a href="https://eur-lex.europa.eu/legal-content/FR/TXT/PDF/?uri=OJ%3AL_202501960" target="_blank" rel="noreferrer" className="font-semibold text-sky-700 underline">notice européenne harmonisée sur la garantie légale (PDF officiel)</a> est consultable en ligne.</p></div>
          <div><h3 className="font-bold text-slate-900">5. Commandes livrées en Suisse</h3><p>Le droit suisse ne prévoit pas de droit légal général de rétractation pour un simple changement d’avis après un achat en ligne. Speed Services n’annonce pas de droit volontaire général de rétractation pour ces commandes. Les demandes relatives à un produit défectueux, endommagé ou incorrect sont examinées selon les droits applicables.</p></div>
          <div><h3 className="font-bold text-slate-900">6. Adresse de retour et procédure</h3><p>Les retours sont centralisés à l’adresse professionnelle suivante : <strong>34, Avenue de Wagram, 75008 Paris, France</strong>. Les demandes doivent être transmises via le <Link to="/retractation" className="font-semibold text-sky-700 hover:underline">formulaire en ligne</Link>. N’expédiez pas un colis à une autre adresse ni avant d’avoir reçu les consignes pratiques de retour de Speed Services. Cette instruction ne réduit pas le droit de rétractation : la notification du droit peut être faite dans le délai légal via le formulaire.</p></div>
          <div className="rounded-2xl border border-sky-100 bg-sky-50 p-4 text-sm text-sky-950"><p className="flex items-center gap-2 font-bold"><HelpCircle size={17}/> Faire une demande</p><p className="mt-1">Le formulaire est accessible à tout moment : <Link to="/retractation" className="font-bold underline">Annuler un achat / Rétractation et retours</Link>. Les demandes enregistrées sont visibles par le service administratif.</p><p className="mt-2">Contact : <a href={`mailto:${SITE_CONFIG.email}`} className="font-semibold underline">{SITE_CONFIG.email}</a> · {SITE_CONFIG.phoneDisplay}</p></div>
        </div>}
      </div>
    </section>
  </>;
};
