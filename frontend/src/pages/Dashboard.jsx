import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return <div className="subtitle">Session expired. Please redirecting...</div>;

  return (
    <div className="auth-container dashboard-card">
      <div className="user-badge">Authenticated Member</div>
      <h2>Hello, {user.username}!</h2>
      <p className="subtitle">You have successfully bypassed the secure gates.</p>
      
      <div style={{ marginTop: '20px' }}>
        <button 
          onClick={handleLogout}
          style={{ background: 'rgba(239, 68, 68, 0.1)', color: '#ef4444', border: '1px solid rgba(239, 68, 68, 0.2)' }}
        >
          Sign Out
        </button>
      </div>
    </div>
  );
};

export default Dashboard;
