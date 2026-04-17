import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Pieces from './pages/Pieces';

function App() {
  const [pieces, setPieces] = useState([]);
  const [loadingInitial, setLoadingInitial] = useState(true);

  // Charger les données au démarrage
  useEffect(() => {
    const fetchPieces = async () => {
      try {
        const response = await axios.get('http://127.0.0.1:5000/api/pieces');
        setPieces(response.data);
      } catch (err) {
        console.error("Erreur de connexion au backend");
      } finally {
        setLoadingInitial(false);
      }
    };
    fetchPieces();
  }, []);

  return (
    <div className="container">
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h1>📦 StockFlow</h1>
        <span>{pieces.length} pièces en stock</span>
      </header>

      {loadingInitial ? (
        <p className="loading-spinner">Chargement de l'inventaire...</p>
      ) : (
        <Pieces pieces={pieces} setPieces={setPieces} />
      )}
    </div>
  );
}

export default App;