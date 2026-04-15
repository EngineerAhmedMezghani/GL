# Frontend - React + Vite

Ce répertoire contient l'interface utilisateur de l'application de Gestion de Pièces.

## 📋 Prérequis
- Node.js (version LTS recommandée)
- `npm` ou `yarn`

## 🛠️ Installation et Démarrage

1. **Installer les dépendances** :
   ```bash
   npm install
   # ou
   yarn install
   ```

2. **Environnement** :
   Remplir le fichier `.env` avec l'URL de base pour contacter l'API (généralement le backend Flask local).
   ```env
   VITE_API_URL=http://localhost:5000/api
   ```

3. **Démarrer l'application** (Mode développement) :
   ```bash
   npm run dev
   # ou
   yarn dev
   ```

## 🏗️ Production
Pour construire les fichiers statiques de l'application pour la production :
```bash
npm run build
```
