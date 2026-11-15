# Audit final

Date des mesures : 22 octobre 2026. Site servi en local (`python3 -m http.server`), sans compression. Les résultats en ligne peuvent différer : ils doivent être refaits après publication pour le rapport du 6 décembre.

## 1. Résultats mesurés

### Lighthouse 13.5 (navigateur Chromium 153 sans interface)

Rapports complets : `docs/audit/*.report.html`.

| Page | Mode | Performances | Accessibilité | Bonnes pratiques | SEO | LCP | CLS |
|---|---|---|---|---|---|---|---|
| Accueil | Mobile | 98 | 100 | 100 | 100 | 2,4 s | 0 |
| Accueil | Ordinateur | 100 | 100 | 100 | 100 | 0,5 s | 0 |
| La galerie | Mobile | 98 | 100 | 100 | 100 | 2,4 s | 0 |
| La galerie | Ordinateur | 100 | 100 | 100 | 100 | 0,4 s | 0 |
| Les œuvres | Mobile | 95 | 100 | 100 | 100 | 2,9 s | 0 |
| Les œuvres | Ordinateur | 100 | 100 | 100 | 100 | 0,6 s | 0 |
| Inscription | Mobile | 99 | 100 | 100 | 100 | 1,9 s | 0 |
| Inscription | Ordinateur | 100 | 100 | 100 | 100 | 0,4 s | 0 |

Objectif du cahier des charges (plus de 90 dans chaque catégorie) : **atteint en local sur les 8 mesures**.

### Validation du code

| Outil | Portée | Résultat |
|---|---|---|
| Nu HTML Checker (vnu.jar, même moteur que validator.w3.org/nu), hors ligne | 4 pages HTML | 0 erreur, 0 alerte |
| Nu HTML Checker, option CSS | css/style.css | 0 erreur |
| Stylelint (règles standard) | css/style.css | aucune erreur de syntaxe ; remarques de style seulement (guillemets autour des noms de police, propriété `clip` du masquage accessible) |
| Validateur CSS W3C Jigsaw | | **non exécuté** : service inaccessible depuis l'environnement de travail |

### Tests automatisés fonctionnels (`outils/tests/qa.mjs`)

**104 contrôles réussis sur 104.** Détail : `docs/audit/resultats-tests-automatises.txt`.

| Domaine | Ce qui a été testé | Résultat |
|---|---|---|
| Défilement horizontal | 4 pages à 320, 360, 375, 414, 768, 1024, 1280, 1440 et 1920 px | aucun débordement |
| Ressources | images et polices chargées, aucune requête en échec, aucune erreur dans la console | conforme |
| Liens | 21 liens internes et ancres | tous valides |
| Accessibilité axe core 4 (WCAG 2.0, 2.1, 2.2 A et AA, bonnes pratiques) | 4 pages en 1440 px et 375 px | 0 violation |
| Formulaire vide | 3 erreurs, champs marqués invalides, focus sur le récapitulatif | conforme |
| Mails incorrects | `lea.martin@exemple`, `lea@`, `@exemple.fr`, `lea martin@exemple.fr`, `lea.exemple.fr` | tous refusés |
| Données valides | message de démonstration, aucune navigation ni envoi, focus sur le message | conforme |
| Clavier | formulaire rempli et envoyé au clavier ; menu ouvert avec Entrée, fermé avec Échap | conforme |
| Œuvres | filtres (3 paysages, 8 au total), visionneuse ouverte, fermée par Échap avec retour du focus | conforme |
| Sans JavaScript | navigation visible et utilisable sur les 4 pages | conforme |
| Réduction des animations | animations neutralisées, contenus visibles | conforme |

### Contrastes calculés

Tous les couples texte et fond dépassent 6,3 : 1 (détail dans `docs/CHARTE_GRAPHIQUE.md`). axe core signale seulement 4 éléments « à revoir manuellement » par page : les petits numéros 01 à 04 de la navigation, qu'il ne sait pas évaluer à cause du trait animé placé sous les liens. Ces numéros sont vermillon sur ivoire (6,34 : 1) et décoratifs (`aria-hidden`).

## 2. Ce qui n'a pas pu être vérifié ici

| Contrôle | Pourquoi | Ce que vous devez faire |
|---|---|---|
| WAVE | extension et service en ligne indisponibles | Lancer WAVE sur les 4 pages publiées ; objectif 0 erreur, 0 contraste, 10 alertes au plus |
| Validateur CSS W3C (jigsaw) | service bloqué | Coller l'adresse de `css/style.css` sur jigsaw.w3.org/css-validator ; points à surveiller : `::backdrop`, `break-inside`, `columns`. Les alertes sur les variables CSS sont normales |
| validator.w3.org en ligne | service bloqué | Revalider les 4 pages en ligne pour la capture du rapport (le moteur hors ligne utilisé est le même) |
| xrespond.com | service en ligne | Charger le site publié et faire les captures demandées |
| Lighthouse en ligne | site non publié | Relancer Lighthouse sur l'adresse GitHub Pages, en navigation privée, en mode mobile puis ordinateur |
| SEO après publication | nécessite une adresse publique | Remplacer `VOTRE-PSEUDO` dans `sitemap.xml` et `robots.txt` ; mettre l'adresse absolue de `images/partage-dedal.jpg` dans les balises `og:image` ; tester l'aperçu de partage ; facultatif : Google Search Console |
| Lecteur d'écran | non disponible | Parcourir le formulaire avec NVDA (Windows) ou VoiceOver (Mac, iPhone) |
| Navigateurs réels | seul Chromium a été utilisé | Vérifier Firefox, Safari (iPhone) et Chrome Android |

## 3. Défauts et limites connus

| Point | Impact | Piste |
|---|---|---|
| Les toiles du fichier Figma sont des aplats de couleur | aperçu moins fidèle | Déposer les 8 images dans les composants « Œuvre » de la page 01 |
| Benchmark non illustré de captures datées | crédibilité de l'étude | Ajouter 2 captures par site |
| Œuvres et prestations fictives | normal pour une maquette, signalé sur le site | Valider avec l'enseignant |
| Les images Open Graph utilisent un chemin relatif | aperçu de partage incomplet tant que le site n'est pas publié | Mettre l'adresse absolue après publication |
| Le LCP mobile de la page Œuvres (2,9 s simulés) est le plus élevé | score 95, au dessus de l'objectif | GitHub Pages compresse les fichiers, le résultat devrait être égal ou meilleur |

## 4. Revue critique, du point de vue d'un enseignant exigeant

| Question | Réponse honnête |
|---|---|
| Vraie réflexion UX ? | Oui sur la structure (publics, parcours, architecture, benchmark), mais fondée sur des hypothèses ; un mini test avec 3 personnes renforcerait le dossier |
| Choix graphiques justifiés ? | Oui : grille comparative des 3 directions et charte argumentée |
| Site professionnel et original ? | Identité forte (labyrinthe, revue d'art) ; les visuels générés restent des illustrations naïves |
| Quatre pages présentes ? | Oui, testées |
| Mobile et desktop cohérents ? | Oui, captures dans `docs/maquettes` |
| Le site fonctionne-t-il ? | Oui, 104 contrôles automatisés réussis |
| HTML et CSS valides ? | HTML : oui (moteur W3C hors ligne). CSS : à confirmer sur Jigsaw |
| Accessibilité contrôlée ? | Oui avec axe core et des tests clavier ; WAVE reste à passer |
| Lighthouse mesuré ? | Oui en local ; à refaire en ligne |
| Publiable ? | Oui, chemins relatifs compatibles GitHub Pages |
| Pouvez vous expliquer les choix ? | Le rapport et les commentaires du CSS et du JavaScript sont faits pour cela |
