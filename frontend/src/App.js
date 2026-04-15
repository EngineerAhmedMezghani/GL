import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './pages/Dashboard';
import Inventory from './pages/Inventory';
import PieceForm from './components/PieceForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/inventory" element={<Inventory />} />
        <Route path="/add-piece" element={<PieceForm />} />
        <Route path="/edit/:pieceId" element={<PieceForm />} />
      </Routes>
    </Router>
  );
}

export default App;
