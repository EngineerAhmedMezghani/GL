import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import axios from 'axios';

const PieceForm = () => {
  const { pieceId } = useParams();
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    quantity: '',
    min_quantity: '',
    max_quantity: '',
    category: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  useEffect(() => {
    if (pieceId) {
      fetchPiece();
    }
  }, [pieceId]);

  const fetchPiece = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await axios.get(`http://localhost:5000/api/pieces/${pieceId}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setFormData(response.data);
    } catch (err) {
      setError('Failed to fetch piece');
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const token = localStorage.getItem('access_token');
      const config = { headers: { Authorization: `Bearer ${token}` } };

      if (pieceId) {
        await axios.put(`http://localhost:5000/api/pieces/${pieceId}`, formData, config);
        setSuccess('Pièce mise à jour avec succès');
      } else {
        await axios.post('http://localhost:5000/api/pieces/', formData, config);
        setSuccess('Pièce ajoutée avec succès');
        setFormData({
          name: '',
          description: '',
          quantity: '',
          min_quantity: '',
          max_quantity: '',
          category: ''
        });
      }
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de la sauvegarde');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="piece-form">
      <h2>{pieceId ? 'Modifier une pièce' : 'Ajouter une pièce'}</h2>

      {error && <div className="error-message">{error}</div>}
      {success && <div className="success-message">{success}</div>}

      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label htmlFor="name">Nom de la pièce *</label>
          <input
            id="name"
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
        </div>

        <div className="form-group">
          <label htmlFor="description">Description</label>
          <textarea
            id="description"
            name="description"
            value={formData.description}
            onChange={handleChange}
            rows="4"
          />
        </div>

        <div className="form-row">
          <div className="form-group">
            <label htmlFor="quantity">Quantité *</label>
            <input
              id="quantity"
              type="number"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="min_quantity">Quantité minimale *</label>
            <input
              id="min_quantity"
              type="number"
              name="min_quantity"
              value={formData.min_quantity}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="max_quantity">Quantité maximale *</label>
            <input
              id="max_quantity"
              type="number"
              name="max_quantity"
              value={formData.max_quantity}
              onChange={handleChange}
              required
            />
          </div>
        </div>

        <div className="form-group">
          <label htmlFor="category">Catégorie *</label>
          <select
            id="category"
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">Sélectionner une catégorie</option>
            <option value="Moteur">Moteur</option>
            <option value="Électronique">Électronique</option>
            <option value="Hydraulique">Hydraulique</option>
            <option value="Mécanique">Mécanique</option>
            <option value="Autre">Autre</option>
          </select>
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Sauvegarde...' : 'Sauvegarder'}
        </button>
      </form>

      <style>{`
        .piece-form {
          padding: 20px;
          max-width: 600px;
          margin: 0 auto;
        }

        h2 {
          color: #333;
          margin-bottom: 20px;
        }

        .error-message {
          background-color: #f8d7da;
          color: #721c24;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 20px;
        }

        .success-message {
          background-color: #d4edda;
          color: #155724;
          padding: 10px;
          border-radius: 4px;
          margin-bottom: 20px;
        }

        .form-group {
          margin-bottom: 20px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          gap: 20px;
        }

        label {
          display: block;
          margin-bottom: 5px;
          color: #333;
          font-weight: 500;
        }

        input, textarea, select {
          width: 100%;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
          box-sizing: border-box;
        }

        input:focus, textarea:focus, select:focus {
          outline: none;
          border-color: #667eea;
          box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
        }

        button {
          width: 100%;
          padding: 10px;
          background: #667eea;
          color: white;
          border: none;
          border-radius: 4px;
          font-size: 16px;
          font-weight: 600;
          cursor: pointer;
          transition: background 0.3s;
        }

        button:hover:not(:disabled) {
          background: #5568d3;
        }

        button:disabled {
          background: #999;
          cursor: not-allowed;
        }
      `}</style>
    </div>
  );
};

export default PieceForm;
