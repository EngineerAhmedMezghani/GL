from datetime import datetime
import uuid

class User:
    """User model"""
    def __init__(self, email, username, password_hash):
        self.id = str(uuid.uuid4())
        self.email = email
        self.username = username
        self.password_hash = password_hash
        self.created_at = datetime.now()
        self.updated_at = datetime.now()
    
    def to_dict(self):
        return {
            'id': self.id,
            'email': self.email,
            'username': self.username,
            'created_at': self.created_at.isoformat(),
            'updated_at': self.updated_at.isoformat()
        }
