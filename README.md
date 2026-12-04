# FloraDesk — Gestion de pépinière & météo agricole

[🌐 Essayer la démo en ligne](https://floradesk-red.vercel.app)

**Gérer les plantes, suivre les stocks et consulter la météo depuis une seule interface.**

FloraDesk est une application web Front-End développée avec **HTML5, Tailwind CSS et JavaScript Vanilla**. Elle permet de gérer l’inventaire d’une pépinière et d’afficher les conditions météo d’une ville pour accompagner l’entretien des plantes.

Projet individuel réalisé dans le cadre du **brief de soutenance croisée n°1 — YouCode Safi, promotion 2026/2027**.

[ Dépôt GitHub](https://github.com/Yassine-aboulayt/FloraDesk) · [📋 Tableau Jira](https://aboulaytemolay0.atlassian.net/jira/software/projects/FLORA/boards/35)

## 📖 Contexte et objectifs

Une pépinière doit suivre les arrivages, les quantités disponibles, les prix et les risques de rupture. Elle doit également tenir compte des conditions météo pour organiser les soins des plantes.

FloraDesk centralise ces besoins : un tableau de bord résume l’inventaire, des cartes permettent de consulter et modifier les plantes, et un module météo fournit les conditions locales avec un conseil d’entretien.

## ✨ Fonctionnalités

### Tableau de bord

- Nombre de références disponibles : plantes dont la quantité est supérieure à zéro.
- Quantité totale d’unités en stock.
- Valeur totale de l’inventaire en DH : somme de `quantité × prix unitaire`.
- Recalcul après chaque ajout, modification ou suppression.
- Indicateurs globaux indépendants des recherches et filtres appliqués.

### Inventaire et CRUD

- Chargement initial depuis `Data/plants.json` avec `fetch` et `async/await`.
- Cartes avec photo, nom commun, nom scientifique, catégorie, exposition, prix et quantité.
- Ajout d’une plante avec un identifiant unique généré par `crypto.randomUUID()`.
- Modification à partir d’un formulaire prérempli, sans changer l’identifiant.
- Suppression avec confirmation indiquant la plante concernée.
- Badge **Stock critique** sur les cartes lorsque la quantité est **≤ 5**, y compris zéro.
- Sauvegarde de l’inventaire dans `localStorage`.

### Recherche, filtre et tri

- Recherche dynamique sur les noms communs et scientifiques, sans distinction de casse.
- Filtre par catégorie avec une option « Toutes les catégories ».
- Tri par nom A–Z / Z–A, prix croissant / décroissant et quantité croissante / décroissante.
- Combinaison des contrôles sans modifier le tableau source.
- Compteur de résultats et message lorsqu’aucune plante ne correspond.

### Validation du formulaire

La validation utilise des Regex et des contrôles de valeurs, pendant la saisie et lors de l’enregistrement. Les erreurs sont affichées sous les champs concernés.

| Champ | Règle |
|---|---|
| Nom | Au moins deux lettres ; accents et espaces acceptés |
| Quantité | Entier positif ou nul |
| Prix unitaire | Nombre strictement supérieur à zéro |
| URL de l’image | Facultative ; HTTP ou HTTPS si renseignée |
| Catégorie et exposition | Valeur appartenant aux options autorisées |
| Nom scientifique | Facultatif |

### Météo par ville

- Géocodage d’une ville, puis récupération des prévisions avec **Open-Meteo**, sans clé API.
- Affichage de la température, du vent en km/h et des précipitations journalières en mm.
- Conseil d’entretien adapté à la pluie, à la chaleur, au vent ou au froid.
- Indication du chargement et gestion des erreurs réseau ou des villes introuvables.
- Sauvegarde de la dernière ville consultée avec succès.

### Interface responsive

- Mise en page adaptée aux petits et grands écrans avec Tailwind CSS.
- Navigation entre le tableau de bord, l’inventaire et la météo.
- Soulignement du lien correspondant à la section visible.
- Effets de survol sur les boutons.
- Labels associés aux champs, textes alternatifs des images et messages utilisant `aria-live`, `aria-describedby`, `role="status"` et `role="alert"`.

## 🛠️ Technologies utilisées

| Technologie | Utilisation |
|---|---|
| HTML5 | Structure sémantique, formulaire et modèle des cartes |
| Tailwind CSS v4 | Styles, responsive et états des boutons, via CDN |
| JavaScript Vanilla ES6+ | DOM, événements, CRUD, calculs et modules `import/export` |
| JSON | Catalogue initial des plantes |
| Fetch API | Chargement du JSON et requêtes météo |
| localStorage | Persistance locale de l’inventaire et de la ville |
| Open-Meteo | Géocodage et données météo |
| Git / GitHub | Versionnement du code |
| Jira | Planification et suivi des tâches |

Le projet ne nécessite aucun framework JavaScript, serveur Back-End ou installation npm.

## 🗂️ Structure du projet

L’application utilise une page HTML et des modules JavaScript séparant le chargement des données, les traitements et le rendu DOM.

| Chemin | Responsabilité |
|---|---|
| `index.html` | Tableau de bord, inventaire, formulaire, modèle des cartes et météo |
| `Data/plants.json` | Données initiales des plantes |
| `Data/images/` | Logo et ressources visuelles locales |
| `Js/app.js` | Point d’entrée et initialisation de l’application |
| `Js/inventory.js` | Chargement JSON et fonctions de stockage local |
| `Js/ui.js` | Rendu des cartes, affichage du formulaire et navigation active |
| `Js/validation.js` | Regex et règles de validation |
| `Js/crud.js` | Ajout, modification et suppression des plantes |
| `Js/dashboard.js` | Calcul et affichage des KPIs |
| `Js/filters.js` | Recherche, filtrage et tris |
| `Js/weather.js` | Requêtes Open-Meteo, météo et conseils |
| `README.md` | Présentation et instructions de lancement |

## 🚀 Lancer avec Live Server

1. Télécharger ou cloner le projet, puis ouvrir le dossier **FloraDesk** dans **Visual Studio Code**.
2. Installer l’extension **Live Server** depuis l’onglet Extensions de VS Code.
3. Faire un clic droit sur `index.html` et sélectionner **Open with Live Server**.
4. L’application s’ouvre dans le navigateur, généralement à l’adresse `http://127.0.0.1:5500`.

Une connexion Internet est nécessaire pour Tailwind CSS, les photos externes et la météo.

## 💾 Données et persistance

Le fichier `Data/plants.json` contient un objet avec un tableau `plants`. Les principaux champs sont : `id`, `name`, `scientificName`, `category`, `exposition`, `quantity`, `price` et `image`.

| Clé localStorage | Contenu |
|---|---|
| `floraDeskPlants` | Inventaire sauvegardé après les opérations CRUD |
| `floraDeskCity` | Dernière ville dont la météo a été chargée avec succès |

Une sauvegarde existante est utilisée en priorité ; sinon, l’application charge le JSON initial. Les modifications restent dans le navigateur : elles ne réécrivent pas `plants.json` et ne sont pas synchronisées entre appareils.

Les photos utilisent les URL présentes dans le champ `image`. Une photo absente ou en erreur est masquée. Les précipitations affichées sont des quantités en **mm**, et non une probabilité de pluie.

## 📋 User stories

| ID | Besoin utilisateur |
|---|---|
| US-01 | Accéder à une interface responsive |
| US-02 | Consulter les plantes et enregistrer un arrivage |
| US-03 | Modifier une fiche existante |
| US-04 | Confirmer une suppression |
| US-05 | Suivre les indicateurs et repérer les stocks critiques |
| US-06 | Consulter la météo d’une ville |
| US-07 | Rechercher, filtrer et trier les plantes |
| US-08 | Comprendre les chargements, les listes vides et les erreurs |

Les tâches et leurs critères d’acceptation sont détaillés dans le [tableau Jira du projet](https://aboulaytemolay0.atlassian.net/jira/software/projects/FLORA/boards/35).

## 🔄 Organisation du travail

Le suivi est organisé dans **Jira**, et le code est versionné avec **Git et GitHub**. Les conventions de commit utilisées sont `feat:`, `fix:`, `style:`, `refactor:` et `docs:`.

## 👤 Auteur

**Yassine Aboulayt**.
