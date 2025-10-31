import React from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Navbar({ user, onLogout }) {
  const navigate = useNavigate();

  const handleLogout = () => {
    onLogout();
    navigate('/login');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light p-3">
      <div className="container">
        <Link className="navbar-brand" to="/">AccountApp</Link>
        <div>
          {user ? (
            <>
              <Link className="nav-link d-inline me-3" to="/account">Account</Link>
              <button className="btn btn-outline-secondary btn-sm" onClick={handleLogout}>Logout</button>
            </>
          ) : (
            <>
              <Link className="nav-link d-inline me-3" to="/register">Register</Link>
              <Link className="nav-link d-inline" to="/login">Login</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
