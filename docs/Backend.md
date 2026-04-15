# Backend - Flask (Python)

Ce répertoire contient l'API REST du projet Gestion de Pièces.

## 📋 Prérequis
- Python 3.8 ou supérieur
- Pip

## 🛠️ Installation et Démarrage

1. **Créer un environnement virtuel** :
   ```bash
   python -m venv venv
   # Activation (Windows) :
   # venv\Scripts\activate
   # Activation (Mac/Linux) :
   # source venv/bin/activate
   ```

2. **Installer les dépendances** :
   ```bash
   pip install -r requirements.txt
   ```

3. **Environnement** :
   Configurez les variables requises dans le fichier `.env` (ex: connexion à base de données, clés secrètes).

4. **Démarrer l'application** :
   ```bash
   python run.py
   ```

## 🧪 Tests
Les tests unitaires sont placés dans le répertoire `tests/`.
Pour les lancer, utilisez `pytest` :
```bash
pytest
```
