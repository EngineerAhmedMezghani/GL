from flask import Blueprint, jsonify, request
from app.extensions import db
from app.models.piece import Piece
# from app.middlewares.auth_middleware import token_required

bp = Blueprint('pieces', __name__, url_prefix='/api/pieces')

# 1. RÉCUPÉRER toutes les pièces
@bp.route('', methods=['GET'])
def get_all_pieces():
    pieces = Piece.query.all()
    return jsonify([p.to_dict() for p in pieces]), 200

# 2. CRÉER une pièce
@bp.route('', methods=['POST'])
def create_piece():
    data = request.get_json()
    try:
        new_piece = Piece(
            name=data.get('name'),
            description=data.get('description'),
            quantity=data.get('quantity', 0),
            min_quantity=data.get('min_quantity', 5),
            max_quantity=data.get('max_quantity', 100),
            category=data.get('category')
        )
        db.session.add(new_piece)
        db.session.commit()
        return jsonify(new_piece.to_dict()), 201
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": f"Erreur de mapping : {str(e)}"}), 400

# 3. SUPPRIMER une pièce (Changé en <string:id> pour l'UUID)
@bp.route('/<string:id>', methods=['DELETE'])
#@token_required
def delete_piece(id):
    piece = Piece.query.get_or_404(id)
    try:
        db.session.delete(piece)
        db.session.commit()
        return jsonify({"message": "Pièce supprimée avec succès"}), 200
    except Exception as e:
        db.session.rollback()
        return jsonify({"error": "Erreur lors de la suppression"}), 500

# 4. Route de test (Mise à jour avec les nouveaux noms de colonnes)
@bp.route('/seed', methods=['GET'])
def seed():
    # On vérifie par le nom pour le test
    existing = Piece.query.filter_by(name="Capteur Ultrason").first()
    if existing:
        return {"message": "La donnée de test existe déjà !"}, 200

    p = Piece(
        name="Capteur Ultrason", 
        description="HC-SR04", 
        quantity=0, 
        min_quantity=5,
        category="Capteurs"
    )
    db.session.add(p)
    db.session.commit()
    return {"message": "Donnée de test créée !"}, 201