# NovaTech — Site vitrine d'entreprise

Projet de démonstration n°1 : site vitrine responsive pour une agence digitale fictive.

## Technologies
- HTML5
- CSS3 (Flexbox, Grid, responsive design)
- JavaScript (menu mobile, formulaire de contact, année dynamique)

## Fonctionnalités
- Navigation responsive avec menu mobile
- Sections Accueil, Services, À propos, Méthode, Témoignage et Contact
- Formulaire avec validation HTML et préparation d'un e-mail via `mailto:`
- Mise en page adaptée aux mobiles, tablettes et ordinateurs
- Accessibilité de base : lien d'évitement, libellés de formulaire, attributs ARIA et prise en compte de `prefers-reduced-motion`

## Lancer le projet
Aucune installation n'est nécessaire. Ouvrir `index.html` dans un navigateur.
Pour un environnement de développement local, utiliser l'extension Live Server de Visual Studio Code.

## Personnalisation avant publication
1. Remplacer le nom NovaTech et les textes fictifs par une identité de marque de ton choix.
2. Remplacer `contact@novatech.example` dans `index.html` et `js/script.js` par une adresse réelle.
3. Ajouter tes propres coordonnées et des témoignages authentiques. Le témoignage présent est explicitement fictif.
4. Le formulaire utilise `mailto:` : il ouvre le logiciel de messagerie du visiteur et ne stocke ni n'envoie les données sur un serveur.
5. Les polices Google Fonts nécessitent une connexion Internet ; des polices système seront utilisées en cas d'indisponibilité.

## Structure
```text
projet1-site-vitrine-entreprise/
├── index.html
├── css/
│   └── style.css
├── js/
│   └── script.js
├── assets/
└── README.md
```

## Publication GitHub
1. Créer un dépôt public nommé `novatech-business-website`.
2. Importer tous les fichiers et dossiers de ce projet.
3. Vérifier que `index.html` est à la racine du dépôt.
4. Dans Settings → Pages, sélectionner `Deploy from a branch`, choisir `main` et `/ (root)`, puis enregistrer.
5. Après déploiement, le site sera disponible via l'URL GitHub Pages affichée dans Settings → Pages.

> NovaTech est une marque fictive créée à des fins de portfolio. Les statistiques, le témoignage et les coordonnées sont des éléments de démonstration.
