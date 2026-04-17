from flask import request, jsonify
from functools import wraps

def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = request.headers.get('Authorization')
        if not token:
            return jsonify({'message': 'Token manquant !'}), 401
        # Logique de vérification du token ici
        current_user = {"id": 1} # Simulé pour le test
        return f(current_user, *args, **kwargs)
    return decorated