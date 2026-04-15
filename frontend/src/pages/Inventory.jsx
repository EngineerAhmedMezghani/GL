import React from 'react';
import PieceList from '../components/PieceList';

const Inventory = () => {
  return (
    <div className="inventory-page">
      <h1>Gestion de l'inventaire</h1>
      <div className="inventory-header">
        <p>Consulter et gérer toutes vos pièces en stock</p>
      </div>
      
      <PieceList />

      <style>{`
        .inventory-page {
          padding: 20px;
        }

        .inventory-page h1 {
          color: #333;
          margin-bottom: 10px;
        }

        .inventory-header {
          background-color: #f5f5f5;
          padding: 15px;
          border-radius: 4px;
          margin-bottom: 20px;
        }

        .inventory-header p {
          margin: 0;
          color: #666;
        }
      `}</style>
    </div>
  );
};

export default Inventory;
