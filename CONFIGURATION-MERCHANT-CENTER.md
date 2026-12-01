# Speed Services — flux Google Merchant Center

## Fichier de données produits

Le projet génère automatiquement le flux XML pendant `npm run build`, à partir des quatre catalogues TypeScript alimentés avec les 145 lignes produit du fichier Excel fourni.

Après déploiement du site, l'adresse du flux est :

`https://speedservices.store/feeds/google-shopping.xml`

Ne renseignez pas cette adresse dans Merchant Center avant que la nouvelle version du site soit déployée et que l'URL renvoie le fichier XML.

## Paramètres à utiliser dans Merchant Center

- Pays de l'entreprise : Pays-Bas (domiciliation déclarée).
- Pays ciblé par la source de produits : France (si la France est bien le marché de vente choisi).
- Langue : français.
- Devise : EUR.
- Méthode : récupération planifiée depuis une URL.
- URL du fichier : `https://speedservices.store/feeds/google-shopping.xml`.
- Fréquence : quotidienne. L'heure de minuit proposée par Merchant Center convient.

Les prix envoyés sont les prix de vente TTC présents dans le catalogue. Le flux contient une offre par variante, avec SKU, titre, description, URL de fiche produit, image, disponibilité, prix, marque et regroupement des variantes.

## Réglages à compléter manuellement dans Merchant Center

1. Vérifier et revendiquer `https://speedservices.store/`.
2. Déclarer la France comme pays de vente dans la source de produits.
3. Configurer les frais et délais de livraison réels pour la France, exactement comme sur le site et au paiement.
4. Ajouter les informations de retours et remboursements et vérifier que les pages correspondantes sont accessibles.
5. Contrôler les diagnostics après la première récupération du flux.

## Identifiants produits (GTIN)

Le fichier Excel fourni contient des SKU, mais aucune colonne GTIN/EAN dédiée. Le flux n'invente donc aucun GTIN ni numéro fabricant. Si Google signale des identifiants manquants, il faudra récupérer les codes-barres fabricant réels des produits concernés. Ne pas recopier le SKU dans le champ GTIN.

## Contrôle des données du fichier fourni

- 145 lignes produit / variantes.
- 145 SKU distincts.
- 145 slugs distincts.
- 145 images référencées présentes dans `public/image/`.
- Tous les prix et les descriptions nécessaires au flux sont renseignés.
- 8 références Pingo.
- 5 lignes TENA du classeur contiennent une ancienne URL de catégorie `/produit/incontinence/adulte/...`. Les routes actuelles de l'application sont `/produit/incontinence-adultes/...`; les liens de fiches du flux utilisent les URLs de détail valides `/produit/detail/{slug}`.

## Fichiers importants modifiés

- `src/data/babyCatalog.ts`
- `src/data/adultCatalog.ts`
- `src/data/femaleCatalog.ts`
- `src/data/petCatalog.ts`
- `src/components/Navbar.tsx`
- `src/pages/product/ProductDetailPage.tsx`
- `scripts/generate-seo-artifacts.mjs`
- `public/feeds/google-shopping.xml`

Aucun fichier `netlify.toml` n'a été créé.
