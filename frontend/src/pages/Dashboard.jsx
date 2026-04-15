import React, { useState, useEffect } from 'react';
import PieceList from '../components/PieceList';
import SearchBar from '../components/SearchBar';

const Dashboard = () => {
  const [username, setUsername] = useState('');
  const [searchResults, setSearchResults] = useState(null);

  useEffect(() => {
    const storedUsername = localStorage.getItem('username');
    if (storedUsername) {
      setUsername(storedUsername);
    }
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('access_token');
    localStorage.removeItem('username');
    window.location.href = '/';
  };

  return (
    <div className="dashboard">
      <nav className="navbar">
        <div className="navbar-content">
          <h1>Stock Management System</h1>
          <div className="navbar-right">
            <span>Bienvenue, {username}</span>
            <button onClick={handleLogout}>Déconnexion</button>
          </div>
        </div>
      </nav>

      <div className="container">
        <aside className="sidebar">
          <ul>
            <li><a href="/add-piece">Ajouter une pièce</a></li>
            <li><a href="/inventory">Consulter les pièces</a></li>
            <li><a href="/alerts">Alertes</a></li>
            <li><a href="/reports">Rapports</a></li>
          </ul>
        </aside>

        <main className="main-content">
          <h2>Tableau de bord</h2>
          
          {searchResults === null ? (
            <>
              <SearchBar onResults={setSearchResults} />
              <PieceList />
            </>
          ) : (
            <div className="search-results">
              <button onClick={() => setSearchResults(null)}>Retour à la liste</button>
              <h3>Résultats de recherche ({searchResults.length})</h3>
              {searchResults.length === 0 ? (
                <p>Aucun résultat trouvé</p>
              ) : (
                <table>
                  <thead>
                    <tr>
                      <th>Nom</th>
                      <th>Quantité</th>
                      <th>Catégorie</th>
                      <th>État</th>
                    </tr>
                  </thead>
                  <tbody>
                    {searchResults.map((piece) => (
                      <tr key={piece.id}>
                        <td>{piece.name}</td>
                        <td>{piece.quantity}</td>
                        <td>{piece.category}</td>
                        <td>{piece.status}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          )}
        </main>
      </div>

      <style>{`
        .dashboard {
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }

        .navbar {
          background-color: #333;
          color: white;
          padding: 0;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
        }

        .navbar-content {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding: 20px;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .navbar h1 {
          margin: 0;
          font-size: 24px;
        }

        .navbar-right {
          display: flex;
          align-items: center;
          gap: 20px;
        }

        .navbar-right button {
          padding: 8px 16px;
          background-color: #667eea;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
        }

        .navbar-right button:hover {
          background-color: #5568d3;
        }

        .container {
          display: flex;
          flex: 1;
          max-width: 1400px;
          margin: 0 auto;
          width: 100%;
        }

        .sidebar {
          width: 200px;
          background-color: #f5f5f5;
          padding: 20px;
          border-right: 1px solid #ddd;
        }

        .sidebar ul {
          list-style: none;
          padding: 0;
          margin: 0;
        }

        .sidebar li {
          margin-bottom: 10px;
        }

        .sidebar a {
          color: #333;
          text-decoration: none;
          padding: 10px;
          display: block;
          border-radius: 4px;
          transition: background-color 0.3s;
        }

        .sidebar a:hover {
          background-color: #ddd;
        }

        .main-content {
          flex: 1;
          padding: 30px;
        }

        .search-results {
          background-color: white;
          padding: 20px;
          border-radius: 8px;
        }

        .search-results button {
          padding: 10px 20px;
          background-color: #999;
          color: white;
          border: none;
          border-radius: 4px;
          cursor: pointer;
          margin-bottom: 20px;
        }

        .search-results button:hover {
          background-color: #777;
        }

        table {
          width: 100%;
          border-collapse: collapse;
          margin-top: 10px;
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
        }
      `}</style>
    </div>
  );
};

export default Dashboard;
