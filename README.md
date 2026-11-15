# Dedal des Couleurs

Site vitrine de la galerie d'art fictive Dedal des Couleurs (Paris), réalisé pour le projet « Publication Web » de la Licence Information Communication, Université Côte d'Azur.

Technologies : HTML5, CSS3, un petit fichier JavaScript sans bibliothèque. Aucune installation n'est nécessaire.

## Contenu du dossier

| Élément | Rôle |
|---|---|
| `index.html` | Page 01, accueil |
| `pages/galerie.html` | Page 02, la galerie et son histoire |
| `pages/oeuvres.html` | Page 03, les œuvres exposées |
| `pages/inscription.html` | Page 04, formulaire d'inscription (démonstration, aucune donnée enregistrée) |
| `css/style.css` | Feuille de style unique, commentée, écrite mobile d'abord |
| `js/main.js` | Menu mobile, filtres, visionneuse, contrôle du formulaire |
| `images/` | Logo, image de partage, visuels des œuvres en WebP |
| `fonts/` | Polices Fraunces et Manrope (licence SIL OFL incluse) |
| `docs/` | Charte graphique, benchmark, spécifications Figma, maquettes, wireframes, rapports d'audit |
| `outils/` | Générateur des visuels et script de tests automatisés |
| `MATRICE_CONFORMITE.md` | Exigences du professeur et leur statut |
| `RAPPORT_PROJET.md` | Choix UX, UI, techniques, responsive, SEO, accessibilité |
| `AUDIT_FINAL.md` | Résultats réellement mesurés et contrôles restant à faire |
| `robots.txt`, `sitemap.xml`, `.nojekyll` | Référencement et publication sur GitHub Pages |

## Voir le site en local

Le plus simple : ouvrir `index.html` dans un navigateur.

Pour un fonctionnement identique au site en ligne (recommandé avant Lighthouse), lancer un petit serveur depuis le dossier du projet :

```
python3 -m http.server 8080
```

puis ouvrir `http://localhost:8080` dans le navigateur. Sous Windows, remplacer `python3` par `py`. Avec VS Code, l'extension Live Server fait la même chose.

## Publier sur GitHub et GitHub Pages

1. Créer un compte sur github.com si besoin, puis un nouveau dépôt public nommé `dedal-des-couleurs`, sans README.
2. Ajouter chaque membre de l'équipe : Settings, Collaborators.
3. Dans un terminal ouvert dans le dossier du projet :

```
git init
git branch -M main
git remote add origin https://github.com/VOTRE-PSEUDO/dedal-des-couleurs.git
```

4. Faire les commits au fur et à mesure du travail réel de l'équipe (voir la séquence proposée ci dessous), puis envoyer :

```
git push -u origin main
```

5. Sur GitHub : Settings, Pages, Source « Deploy from a branch », branche `main`, dossier `/ (root)`, Save. Le site est en ligne après une à deux minutes à l'adresse `https://VOTRE-PSEUDO.github.io/dedal-des-couleurs/`.
6. Après publication, remplacer `VOTRE-PSEUDO` dans `sitemap.xml` et `robots.txt`, et mettre l'adresse absolue de l'image de partage dans les balises `og:image` des 4 pages, puis faire un dernier commit.

### Séquence de commits proposée

Chaque commit doit correspondre à un travail réellement fait à ce moment là. Ne pas antidater les commits.

| Ordre | Fichiers ajoutés | Message |
|---|---|---|
| 1 | `README.md`, `MATRICE_CONFORMITE.md`, `docs/BENCHMARK_UX.md` | `Analyse du cahier des charges et benchmark UX` |
| 2 | `docs/CHARTE_GRAPHIQUE.md`, `docs/MAQUETTES_FIGMA.md`, `docs/maquettes/`, `images/logo.svg` | `Charte graphique, logo et maquettes` |
| 3 | `index.html`, `css/`, `fonts/`, `images/` | `Intégration de la page d accueil` |
| 4 | `pages/galerie.html`, `pages/oeuvres.html` | `Pages galerie et œuvres` |
| 5 | `pages/inscription.html`, `js/main.js` | `Formulaire d inscription et interactions` |
| 6 | `robots.txt`, `sitemap.xml`, `.nojekyll`, `outils/` | `Référencement et préparation de la publication` |
| 7 | `RAPPORT_PROJET.md`, `AUDIT_FINAL.md`, `docs/audit/` | `Rapport de projet et audit` |

Commandes pour un commit (exemple du premier) :

```
git add README.md MATRICE_CONFORMITE.md docs/BENCHMARK_UX.md
git commit -m "Analyse du cahier des charges et benchmark UX"
```

## Vérifications avant remise

| Contrôle | Outil | Objectif |
|---|---|---|
| HTML | validator.w3.org | 0 erreur sur les 4 pages |
| CSS | jigsaw.w3.org/css-validator | 0 erreur |
| Accessibilité | wave.webaim.org | 0 erreur, 0 contraste, 10 alertes au plus |
| Performances et SEO | Lighthouse (Chrome, outils de développement) | plus de 90 dans les 4 catégories, mobile et ordinateur |
| Responsive | xrespond.com | aucune barre de défilement horizontale |
| GitHub | page du dépôt | plusieurs commits, site en ligne |

## Relancer les tests automatisés (facultatif)

Le script `outils/tests/qa.mjs` utilise Node.js, Playwright et axe core. Depuis un dossier de travail : `npm i playwright axe-core`, `npx playwright install chromium`, lancer le serveur local du projet sur le port 8080, puis exécuter le script depuis ce dossier de travail (adapter la ligne qui lance Chromium : `chromium.launch()` suffit sur un ordinateur personnel).

## Crédits

Visuels des œuvres : illustrations originales générées par `outils/generer_oeuvres.py`, créées pour ce projet. Polices : Fraunces (Undercase Type) et Manrope (Mikhail Sharanda), licence SIL Open Font License 1.1. Galerie, personnes et œuvres fictives, dans le cadre d'un exercice universitaire.
