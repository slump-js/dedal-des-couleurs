# Charte graphique : Dedal des Couleurs

## 1. Concept

Le nom « Dedal » évoque Dédale, l'architecte du labyrinthe. La charte assume cette idée : la galerie est un labyrinthe de couleurs dans lequel on entre volontiers. Le ton visuel est celui d'une revue d'art parisienne : grands titres à empattements, beaucoup d'air, cartels de musée sous chaque œuvre, et une couleur franche, le vermillon, utilisée avec parcimonie.

## 2. Logo

Fichier : `images/logo.svg` (vectoriel, 40 × 40).

Un tracé carré en spirale dessine un labyrinthe ; au centre, un carré vermillon figure la couleur que l'on atteint au bout du parcours. Le logotype associe « DEDAL » en capitales Fraunces graisse 700 et « des Couleurs » en italique.

| Règle | Valeur |
|---|---|
| Taille minimale | 32 px de côté à l'écran |
| Zone de protection | un quart de la largeur du symbole tout autour |
| Fond | ivoire `#F3EEE4` intégré au symbole, lisible aussi sur le pied de page noir |
| Interdits | déformer, changer la couleur du carré central, ajouter une ombre |

## 3. Couleurs

| Nom | Code | Rôle | Contraste mesuré |
|---|---|---|---|
| Ivoire | `#F3EEE4` | fond principal (papier) | référence |
| Ivoire foncé | `#E9E1D2` | fonds secondaires, encadrés | |
| Blanc cassé | `#FFFDF9` | cartes, formulaire, cadres | |
| Encre | `#17140F` | texte, boutons, pied de page | 15,88 : 1 sur ivoire |
| Encre douce | `#4A433A` | textes secondaires, cartels | 8,43 : 1 sur ivoire |
| Vermillon | `#A3271C` | accent, liens, erreurs, appel à l'action | 6,34 : 1 sur ivoire ; blanc sur vermillon 7,22 : 1 |
| Bleu de Prusse | `#1F3A5F` | bandeau artistes, focus clavier, succès | ivoire sur bleu 9,93 : 1 |
| Ocre | `#C99A3A` | détails décoratifs uniquement (trait de pinceau, séparateurs) | 7,14 : 1 sur encre |

Tous les textes dépassent le seuil WCAG AA de 4,5 : 1 ; la plupart dépassent le niveau AAA (7 : 1). L'ocre n'est jamais utilisé pour du texte sur fond clair.

Répartition conseillée : 70 % ivoire, 20 % encre, 10 % accents (vermillon, bleu, ocre).

## 4. Typographies

Deux familles libres (licence SIL Open Font License), hébergées dans le dossier `fonts/` pour éviter tout appel à un service tiers.

| Usage | Police | Graisses | Tailles |
|---|---|---|---|
| Titres, chiffres, citations | Fraunces (variable) | 300 à 700, romain et italique | H1 accueil 42 à 102 px ; H1 pages 38 à 80 px ; H2 32 à 54 px ; H3 23 px |
| Texte courant, interface | Manrope (variable) | 400 à 800 | 17 px sur mobile, 18 px sur ordinateur, interlignage 1,65 |
| Surtitres et cartels | Manrope 700 | capitales espacées de 0,14 em | 12 à 13 px |

Les tailles des titres sont fluides (fonction `clamp()`) : elles grandissent avec l'écran sans jamais devenir illisibles sur mobile.

## 5. Grille et espacements

| Élément | Valeur |
|---|---|
| Largeur maximale du contenu | 1312 px (1440 px sur très grand écran) |
| Grille ordinateur | 12 colonnes, compositions asymétriques (7 + 5, 5 + 7, 3 + 9) |
| Grille tablette | 2 colonnes |
| Grille mobile | 1 colonne |
| Marges latérales | 16 px à 48 px, fluides |
| Espace entre sections | 64 px à 136 px, fluide |
| Points de rupture | 640 px, 900 px, 1440 px |

## 6. Iconographie et images

Les œuvres sont présentées comme dans une galerie : cadre blanc, filet fin, ombre remplacée par un aplat vermillon décalé sur l'image principale de l'accueil. Chaque image porte un cartel numéroté (N° 01, N° 02…). Les illustrations utilisées sont des créations originales, signalées comme telles sur le site ; elles seront remplacées par les photographies des œuvres réelles de la galerie.

Aucune banque d'icônes n'est utilisée : les rares pictogrammes (flèche des liens, coche des filtres, signe d'alerte) sont des caractères typographiques, ce qui évite des fichiers supplémentaires.

## 7. Composants

| Composant | Description |
|---|---|
| Bouton principal | fond encre, texte ivoire, angle droit, hauteur 48 px ; survol vermillon |
| Bouton secondaire | contour encre 2 px, fond transparent ; survol plein |
| Lien flèche | texte gras souligné vermillon, flèche qui glisse au survol |
| Surtitre | capitales vermillon précédées d'un trait de 35 px |
| Cartel | numéro vermillon, titre en italique, technique en encre douce |
| Filtre | pastille arrondie, état actif plein avec coche (l'état ne dépend pas que de la couleur) |
| Champ de formulaire | hauteur 52 px, bordure 2 px ; erreur : bordure vermillon 3 px et message préfixé « Erreur » |

## 8. Principes d'interaction et d'animation

Les mouvements sont lents et doux (courbe `cubic-bezier(.2, .7, .2, 1)`), jamais en boucle. Le titre de l'accueil apparaît ligne par ligne puis un trait de pinceau ocre se dessine sous « couleur ». Les blocs apparaissent au défilement. Le menu mobile glisse à l'ouverture. Toutes ces animations sont neutralisées lorsque le visiteur a demandé la réduction des animations dans son système.
