import React, { useState, useEffect } from 'react';
import axios from 'axios';

const PieceList = () => {
  const [pieces, setPieces] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    fetchPieces();
  }, []);

  const fetchPieces = async () => {
    try {
      const token = localStorage.getItem('access_token');
      const response = await axios.get('http://localhost:5000/api/pieces/', {
        headers: { Authorization: `Bearer ${token}` }
      });
      setPieces(response.data.pieces);
      setLoading(false);
    } catch (err) {
      setError('Failed to fetch pieces');
      setLoading(false);
    }
  };

  const deletePiece = async (pieceId) => {
    if (window.confirm('Êtes-vous sûr de vouloir supprimer cette pièce?')) {
      try {
        const token = localStorage.getItem('access_token');
        await axios.delete(`http://localhost:5000/api/pieces/${pieceId}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        fetchPieces();
      } catch (err) {
        setError('Failed to delete piece');
      }
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'LOW':
        return '#ff9800';
      case 'OVERSTOCKED':
        return '#f44336';
      case 'OK':
        return '#4caf50';
      default:
        return '#999';
    }
  };

  if (loading) return <div>Chargement...</div>;
  if (error) return <div style={{ color: 'red' }}>{error}</div>;

  return (
    <div className="piece-list">
      <h2>Liste des pièces</h2>
      
      {pieces.length === 0 ? (
        <p>Aucune pièce trouvée</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Nom</th>
              <th>Description</th>
              <th>Quantité</th>
              <th>Min</th>
              <th>Max</th>
              <th>Catégorie</th>
              <th>État</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {pieces.map((piece) => (
              <tr key={piece.id}>
                <td>{piece.name}</td>
                <td>{piece.description}</td>
                <td>{piece.quantity}</td>
                <td>{piece.min_quantity}</td>
                <td>{piece.max_quantity}</td>
                <td>{piece.category}</td>
                <td>
                  <span
                    style={{
                      backgroundColor: getStatusColor(piece.status),
                      color: 'white',
                      padding: '5px 10px',
                      borderRadius: '4px'
                    }}
                  >
                    {piece.status}
                  </span>
                </td>
                <td>
                  <button onClick={() => window.location.href = `/edit/${piece.id}`}>
                    Modifier
                  </button>
                  <button onClick={() => deletePiece(piece.id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <style>{`
        .piece-list {
          padding: 20px;
        }

        h2 {
          color: #333;
          margin-bottom: 20px;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 20px;
        }

        thead {
          background-color: #f5f5f5;
        }

        th, td {
          padding: 12px;
          text-align: left;
          border-bottom: 1px solid #ddd;
        }

        th {
          font-weight: 600;
          color: #333;
        }

        tbody tr:hover {
          background-color: #f9f9f9;
        }

        button {
          padding: 6px 12px;
          margin-right: 8px;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
        }

        button:first-child {
          background-color: #2196F3;
          color: white;
        }

        button:last-child {
          background-color: #f44336;
          color: white;
        }

        button:hover {
          opacity: 0.8;
        }
      `}</style>
    </div>
  );
};

export default PieceList;
