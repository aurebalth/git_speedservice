# Audit Speed Services — archive et Excel fournis le 1er décembre 2026

## Source de vérité utilisée
Le classeur `CSV SPEEDSERV (4)(1).xlsx`, onglet `CSV`, contient 145 lignes avec SKU, marque, nom, catégorie, sous-catégorie, slug, prix, disponibilité, image et description détaillée. Les quatre catalogues TypeScript de l'archive ne contenaient que 106 variantes tarifées. Les catalogues ont donc été reconstruits à partir des 145 lignes du classeur, sans inventer de prix, de SKU, de slug ni de nom d'image.

## Contrôles effectués
- 145 lignes produit.
- 145 SKU distincts.
- 145 slugs distincts.
- 145 images référencées présentes dans `public/image/`.
- Répartition : Bébé 87 variantes, Adultes 28, Féminin 17, Animaux 13.
- 30 groupes de produits dans les quatre catalogues.
- 10 marques dans le classeur, dont 8 références Pingo.
- Prix et disponibilité repris des cellules Excel ; le classeur indique 145 références en stock.
- Les 5 lignes TENA du classeur avaient un ancien `SEOURL` ne correspondant pas aux routes déclarées dans `App.tsx`. Les `seoUrl` des catalogues ont été alignées sur les routes réellement déclarées par l'application.

## Navigation
- L'ordre de la navbar a été aligné sur l'ordre de `siteConfig.ts` et de la page d'accueil : Bébé & Enfant, Hygiène féminine, Incontinence & protections adultes, Animaux & entretien.
- Les libellés des étapes dans les menus ordinateur et mobile ont été simplifiés : « Marques disponibles » puis « Gammes et produits ».
- Les liens de marque et de rayon continuent d'être construits depuis les catalogues.

## SEO et données structurées
- Le générateur existant produit toujours les pages HTML statiques, les pages produits, les pages de marque, le sitemap et les données structurées.
- La marque dans les données structurées de la fiche produit React utilise maintenant la marque de la variante (`variant.brand`) ou celle du produit, au lieu du nom de la gamme.
- Les URLs canoniques des produits restent `/produit/detail/{slug}`.

## Flux Google Shopping
- Ajout de `public/feeds/google-shopping.xml`.
- Le script `scripts/generate-seo-artifacts.mjs` régénère le flux pendant `npm run build`, depuis les mêmes catalogues que le site.
- Une ligne de flux est créée par variante : 145 offres, 145 identifiants SKU uniques.
- Prix TTC, devise EUR, marque, disponibilité, image, lien produit et regroupement des variantes inclus.
- L'URL après déploiement : `https://speedservices.store/feeds/google-shopping.xml`.

## Limites / actions manuelles
- Le classeur ne contient pas de colonne GTIN/EAN. Aucun code-barres n'a été inventé ; les identifiants fabricant devront être ajoutés si Google les exige pour certains produits.
- Les frais et délais de livraison France doivent être configurés dans Merchant Center à l'identique des conditions réellement proposées sur le site et au paiement. Ils n'ont pas été inventés dans le flux.
- Le build Vite n'a pas pu être exécuté dans cet environnement : l'installation des dépendances (`npm ci`) a dépassé le délai disponible. Le script de génération a passé `node --check`, et le XML livré a été analysé avec un parseur XML : 145 articles, 145 SKU uniques.

Aucun fichier `netlify.toml` n'a été créé.
