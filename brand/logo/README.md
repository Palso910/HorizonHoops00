# Logos HORIZON HOOPS — v2

Tous les textes sont convertis en tracés : aucun fichier ne dépend d'une police.

| Fichier | Usage |
|---|---|
| `logo-primary-on-dark/on-light.svg` | Logo principal (symbole + HORIZON HOOPS + signature). Site, packaging, documents. |
| `mark-on-dark/on-light.svg` | Symbole seul. Poitrine des vêtements, avatar. |
| `mark-currentColor.svg` | Symbole qui prend la couleur du thème (site, mode jour/nuit). |
| `monogram-hh-*.svg` | Monogramme HH. Étiquettes, sticker, avatar, tampon. |
| `wordmark-*.svg` | HORIZON HOOPS sur une ligne. Footer, emails, hangtag. |
| `mark-embroidery-*.svg` | Version brodée : traits épais, sans ligne basse. Minimum 35 mm. |
| `favicon.svg` | Favicon (carré arrondi noir). |

## Changements par rapport à la v1
- Point orange plus gros : il devient la signature de la marque (le seul orange du logo).
- Traits régularisés, ligne horizon à égale distance du cercle.
- Wordmark en tracking large, une seule couleur.
- Monogramme HH nouveau : deux H séparés par le point orange, qui joue le rôle de l'horizon.

## Règles d'usage
1. Un seul logo par support, jamais répété (pas de motif logo sur le t-shirt/hoodie).
2. Zone de protection : au moins la hauteur du point orange sur tous les côtés, soit 1/10 de la largeur du symbole.
3. Tailles minimales : symbole 12 mm (impression), 24 px (écran). En dessous : monogramme ou favicon.
4. Couleurs : blanc cassé #F5F5F0 sur fond sombre, noir #0A0A0A sur fond clair. Orange #FF5A1F uniquement pour le point et le filet.
5. Interdit : déformer, ajouter une ombre, colorier le cercle, mettre l'orange sur un fond orange.
6. Broderie : 2 fils (blanc cassé ou noir + orange). Pas de tagline brodée.

## Régénérer
`python3 logos_generator.py` (requiert fonttools). Modifier le script, pas les SVG à la main.
