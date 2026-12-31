# Aura Home : carte de visite digitale NFC (Popcard)

Carte NFC d'**Aura Home, mobilier turc, gros et détail**.
Site statique d'une page (React, TypeScript, Vite, Tailwind CSS 4, Framer Motion), sans backend, prêt pour Vercel.

Le style reprend celui de leur site aurahome.ma : fond ivoire, photo du salon, titres à empattements, section noire avec les cinq catégories numérotées. À l'ouverture, deux portes de placard coulissent et révèlent le salon ; elles se referment entre deux catégories.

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

Pas de bouton : la fiche fournie est celle du magasin de Berrechid, fermé définitivement le 31/12/2026 (annonce Instagram du 13/12/2026). Pour un nouveau magasin, ajouter `mapsUrl` dans `business.ts`.

## Photos

Elles viennent de la boutique en ligne aurahome.ma. Utilisation confirmée le 31/12/2026.

## Mise en ligne et carte NFC

1. Importer sur Vercel, puis renseigner `share.canonicalUrl` si un domaine est ajouté.
2. Avec **NFC Tools**, écrire l'URL finale sur une puce NTAG213/215/216.
3. Tester sur iPhone et Android avant de verrouiller la puce (irréversible).
