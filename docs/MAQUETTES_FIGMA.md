# Spécifications pour les maquettes Figma

Aucun fichier Figma n'a pu être créé depuis l'environnement de travail. Ce document donne tout ce qu'il faut pour le construire en une à deux séances, et le dossier `docs/maquettes` contient pour chaque page :

| Fichier | Contenu |
|---|---|
| `wireframe-<page>-desktop.jpg` et `wireframe-<page>-mobile.jpg` | schémas filaires (structure, sans couleur ni image) |
| `maquette-<page>-desktop.jpg` et `maquette-<page>-mobile.jpg` | captures du site intégré, à utiliser comme calque de référence dans Figma |

Ces images sont des captures du site HTML ; elles ne remplacent pas le fichier Figma demandé par le cahier des charges.

## 1. Préparation du fichier

Créer un fichier « Dedal des Couleurs, maquettes » avec trois pages Figma : **Fondations**, **Composants**, **Écrans**.

**Fondations**

| Élément | À créer |
|---|---|
| Styles de couleur | Ivoire F3EEE4, Ivoire foncé E9E1D2, Blanc cassé FFFDF9, Encre 17140F, Encre douce 4A433A, Vermillon A3271C, Vermillon foncé 7E1D14, Bleu 1F3A5F, Ocre C99A3A |
| Styles de texte | Display XL (Fraunces 400, 96/94), Titre page (Fraunces 400, 72/72), H2 (Fraunces 500, 52/56), H3 (Fraunces 500, 23/25), Corps (Manrope 400, 18/30), Corps mobile (Manrope 400, 17/28), Surtitre (Manrope 700, 13, capitales, espacement 14 %), Cartel (Manrope 400, 14) |
| Grilles | Desktop 1440 : 12 colonnes, marge 48, gouttière 32 ; Mobile 375 : 4 colonnes, marge 16, gouttière 16 |
| Polices | Fraunces et Manrope sont disponibles directement dans Figma (Google Fonts) |

## 2. Composants et variantes

| Composant | Propriétés et variantes | Interaction à prototyper |
|---|---|---|
| Bouton | Type = Principal, Secondaire, Clair ; État = Repos, Survol, Focus | While hovering : passage à Survol |
| Lien flèche | État = Repos, Survol (flèche décalée de 4 px) | While hovering |
| Barre de navigation | Format = Desktop, Mobile fermé, Mobile ouvert ; Page active = 1 à 4 | Mobile : On tap sur « Menu » : Change to Mobile ouvert (Smart animate 350 ms, ease out) |
| Lien de navigation | État = Repos, Survol, Actif (trait vermillon sous le texte) | While hovering |
| Cartel | Numéro, titre, technique (propriétés de texte) | Aucune |
| Carte œuvre | Image, cartel, lien « Demander des informations » ; État = Repos, Survol (image agrandie à 103,5 %, étiquette « Agrandir » visible) | On click : Open overlay « Visionneuse » |
| Filtre | Libellé ; État = Inactif, Actif (plein, avec coche) | On click : Change to Actif |
| Champ | État = Vide, Focus, Rempli, Erreur (bordure vermillon 3 px et message « Erreur : … ») | On click : Focus |
| Message de formulaire | Type = Récapitulatif d'erreurs, Succès de démonstration | Après clic sur Envoyer |
| Pied de page | Format = Desktop, Mobile | Aucune |

## 3. Écrans

Créer 8 cadres : Accueil, Galerie, Œuvres, Inscription, chacun en **Desktop 1440** et **Mobile 375**. Suivre l'ordre des blocs ci-dessous (identique au site).

| Page | Blocs dans l'ordre |
|---|---|
| Accueil | Navigation ; hero (surtitre, slogan sur 3 lignes, trait de pinceau, chapô, 2 boutons, toile encadrée avec aplat vermillon et cartel) ; 30+ et texte « La galerie » ; sélection de 3 toiles asymétriques et encadré « Voir toutes les œuvres » ; 3 publics en escalier ; bandeau bleu des artistes ; bandeau vermillon d'inscription ; pied de page |
| Galerie | Navigation ; grand « 02 » et titre ; image et texte du fondateur avec lettrine et citation ; 3 engagements ; mouvance expressionniste et 6 artistes ; 3 repères sur fond encre ; encadré « Exposer à la galerie » ; contact ; pied de page |
| Œuvres | Navigation ; grand « 03 », titre, note sur les visuels d'illustration ; filtres ; grille de 8 œuvres en 3 colonnes (2 en tablette, 1 en mobile) ; 3 étapes d'acquisition ; pied de page ; overlay Visionneuse |
| Inscription | Navigation ; grand « 04 », titre, 3 engagements, image ; panneau formulaire (3 champs, bouton pleine largeur, mention de démonstration) ; pied de page ; variantes Erreurs et Succès |

## 4. Prototype à présenter

1. Accueil Desktop : clic sur « Les œuvres » vers Œuvres Desktop.
2. Œuvres : clic sur un filtre (variante Actif), clic sur une œuvre (overlay Visionneuse, fermeture par le bouton Fermer).
3. Inscription : clic sur Envoyer vers l'écran Erreurs, puis vers l'écran Succès.
4. Accueil Mobile : clic sur Menu (Mobile ouvert), puis sur « Inscription ».

## 5. Cohérence maquette et site

Toute modification faite dans Figma doit être reportée dans le code, et inversement, car le cahier des charges exige que le site soit conforme aux deux maquettes.
