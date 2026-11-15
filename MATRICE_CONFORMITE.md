# Matrice de conformité au cahier des charges

Sources : **P** = « 1 Projet.pdf » (cahier des charges, 4 pages), **S** = « Presentation projet.pdf » (diaporama, 6 diapositives).

Statuts : **Testé** (vérifié par un outil ou un test réel dans l'environnement de travail), **Réalisé** (présent mais à contrôler par l'équipe), **À faire** (ne peut être fait que par l'équipe), **À vérifier** (contrôle avec l'outil exact du professeur encore nécessaire).

## Contenu et pages

| N° | Exigence | Source | Réponse apportée | Fichier ou livrable | Vérification | Statut |
|---|---|---|---|---|---|---|
| 1 | Page d'accueil graphique (photo) avec slogan simple | P p.3 | Grande toile encadrée, slogan « Entrez dans le labyrinthe de la couleur. » | index.html | Captures desktop et mobile | Testé |
| 2 | Page présentant M. Dechewsky, sa galerie, son histoire | P p.3 | Fondateur, engagements, mouvance expressionniste, repères, contact | pages/galerie.html | Captures, liens | Testé |
| 3 | Page des œuvres exposées | P p.3 | Catalogue de 8 œuvres, filtres, visionneuse, cartels | pages/oeuvres.html | Test filtres et visionneuse | Testé |
| 4 | Page avec formulaire d'inscription | P p.3 | Formulaire nom, prénom, mail, bouton | pages/inscription.html | Tests automatisés | Testé |
| 5 | Formulaire : nom, prénom, mail, bouton d'envoi | P p.3 | Exactement ces 4 éléments | pages/inscription.html | Lecture du code, axe | Testé |
| 6 | Formulaire sans enregistrement des données | P p.3 | Aucun envoi réseau, aucun stockage ; message de démonstration | js/main.js | URL inchangée après envoi, aucune requête | Testé |
| 7 | Contrôle de remplissage et d'intégrité du mail | P p.3 | Champs vides et 5 formats de mail incorrects refusés, messages accessibles | js/main.js | qa.mjs (voir AUDIT_FINAL.md) | Testé |
| 8 | Toutes les pages accessibles depuis une barre de navigation en haut | P p.3 | Barre fixe en haut, menu déroulant accessible sur mobile | 4 fichiers HTML | Tests menu clavier, Échap, liens | Testé |
| 9 | Pages individuelles ou page unique avec défilement | P p.3 | Choix : 4 pages individuelles | structure | Liens internes testés | Testé |
| 10 | Informer sur les prestations | P p.2 | Section « Une galerie pour chaque regard », « Exposer à la galerie », « Comment se passe une acquisition » | index, galerie, oeuvres | Relecture | Réalisé (prestations à confirmer avec le client) |
| 11 | Cibles : particuliers, artistes, professionnels | P p.2 | Un parcours dédié à chaque public | index.html, galerie.html | Relecture | Réalisé |
| 12 | Photos de banques libres ou payantes, filigrane accepté | P p.3 | Visuels originaux générés par programme, libres de droits, signalés comme illustrations | images/oeuvres | Mention sur le site | Réalisé |

## Conception

| N° | Exigence | Source | Réponse apportée | Fichier ou livrable | Vérification | Statut |
|---|---|---|---|---|---|---|
| 13 | Rassembler et organiser l'information (étude utilisateur) | P p.3, S d.5 | Publics, besoins, parcours, architecture | RAPPORT_PROJET.md | Relecture | Réalisé (hypothèses, sans enquête de terrain) |
| 14 | Étude benchmark UX | P p.3, S d.2 | Grille de 6 sites | docs/BENCHMARK_UX.md | Captures à ajouter par l'équipe | À vérifier |
| 15 | Charte graphique, logo si besoin | P p.3 | Couleurs, typographies, grille, logo labyrinthe | docs/CHARTE_GRAPHIQUE.md, images/logo.svg | Contrastes calculés | Réalisé |
| 16 | Maquette 4 pages minimum, 2 formats (mobile, desktop) | P p.3 | Spécifications Figma, captures de référence et schémas filaires des 4 pages en 2 formats | docs/MAQUETTES_FIGMA.md, docs/maquettes | Fichiers présents | Réalisé |
| 17 | Composants et interactions réalisés sous Figma (ou XD) | P p.3 | Spécification détaillée des composants, variantes et prototypage | docs/MAQUETTES_FIGMA.md | Fichier Figma à construire | **À faire** |
| 18 | Maquette tenant compte des nouvelles tendances, design original | P p.3 | Direction « La Revue » : éditorial, typographie variable, grille asymétrique | site et docs | Revue critique | Réalisé |
| 19 | Le site est conforme aux 2 maquettes | P p.4 | Maquettes dérivées du site ; à garder synchronisées dans Figma | docs/maquettes | Comparaison visuelle | À vérifier après Figma |

## Intégration et technique

| N° | Exigence | Source | Réponse apportée | Fichier ou livrable | Vérification | Statut |
|---|---|---|---|---|---|---|
| 20 | Intégration HTML/CSS responsive | P p.3 | Approche mobile first, 3 points de rupture | css/style.css | 9 largeurs de 320 à 1920 px | Testé |
| 21 | Au moins un fichier index.html, un dossier CSS, un dossier images | P p.3 | index.html, css/, images/ | racine du projet | Arborescence | Testé |
| 22 | Au moins une animation CSS | P p.3 | @keyframes line-up, brush-draw, rise, menu-open, fade-in | css/style.css | Inspection ; respect de prefers-reduced-motion testé | Testé |
| 23 | HTML et CSS sans erreur au validateur W3C | P p.4 | Code validé | HTML et CSS | Nu HTML Checker hors ligne (moteur de validator.w3.org) : 0 erreur, 0 alerte | Testé pour le HTML ; **À vérifier** pour le CSS sur jigsaw.w3.org |
| 24 | WAVE : 0 erreur, 0 problème de contraste, une dizaine d'alertes maximum | P p.4 | Contrastes de 6,3:1 à 15,9:1 sur le texte | site | axe core : 0 violation sur 8 contrôles ; WAVE non disponible ici | **À vérifier** avec WAVE |
| 25 | Lighthouse supérieur à 90 % (performances, accessibilité, bonnes pratiques, SEO) | P p.4 | Images WebP, polices locales, pas de dépendance | site | Lighthouse 13 en local : 95 à 100 partout | Testé en local ; **À refaire** en ligne |
| 26 | Aucune barre de défilement horizontale (xrespond.com) | P p.4 | Grilles fluides, images limitées à 100 % | site | Mesure scrollWidth sur 9 largeurs et 4 pages | Testé ; **À vérifier** sur xrespond |
| 27 | Bon référencement naturel | P p.1 à p.3 | Titres et descriptions uniques, Hn, alternatives, Open Graph, robots.txt, plan du site | site | Lighthouse SEO 100 | Testé en local |
| 28 | Accessibilité | P p.1, p.3 | Lien d'évitement, focus visible, labels, erreurs liées, clavier | site | axe core, tests clavier | Testé |

## Publication et échéances

| N° | Exigence | Source | Réponse apportée | Fichier ou livrable | Vérification | Statut |
|---|---|---|---|---|---|---|
| 29 | Dépôt GitHub avec plusieurs commits | P p.4, S d.6 | Procédure et séquence de commits dans README.md | README.md | Dépôt à créer | **À faire** |
| 30 | Site accessible en ligne | P p.4, S d.6 | Compatible GitHub Pages (chemins relatifs, .nojekyll) | README.md | Publication à faire | **À faire** |
| 31 | Étude graphique (UX, benchmark, maquettes) avant le 18 octobre minuit | S d.6 | Livrables de conception prêts | docs/ | Date déjà dépassée au 22 octobre | **À régulariser** avec l'enseignant |
| 32 | Compte GitHub (HTML et CSS) avant le 15 novembre minuit | S d.6 | Procédure prête | README.md | | **À faire** |
| 33 | Site en ligne et rapport d'analyse performance et référencement avant le 6 décembre | S d.6 | AUDIT_FINAL.md sert de base au rapport | AUDIT_FINAL.md | Mesures en ligne à ajouter | **À faire** |
| 34 | Travail en équipe de 2 à 4 personnes | S d.5 | Répartition des rôles à préciser | RAPPORT_PROJET.md | | **À faire** |
| 35 | QCM individuel en dernière séance | S d.6 | Rapport rédigé pour pouvoir expliquer chaque choix | RAPPORT_PROJET.md | | À préparer |
