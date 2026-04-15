from datetime import datetime
from src.backend.models.piece import Piece

class PieceService:
    """Piece management service"""
    
    def __init__(self):
        self.pieces_db = {}
    
    def add_piece(self, name, description, quantity, min_quantity, max_quantity, category):
        """Add a new piece"""
        piece = Piece(name, description, quantity, min_quantity, max_quantity, category)
        self.pieces_db[piece.id] = piece
        return piece
    
    def get_all_pieces(self):
        """Get all pieces"""
        return [piece.to_dict() for piece in self.pieces_db.values()]
    
    def get_piece(self, piece_id):
        """Get a piece by ID"""
        if piece_id not in self.pieces_db:
            raise ValueError('Piece not found')
        return self.pieces_db[piece_id]
    
    def update_piece(self, piece_id, **kwargs):
        """Update a piece"""
        if piece_id not in self.pieces_db:
            raise ValueError('Piece not found')
        
        piece = self.pieces_db[piece_id]
        
        if 'name' in kwargs:
            piece.name = kwargs['name']
        if 'description' in kwargs:
            piece.description = kwargs['description']
        if 'quantity' in kwargs:
            piece.quantity = kwargs['quantity']
        if 'min_quantity' in kwargs:
            piece.min_quantity = kwargs['min_quantity']
        if 'max_quantity' in kwargs:
            piece.max_quantity = kwargs['max_quantity']
        if 'category' in kwargs:
            piece.category = kwargs['category']
        
        piece.updated_at = datetime.now()
        return piece
    
    def delete_piece(self, piece_id):
        """Delete a piece"""
        if piece_id not in self.pieces_db:
            raise ValueError('Piece not found')
        
        return self.pieces_db.pop(piece_id)
    
    def search_pieces(self, query=None, category=None):
        """Search pieces by name or category"""
        results = []
        
        for piece in self.pieces_db.values():
            match = False
            
            if query:
                query_lower = query.lower()
                if query_lower in piece.name.lower() or query_lower in piece.description.lower():
                    match = True
            
            if category:
                if category.lower() == piece.category.lower():
                    match = True
            
            if match:
                results.append(piece.to_dict())
        
        return results
    
    def get_alerts(self):
        """Get pieces with stock alerts"""
        alerts = []
        
        for piece in self.pieces_db.values():
            status = piece.get_status()
            if status != 'OK':
                alerts.append({
                    'piece': piece.to_dict(),
                    'alert_type': status
                })
        
        return alerts
