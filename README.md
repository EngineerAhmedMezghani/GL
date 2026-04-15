# Gestion de Pièces (Stock Management System)

Ce projet est un système de gestion de stock de pièces divisé en un backend Flask et un frontend React.

## 🚀 Architecture Globale

- **Backend** (`stock-backend/`) : API RESTful construite avec Flask (Python).
- **Frontend** (`stock-frontend/`) : Application Web construite avec React, Axios et Vite.

## 📂 Structure du Projet

L'arborescence du projet s'organise avec une stricte séparation des responsabilités (separation of concerns) :

### 🐍 Backend (Flask)
Gère l'accès aux données, la logique métier, l'authentification et les alertes de stock.
- `app/models/` : Modèles SQLAlchemy définissant la structure de la base de données (Pièces, Stocks, Mouvements, etc.).
- `app/routes/` : Contrôleurs recevant et répondant aux requêtes HTTP.
- `app/schemas/` : Schémas Marshmallow utilisés pour la sérialisation (JSON) et la validation des données entrantes.
- `app/services/` : Contient la logique métier, telle que la gestion des alertes et l'envoi d'emails.
- `app/middlewares/` : Gestion de la protection des routes (autorisations, rôles).

### ⚛️ Frontend (React)
L'interface utilisateur permet aux utilisateurs de naviguer dans les stocks, voir les alertes et effectuer des mouvements de pièces.
- `src/api/` : Abstraction des appels Axios vers le backend Flask.
- `src/components/` : Composants UI modulaires (Tableaux, Modals, Badges, etc.) divisés par domaine et layour global.
- `src/pages/` : Les différentes vues constituant l'application (Dashboard, Pieces, Alertes, etc.).
- `src/context/` et `src/hooks/` : Logique réutilisable à travers l'application et gestion des états globaux (Authentification, Alertes, Thème).

## 🛠️ Instructions de Démarrage

Consultez les fichiers `README.md` dans chaque sous-répertoire pour plus d'informations.
- [Documentation Backend](./stock-backend/README.md)
- [Documentation Frontend](./stock-frontend/README.md)
