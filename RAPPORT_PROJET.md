# Rapport de projet : site de la galerie Dedal des Couleurs

Projet de publication web, Licence Information Communication, Université Côte d'Azur.
Commanditaire fictif : Paul Dechewsky, galerie Dedal des Couleurs, 10 rue de la République, 75000 Paris.

## 1. Synthèse du cahier des charges

| Domaine | Ce qui est demandé |
|---|---|
| Objectifs du client | Faire connaître la galerie, augmenter les ventes, faciliter l'organisation d'expositions, informer sur les prestations, proposer une inscription gratuite, être bien référencé |
| Publics | Particuliers, artistes, professionnels (sociétés d'investissement) |
| Contrainte humaine | Client néophyte en nouvelles technologies |
| Pages minimales | Accueil graphique avec photo et slogan ; présentation de M. Dechewsky et de la galerie ; œuvres exposées ; formulaire d'inscription |
| Formulaire | Nom, prénom, mail, bouton ; aucun enregistrement ; contrôle du remplissage et du format du mail |
| Technique | HTML et CSS, au moins une animation CSS, index.html, dossier CSS, dossier images, responsive sans défilement horizontal |
| Qualité | W3C sans erreur, WAVE sans erreur ni problème de contraste, Lighthouse au dessus de 90 dans les 4 catégories |
| Conception | Benchmark UX, charte graphique, maquettes mobile et desktop, composants et interactions sous Figma |
| Publication | Site en ligne, dépôt GitHub avec plusieurs commits |
| Échéances | 18 octobre : étude graphique ; 15 novembre : GitHub ; 6 décembre : site en ligne et rapport de performance et référencement |
| Organisation | Équipe de 2 à 4 personnes, QCM individuel en fin de module |

La matrice détaillée se trouve dans `MATRICE_CONFORMITE.md`.

## 2. Publics, besoins et parcours

Ces profils sont des **hypothèses de conception** construites à partir du cahier des charges et du benchmark ; aucun entretien n'a été mené.

| Public | Besoin principal | Ce qui le rassure | Parcours prioritaire |
|---|---|---|---|
| Particulier amateur d'art | Voir les œuvres, comprendre l'univers de la galerie, savoir comment acheter | Images soignées, cartels, contact direct avec le galeriste | Accueil, Les œuvres, filtre, agrandissement, lien « Demander des informations » |
| Artiste | Savoir si son travail correspond à la galerie et comment proposer une exposition | Orientation artistique claire, procédure simple | Accueil, section Artistes, La galerie, « Exposer à la galerie », mail prérempli |
| Professionnel, société d'investissement | Évaluer la crédibilité de la galerie et ses artistes de référence | Ancienneté (plus de 30 ans), artistes cités, coordonnées complètes | Accueil, La galerie (artistes, repères), Contacter la galerie |
| Tout public | Rester informé | Gratuité, peu de données demandées, transparence | Bouton Inscription dans la navigation, formulaire |

## 3. Architecture de l'information

Quatre pages individuelles ont été préférées à une page unique : chaque page a son titre et sa description pour le référencement, l'évaluation est plus simple, et le client néophyte retrouve une structure qu'il comprend (une rubrique égale une page).

| N° | Page | Fichier | Rôle |
|---|---|---|---|
| 01 | Accueil | `index.html` | Donner le ton, présenter la galerie, orienter chaque public |
| 02 | La galerie | `pages/galerie.html` | Fondateur, engagements, mouvance expressionniste, contact, exposer |
| 03 | Les œuvres | `pages/oeuvres.html` | Catalogue filtrable, visionneuse, acquisition |
| 04 | Inscription | `pages/inscription.html` | Formulaire de démonstration |

La numérotation 01 à 04 apparaît dans la navigation et en grand chiffre en tête de chaque page : elle sert de repère, comme les chapitres d'une revue.

## 4. Trois directions artistiques comparées

| Critère (sur 5) | A. « Le Cartel » : cube blanc de musée, noir et blanc, typographie fine | B. « Atelier Pigment » : grands aplats de couleurs vives, collages | C. « La Revue » : magazine d'art, ivoire, serif expressif, accent vermillon |
|---|---|---|---|
| Originalité | 2 | 4 | 4 |
| Lisibilité | 5 | 2 | 4 |
| Pertinence pour une galerie expressionniste | 3 | 4 | 5 |
| Accessibilité (contrastes, sobriété) | 5 | 2 | 5 |
| Faisabilité en HTML et CSS | 5 | 3 | 5 |
| **Total** | 20 | 15 | **23** |

**Choix : C, « La Revue ».** Elle garde la lisibilité et le sérieux du cube blanc, mais la couleur des œuvres et la typographie expressive lui donnent une vraie personnalité. Elle emprunte au concept A le principe du cartel sous chaque image, et au concept B l'usage ponctuel d'aplats colorés (bandeau bleu, bandeau vermillon).

## 5. Charte graphique

Résumé (détails dans `docs/CHARTE_GRAPHIQUE.md`) : fond ivoire, texte encre, accents vermillon, bleu de Prusse et ocre ; Fraunces pour les titres, Manrope pour le texte ; grille de 12 colonnes asymétrique ; logo en forme de labyrinthe, en écho à Dédale.

Le slogan « Entrez dans le labyrinthe de la couleur. » relie le nom de la galerie, son logo et sa promesse : une collection où l'on se laisse guider par la couleur.

## 6. Choix techniques

| Choix | Raison |
|---|---|
| HTML5 et CSS3 sans framework | Conforme au cahier des charges, facile à relire et à expliquer |
| Un seul fichier CSS organisé en 20 sections commentées | Une seule requête, lecture guidée du code |
| JavaScript léger (un fichier, sans bibliothèque) | Seulement pour ce que le CSS ne sait pas faire : menu mobile, filtres, visionneuse, contrôle du formulaire, apparition au défilement |
| Le site fonctionne sans JavaScript | La navigation reste visible, les images s'ouvrent dans une nouvelle page, le formulaire utilise la validation native du navigateur |
| Polices hébergées localement | Pas d'appel à Google, meilleure performance et respect de la vie privée |
| Images WebP en 2 tailles (640 et 1000 px) avec `srcset`, dimensions déclarées, chargement différé | Performance et absence de décalage de mise en page |
| Visuels d'œuvres générés par programme (`outils/generer_oeuvres.py`) | Aucun problème de droits ; style cohérent avec l'expressionnisme ; signalés comme illustrations |
| Élément `dialog` natif pour la visionneuse | Gestion du focus et de la touche Échap par le navigateur |

## 7. Responsive

La feuille de style est écrite **mobile d'abord** : les règles de base décrivent l'affichage sur smartphone, puis trois points de rupture enrichissent la mise en page (640 px : 2 colonnes ; 900 px : navigation horizontale et grilles asymétriques ; 1440 px : largeur maximale élargie). Les tailles de titres et les espacements sont fluides grâce à `clamp()`. Les zones cliquables font au moins 44 px de haut. Le menu devient un bouton « Menu » avec libellé texte, plus compréhensible qu'une icône seule pour un public peu technophile.

## 8. Accessibilité

Lien « Aller au contenu », repères HTML (header, nav, main, footer), un seul H1 par page et hiérarchie H2, H3 respectée, textes alternatifs décrivant chaque toile, logos décoratifs avec alternative vide et liens nommés, focus clavier bleu épais toujours visible, menu et visionneuse utilisables au clavier (Échap ferme et rend le focus), filtres avec `aria-pressed` et coche visible, formulaire avec labels, messages d'erreur liés aux champs par `aria-describedby`, récapitulatif d'erreurs qui reçoit le focus, message de succès focalisé, préférence de réduction des animations respectée, contrastes de texte compris entre 6,3 : 1 et 15,9 : 1.

## 9. Référencement naturel

Titre et description uniques par page, langue déclarée, structure sémantique, contenus rédigés (histoire, artistes, prestations), noms de fichiers lisibles (`oeuvres.html`, `village-rouge-640.webp`), liens internes entre les pages, balises Open Graph, `robots.txt` et `sitemap.xml`. Aucune donnée structurée n'a été ajoutée, pour ne pas présenter des informations fictives comme vérifiées. Les vérifications qui demandent une adresse publique (indexation, Search Console, aperçu sur les réseaux sociaux, adresse absolue de l'image Open Graph) sont listées dans `AUDIT_FINAL.md`.

## 10. Contenus fictifs à signaler

| Élément | Statut |
|---|---|
| Visuels et titres des 8 œuvres | Illustrations créées pour la maquette, signalées sur le site |
| Prestations (conseil, organisation d'expositions, accompagnement des professionnels) | Déduites des besoins du cahier des charges, à confirmer avec le client |
| Phrase « Un lieu dédié à la collection… » | Reformulation d'une idée du cahier des charges, présentée comme principe de la galerie et non comme une citation |
| Notices des artistes (dates, lieux de naissance) | Faits historiques publics, à relire par l'équipe |

## 11. Répartition du travail en équipe

Le cahier des charges impose une équipe de 2 à 4 personnes. Proposition de répartition à adapter : responsable conception (benchmark, Figma), responsable intégration (HTML, CSS), responsable qualité (W3C, WAVE, Lighthouse, xrespond), responsable publication et rapport (GitHub, rapport final). Chaque membre doit pouvoir expliquer l'ensemble pour le QCM individuel.
