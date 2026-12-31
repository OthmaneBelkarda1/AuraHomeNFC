# Aura Home : carte de visite digitale NFC (Popcard)

Carte NFC d'**Aura Home, mobilier turc, gros et détail**.
Site statique d'une page (React, TypeScript, Vite, Tailwind CSS 4, Framer Motion), sans backend, prêt pour Vercel.

Le style reprend celui de leur site aurahome.ma : fond ivoire, titres à empattements, section noire avec les cinq catégories numérotées. En haut, une maison vue en coupe se meuble toute seule (`src/components/HouseScene.tsx`, cycle de 14 s, CSS uniquement) : le camion arrive, les meubles se posent, les lumières s'allument. Deux portes de placard coulissent sur la photo à chaque changement de catégorie.

```bash
npm install
npm run dev            # http://localhost:5173
npm run build          # types + build dans dist/
npm run photos         # source-photos/ vers public/images/
npm run render:assets  # icônes, image de partage, photo du contact
```

Toutes les données client sont dans `src/config/business.ts`. Les couleurs et polices sont dans `src/index.css`.

## À confirmer avec le client

- **Téléphone** : la carte utilise 07 08 00 57 00 ; le site aurahome.ma affiche +212 704 201 566.
- **Prix et livraison** : non affichés. Les prix diffèrent entre Instagram et le site, et la livraison est annoncée tantôt gratuite, tantôt à 100 DH.

## Google Maps

Le bouton (demandé le 31/12/2026) ouvre la fiche du magasin de Berrechid, dont Instagram annonce la fermeture définitive le 31/12/2026. Pour changer de magasin, remplacer `mapsUrl` dans `business.ts` ; pour retirer le bouton, supprimer la ligne.

## Photos

Elles viennent de la boutique en ligne aurahome.ma. Utilisation confirmée le 31/12/2026.

## Mise en ligne et carte NFC

1. Importer sur Vercel, puis renseigner `share.canonicalUrl` si un domaine est ajouté.
2. Avec **NFC Tools**, écrire l'URL finale sur une puce NTAG213/215/216.
3. Tester sur iPhone et Android avant de verrouiller la puce (irréversible).
