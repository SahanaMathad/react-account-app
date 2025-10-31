import React, { useState, useEffect } from 'react';
import { updateUser } from '../api';

function Account({ user, onLogout, onUpdate }) {
  const [name, setName] = useState(user.name);
  const [email, setEmail] = useState(user.email);
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    setName(user.name);
    setEmail(user.email);
  }, [user]);

  // Handle account update form submission
  const handleSave = async (e) => {
    e.preventDefault();
    setMessage('');
    setError('');

    try {
      const data = await updateUser(user.id || user._id, { name, email });
      if (data?.error) {
        setError(data.error);
      } else {
        setMessage('Profile updated successfully');
        onUpdate(data);
      }
    } catch {
      setError('Server error');
    }
  };

  return (
    <div className="container mt-5" style={{ maxWidth: '500px' }}>
      <h2>Account Information</h2>
      {message && <div className="alert alert-success">{message}</div>}
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSave}>
        <div className="mb-3">
          <label className="form-label">Name</label>
          <input
            className="form-control"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
        </div>

        <div className="mb-3">
          <label className="form-label">Email</label>
          <input
            type="email"
            className="form-control"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
        </div>

        <button className="btn btn-success me-3" type="submit">Save</button>
        <button className="btn btn-secondary" type="button" onClick={onLogout}>Logout</button>
      </form>
    </div>
  );
}

export default Account;
