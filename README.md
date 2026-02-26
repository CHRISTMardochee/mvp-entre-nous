# Entre Nous

**Un réseau social anonyme et bienveillant.**

Entre Nous est conçu pour offrir un espace sûr où chacun peut partager ses pensées, ses doutes et ses joies, sans la pression sociale liée à l'identité ou à l'apparence.

## ✨ Fonctionnalités

- **Anonymat Complet** : Les utilisateurs s'inscrivent sans fournir d'adresse e-mail ou d'informations personnelles. Un pseudonyme et un avatar aléatoires sont générés à l'inscription.
- **Fil Bienveillant** : Un fil d'actualité où les utilisateurs peuvent voir et interagir avec les publications des autres. Le contenu est trié par récence ou par "bienveillance".
- **Interaction Positive** : Répondez aux publications pour apporter votre soutien, ou utilisez les réactions de "Soutien" et de "Solidarité" pour montrer que vous comprenez.
- **Score de Bienveillance** : Un système valorisant les comportements positifs sur la plateforme.
- **Modération Multicouche** : Système de signalement couplé à une analyse de confiance (simulée pour le moment) et un tableau de bord de modération.
- **Design Sombre & Apaisant** : Interface utilisateur relaxante utilisant un mode sombre avec des effets de "glassmorphism".
- **Respect de la Vie Privée** : Fonctionnalités d'export de données (RGPD) et suppression simplifiée du compte.

## 🚀 Technologies Utilisées

Ce projet est un MVP (Minimum Viable Product) construit avec les standards du web sans dépendances externes complexes :

- **HTML5** & **CSS3** (Variables CSS, Flexbox, Grid, Glassmorphism)
- **JavaScript Vanilla (ES Modules)**
- Aucune librairie externe type React, Vue ou Angular. L'objectif est d'avoir une application légère et rapide, facilement déployable.
- Le stockage local (`localStorage`) est utilisé pour simuler une base de données et conserver l'état de l'application.

## 🛠️ Installation et Lancement

Pour lancer le projet en local, un simple serveur web statique suffit.

### Avec Python (recommandé)
\`\`\`bash
# Naviguez dans le dossier du projet
cd prismic-trifid

# Lancez le serveur
python -m http.server 8080
# ou 'py -m http.server 8080' sous Windows
\`\`\`

### Avec Node.js
\`\`\`bash
# Utilisez npx pour lancer un serveur statique
npx serve -l 8080 .
# ou 
npx http-server -p 8080
\`\`\`

Ouvrez ensuite votre navigateur à l'adresse `http://localhost:8080`.

## 🌐 Déploiement sur GitHub Pages

Ce projet est configuré pour être déployé automatiquement sur **GitHub Pages** à l'aide de GitHub Actions.

1. Créez un dépôt sur GitHub et poussez-y ce code source.
2. Allez dans les paramètres de votre dépôt GitHub (**Settings** > **Pages**).
3. Dans la section **Source**, sélectionnez **GitHub Actions**.
4. L'action configurée dans le fichier `.github/workflows/deploy.yml` publiera automatiquement le site à chaque `push` sur la branche principale (`main` ou `master`).

## 📁 Structure du Projet

\`\`\`text
.
├── index.html               # Point d'entrée de l'application
├── styles.css               # Design system et composants UI
└── js/
    ├── app.js               # Logique d'initialisation et orchestrateur
    ├── icons.js             # Bibliothèque d'icônes SVG (faible poids)
    ├── router.js            # Moteur de routage Single Page Application (SPA)
    ├── state.js             # Gestion de l'état (données mockées et localStorage)
    └── pages/               # Vues de l'application
        ├── createPost.js
        ├── feed.js
        ├── landing.js
        ├── moderation.js
        ├── postDetail.js
        ├── profile.js
        └── settings.js
\`\`\`

## 🔒 Informations de Connexion (Test)

L'application contient des données de démonstration. Vous pouvez vous connecter avec le compte suivant :

- **Pseudo :** `DouxRenard42`
- **Mot de passe :** `demo`
