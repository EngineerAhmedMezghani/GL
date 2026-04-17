from flask import Flask
from app.extensions import db, migrate # N'oubliez pas d'importer migrate
from app.models.piece import Piece
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    
    # Configuration de la base de données
    import os
    basedir = os.path.abspath(os.path.dirname(__file__))
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///' + os.path.join(basedir, 'stockflow.db')
    
    # --- LES DEUX LIGNES CRUCIALES ---
    db.init_app(app)
    migrate.init_app(app, db) # Lie Migrate à l'application et à la BDD

    from app.routes.pieces import bp as pieces_bp
    app.register_blueprint(pieces_bp)


    # 2. Autorise ton application React
    CORS(app, resources={r"/api/*": {"origins": "http://localhost:5173"}})
    
 

    return app