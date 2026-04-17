import React from 'react';
import { usePieces } from '../hooks/usePieces';

const Pieces = ({ pieces, setPieces }) => {
  const { removePiece, loading } = usePieces();

  const handleDelete = (id) => {
    if (window.confirm("Voulez-vous vraiment supprimer cette pièce ?")) {
      removePiece(id, (deletedId) => {
        // Mise à jour de l'état local pour faire disparaître la ligne instantanément
        setPieces(pieces.filter(p => p.id !== deletedId));
      });
    }
  };

  if (pieces.length === 0) {
    return (
      <div className="no-data">
        <p>Aucune pièce trouvée dans la base de données.</p>
      </div>
    );
  }

  return (
    <div className="pieces-container">
      {loading && <p style={{ color: 'orange', fontWeight: 'bold' }}>Action en cours...</p>}
      
      <table className="pieces-table">
        <thead>
          <tr>
            <th>Nom</th>
            <th>Catégorie</th>
            <th>Quantité</th>
            <th>Statut</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {pieces.map((piece) => (
            <tr key={piece.id}>
              <td>{piece.name}</td>
              <td>{piece.category || 'N/A'}</td>
              <td>{piece.quantity}</td>
              <td>
                <span className={`badge ${piece.status === 'LOW' ? 'badge-danger' : 'badge-success'}`}>
                  {piece.status}
                </span>
              </td>
              <td>
                <button 
                  onClick={() => handleDelete(piece.id)} 
                  className="btn-delete"
                  disabled={loading}
                >
                  Supprimer
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Pieces;