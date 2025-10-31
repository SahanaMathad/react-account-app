import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';

import Navbar from './components/Navbar';
import Register from './components/Register';
import Login from './components/Login';
import Account from './components/Account';

function App() {
  const [user, setUser] = useState(null);

  // Load user from localStorage (persist session)
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem('user'));
    if (savedUser) setUser(savedUser);
  }, []);

  // User login handler
  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  // User logout handler
  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  // User update handler
  const handleUpdate = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('user', JSON.stringify(updatedUser));
  };

  return (
    <Router>
      <Navbar user={user} onLogout={handleLogout} />
      <Routes>
        <Route path="/" element={<Navigate to={user ? "/account" : "/login"} replace />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={user ? <Navigate to="/account" replace /> : <Login onLogin={handleLogin} />} />
        <Route path="/account" element={user ? <Account user={user} onLogout={handleLogout} onUpdate={handleUpdate} /> : <Navigate to="/login" replace />} />
        <Route path="*" element={<h2 className="text-center mt-5">404 - Page Not Found</h2>} />
      </Routes>
    </Router>
  );
}

export default App;
