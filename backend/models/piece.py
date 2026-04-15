from datetime import datetime
import uuid

class Piece:
    """Piece (Part) model"""
    def __init__(self, name, description, quantity, min_quantity, max_quantity, category):
        self.id = str(uuid.uuid4())
        self.name = name
        self.description = description
        self.quantity = quantity
        self.min_quantity = min_quantity
        self.max_quantity = max_quantity
        self.category = category
        self.created_at = datetime.now()
        self.updated_at = datetime.now()
    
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
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }
    
    def get_status(self):
        """Determine stock status"""
        if self.quantity < self.min_quantity:
            return 'LOW'
        elif self.quantity > self.max_quantity:
            return 'OVERSTOCKED'
        return 'OK'
