# Assets à fournir pour Horizon Hoops

> Liste de ce qu'il me manque pour remplacer les visuels provisoires par ceux de la marque.
> Tout ce qui est déjà dans le dossier est utilisable tel quel ; cette liste sert au passage en production.

---

## Priorité A — indispensables au lancement

| Asset | Spécification | Emplacement |
|---|---|---|
| Packshots tee | 1 image par couleur × face (avant/arrière) + détail | `public/products/` |
| Packshots hoodie | Idem, noir et gris chiné | `public/products/` |
| Packshots sac | Avant + détail cordon | `public/products/` |
| Designs source | PNG transparent 300 dpi, fond perdu, taille d'impression réelle | `brand/designs/` |
| Logos | SVG : mark, monogramme, wordmark, versions clair/sombre, favicon | `brand/logo/` |
| Photo OG | JPG 1200×630, lisible en vignette | `public/` |
| Fiche produits | Nom, description, matière, entretien, guide des tailles, couleurs, tailles | `src/lib/catalog.ts` |
| Infos légales | Raison sociale, SIRET, adresse, email, médiateur | `src/lib/site.ts` |
| Liens sociaux | Instagram, TikTok (comptes réels) | `src/lib/site.ts` |

## Priorité B — image de marque

| Asset | Spécification |
|---|---|
| Campagne portée | 8 à 12 photos verticales 4:5, 2000 px minimum, grain/flash |
| Lookbook | 5 à 8 images horizontales et verticales, cohérentes |
| Lifestyle Paris | Terrain, rues, métro, salle de sport (droits à l'image OK) |
| Détails matière | Macro couture, maille, zip, cordon |
| Direction de casting | Silhouettes, âges, attitudes (2 à 4 profils) |
| Moodboard | 10 à 20 références annotées (ce qu'on garde / ce qu'on évite) |

## Priorité C — éléments custom du site

| Élément | Format / spec |
|---|---|
| Curseur custom | SVG 32×32, point + anneau, état normal et état « cliquable » |
| Favicon | SVG + PNG 512 |
| Icônes sociales | SVG monochromes |
| Animation de chargement | SVG ou lottie léger (logo + lancer franc) |
| Illustration 404 | SVG ou PNG, « Hors-jeu. » |
| Stickers / patchs / étiquettes | SVG ou PNG haute résolution |
| Motifs terrain | SVG vectoriel (demi-terrain, cercle central, arc 3 points) |
| Écran de commande / packing slip | PDF print-ready |
| Cartes de remerciement | Recto/verso, 90×50 mm |

## Priorité D — contenu et marque

- Manifeste (150–300 mots) et version courte (1 phrase).
- Noms et histoires des pièces (1 phrase + 1 paragraphe).
- FAQ réelle (livraison, tailles, retours, production).
- Guide des tailles mesuré (cm, à plat).
- Bio du fondateur + photo.
- Grille tarifaire validée (prix produit, livraison, seuil de livraison offerte).
- Calendrier des drops.

---

## Conventions de nommage

```
products/{produit}-{couleur}-{vue}.webp     ex. tee-black-front.webp
campaign/{annee}-{drop}-{numero}.jpg        ex. 2026-drop0-01.jpg
brand/logo/{type}-on-{light|dark}.svg       ex. mark-on-dark.svg
brand/designs/{produit}-{couleur}-{face}.png
```

Règles : minuscules, tirets, pas d'accents ni d'espaces, pas de `final-v2-vraiment-final`.
