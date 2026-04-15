from werkzeug.security import generate_password_hash, check_password_hash
from flask_jwt_extended import create_access_token
import re

class AuthService:
    """Authentication service"""
    
    def __init__(self):
        self.users_db = {}
    
    @staticmethod
    def is_valid_email(email):
        """Validate email format"""
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None
    
    @staticmethod
    def is_valid_password(password):
        """Validate password requirements"""
        return len(password) >= 6
    
    def register_user(self, email, username, password):
        """Register a new user"""
        if not self.is_valid_email(email):
            raise ValueError('Invalid email format')
        
        if not self.is_valid_password(password):
            raise ValueError('Password must be at least 6 characters')
        
        if email in self.users_db:
            raise ValueError('Email already registered')
        
        self.users_db[email] = {
            'username': username,
            'password': generate_password_hash(password)
        }
        
        return {'email': email, 'username': username}
    
    def login_user(self, email, password):
        """Authenticate user and return JWT token"""
        if email not in self.users_db:
            raise ValueError('Invalid credentials')
        
        user = self.users_db[email]
        if not check_password_hash(user['password'], password):
            raise ValueError('Invalid credentials')
        
        access_token = create_access_token(identity=email)
        return {
            'access_token': access_token,
            'username': user['username']
        }
    
    def get_user(self, email):
        """Get user by email"""
        if email not in self.users_db:
            raise ValueError('User not found')
        
        user = self.users_db[email]
        return {
            'email': email,
            'username': user['username']
        }
