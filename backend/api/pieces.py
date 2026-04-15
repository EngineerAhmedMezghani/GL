from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from datetime import datetime
import uuid

pieces_bp = Blueprint('pieces', __name__)

# Simulated pieces database (replace with real database)
pieces_db = {}

class Piece:
    def __init__(self, name, description, quantity, min_quantity, max_quantity, category):
        self.id = str(uuid.uuid4())
        self.name = name
        self.description = description
        self.quantity = quantity
        self.min_quantity = min_quantity
        self.max_quantity = max_quantity
        self.category = category
        self.created_at = datetime.now().isoformat()
        self.updated_at = datetime.now().isoformat()
    
    def to_dict(self):
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'quantity': self.quantity,
            'min_quantity': self.min_quantity,
            'max_quantity': self.max_quantity,
            'category': self.category,
            'status': self.get_status(),
            'created_at': self.created_at,
            'updated_at': self.updated_at
        }
    
    def get_status(self):
        """Determine stock status"""
        if self.quantity < self.min_quantity:
            return 'LOW'
        elif self.quantity > self.max_quantity:
            return 'OVERSTOCKED'
        return 'OK'

@pieces_bp.route('/', methods=['GET'])
@jwt_required()
def get_all_pieces():
    """Get all pieces"""
    current_user = get_jwt_identity()
    pieces = [piece.to_dict() for piece in pieces_db.values()]
    return jsonify({
        'user': current_user,
        'count': len(pieces),
        'pieces': pieces
    }), 200

@pieces_bp.route('/<piece_id>', methods=['GET'])
@jwt_required()
def get_piece(piece_id):
    """Get a specific piece by ID"""
    if piece_id not in pieces_db:
        return jsonify({'error': 'Piece not found'}), 404
    
    return jsonify(pieces_db[piece_id].to_dict()), 200

@pieces_bp.route('/', methods=['POST'])
@jwt_required()
def add_piece():
    """Add a new piece"""
    data = request.get_json()
    
    required_fields = ['name', 'quantity', 'min_quantity', 'max_quantity', 'category']
    if not data or not all(field in data for field in required_fields):
        return jsonify({'error': 'Missing required fields'}), 400
    
    try:
        piece = Piece(
            name=data.get('name'),
            description=data.get('description', ''),
            quantity=int(data.get('quantity')),
            min_quantity=int(data.get('min_quantity')),
            max_quantity=int(data.get('max_quantity')),
            category=data.get('category')
        )
        
        pieces_db[piece.id] = piece
        return jsonify({
            'message': 'Piece added successfully',
            'piece': piece.to_dict()
        }), 201
    except ValueError:
        return jsonify({'error': 'Invalid quantity values'}), 400

@pieces_bp.route('/<piece_id>', methods=['PUT'])
@jwt_required()
def update_piece(piece_id):
    """Update an existing piece"""
    if piece_id not in pieces_db:
        return jsonify({'error': 'Piece not found'}), 404
    
    data = request.get_json()
    piece = pieces_db[piece_id]
    
    piece.name = data.get('name', piece.name)
    piece.description = data.get('description', piece.description)
    piece.quantity = int(data.get('quantity', piece.quantity))
    piece.min_quantity = int(data.get('min_quantity', piece.min_quantity))
    piece.max_quantity = int(data.get('max_quantity', piece.max_quantity))
    piece.category = data.get('category', piece.category)
    piece.updated_at = datetime.now().isoformat()
    
    return jsonify({
        'message': 'Piece updated successfully',
        'piece': piece.to_dict()
    }), 200

@pieces_bp.route('/<piece_id>', methods=['DELETE'])
@jwt_required()
def delete_piece(piece_id):
    """Delete a piece"""
    if piece_id not in pieces_db:
        return jsonify({'error': 'Piece not found'}), 404
    
    deleted_piece = pieces_db.pop(piece_id)
    return jsonify({
        'message': 'Piece deleted successfully',
        'piece': deleted_piece.to_dict()
    }), 200

@pieces_bp.route('/search', methods=['GET'])
@jwt_required()
def search_pieces():
    """Search pieces by name or category"""
    query = request.args.get('q', '').lower()
    category = request.args.get('category', '').lower()
    
    results = []
    for piece in pieces_db.values():
        if (query and (query in piece.name.lower() or query in piece.description.lower())) or \
           (category and category == piece.category.lower()):
            results.append(piece.to_dict())
    
    return jsonify({
        'query': query,
        'category': category,
        'count': len(results),
        'results': results
    }), 200

@pieces_bp.route('/alerts', methods=['GET'])
@jwt_required()
def get_alerts():
    """Get pieces with stock alerts (low or overstocked)"""
    alerts = []
    for piece in pieces_db.values():
        status = piece.get_status()
        if status != 'OK':
            alerts.append({
                'piece': piece.to_dict(),
                'alert_type': status
            })
    
    return jsonify({
        'count': len(alerts),
        'alerts': alerts
    }), 200
