import React, { useState } from 'react';
import axios from 'axios';

const SearchBar = ({ onResults }) => {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      const token = localStorage.getItem('access_token');
      const params = new URLSearchParams();
      
      if (query) params.append('q', query);
      if (category) params.append('category', category);

      const response = await axios.get(
        `http://localhost:5000/api/pieces/search?${params}`,
        { headers: { Authorization: `Bearer ${token}` } }
      );

      onResults(response.data.results);
    } catch (err) {
      setError('Erreur lors de la recherche');
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setQuery('');
    setCategory('');
    onResults([]);
  };

  return (
    <div className="search-bar">
      <form onSubmit={handleSearch}>
        <div className="search-container">
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Rechercher une pièce..."
            className="search-input"
          />

          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="category-select"
          >
            <option value="">Toutes les catégories</option>
            <option value="Moteur">Moteur</option>
            <option value="Électronique">Électronique</option>
            <option value="Hydraulique">Hydraulique</option>
            <option value="Mécanique">Mécanique</option>
            <option value="Autre">Autre</option>
          </select>

          <button type="submit" disabled={loading}>
            {loading ? 'Recherche...' : 'Rechercher'}
          </button>

          <button type="button" onClick={handleReset}>
            Réinitialiser
          </button>
        </div>

        {error && <div className="error-message">{error}</div>}
      </form>

      <style>{`
        .search-bar {
          padding: 20px;
          background-color: #f5f5f5;
          margin-bottom: 20px;
          border-radius: 4px;
        }

        .search-container {
          display: flex;
          gap: 10px;
          flex-wrap: wrap;
        }

        .search-input {
          flex: 1;
          min-width: 200px;
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
        }

        .category-select {
          padding: 10px;
          border: 1px solid #ddd;
          border-radius: 4px;
          font-size: 14px;
        }

        button {
          padding: 10px 20px;
          background-color: #667eea;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          font-size: 14px;
          font-weight: 600;
          transition: background-color 0.3s;
        }

        button:hover:not(:disabled) {
          background-color: #5568d3;
        }

        button:disabled {
          background-color: #999;
          cursor: not-allowed;
        }

        button:last-child {
          background-color: #999;
        }

        button:last-child:hover:not(:disabled) {
          background-color: #777;
        }

        .error-message {
          color: #f44336;
          margin-top: 10px;
          font-size: 14px;
        }
      `}</style>
    </div>
  );
};

export default SearchBar;
