import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../Services/api';
import './Login.css';

function Register() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', email: '', password: '', role: 'SHIPPER'
  });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleRegister = async () => {
    setLoading(true);
    setError('');
    try {
      await authAPI.register(form);
      navigate('/login');
    } catch (err) {
      setError('Registration failed. Email may already exist.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">🚛</div>
        <h2>Create account</h2>
        <p className="login-sub">Join the shipment network</p>

        <div className="role-tabs">
          {['SHIPPER', 'CARRIER'].map(r => (
            <button
              key={r}
              className={`rtab ${form.role === r ? 'active' : ''}`}
              onClick={() => setForm({ ...form, role: r })}
            >
              {r === 'SHIPPER' ? 'Shipper' : 'Carrier'}
            </button>
          ))}
        </div>

        <div className="fld">
          <label>Full name</label>
          <input
            type="text"
            placeholder="Your name"
            value={form.fullName}
            onChange={e => setForm({ ...form, fullName: e.target.value })}
          />
        </div>
        <div className="fld">
          <label>Email address</label>
          <input
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={e => setForm({ ...form, email: e.target.value })}
          />
        </div>
        <div className="fld">
          <label>Password</label>
          <input
            type="password"
            placeholder="Min 8 characters"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button
          className="btn-login"
          onClick={handleRegister}
          disabled={loading}
        >
          {loading ? 'Creating account...' : 'Create account'}
        </button>

        <p className="login-foot">
          Already have an account?{' '}
          <span className="link" onClick={() => navigate('/login')}>
            Sign in
          </span>
        </p>
      </div>
    </div>
  );
}

export default Register;