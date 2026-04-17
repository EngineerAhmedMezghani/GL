from app.extensions import db
from datetime import datetime
import uuid

class Piece(db.Model):
    __tablename__ = 'pieces'
    
    # Identifiant unique (UUID)
    id = db.Column(db.String(36), primary_key=True, default=lambda: str(uuid.uuid4()))
    
    # Caractéristiques techniques
    name = db.Column(db.String(100), nullable=False)
    description = db.Column(db.String(200))
    category = db.Column(db.String(50), default="Général")
    
    # Gestion des stocks
    quantity = db.Column(db.Integer, default=0)
    min_quantity = db.Column(db.Integer, default=5)
    max_quantity = db.Column(db.Integer, default=100)
    
    # Dates de suivi
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)

    def to_dict(self):
        """Convertit l'objet en dictionnaire pour l'API JSON"""
        return {
            'id': self.id,
            'name': self.name,
            'description': self.description,
            'category': self.category,
            'quantity': self.quantity,
            'min_quantity': self.min_quantity,
            'max_quantity': self.max_quantity,
            'status': self.get_status(),
            'created_at': self.created_at.isoformat() if self.created_at else None
        }

    def get_status(self):
        """Logique d'alerte de stock"""
        if self.quantity < self.min_quantity:
            return 'LOW'
        elif self.quantity > self.max_quantity:
            return 'OVERSTOCKED'
        return 'OK'