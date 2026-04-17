import { useState } from 'react';
import { deletePiece as apiDeletePiece } from '../api/pieces.api';

export const usePieces = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const removePiece = async (id, callback) => {
    setLoading(true);
    try {
      await apiDeletePiece(id);
      if (callback) callback(id); // Pour mettre à jour la liste localement
    } catch (err) {
      setError("Échec de la suppression");
    } finally {
      setLoading(false);
    }
  };

  return { removePiece, loading, error };
};