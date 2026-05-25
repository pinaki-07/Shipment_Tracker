import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { authAPI } from '../Services/api';
import './Login.css';

function Login() {
  const navigate = useNavigate();
  const [role, setRole] = useState('SHIPPER');
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await authAPI.login(form);
      localStorage.setItem('token', res.data.token);
      localStorage.setItem('role', res.data.role);
      localStorage.setItem('name', res.data.fullName);
      if (res.data.role === 'SHIPPER') navigate('/shipper');
      else navigate('/carrier');
    } catch (err) {
      setError('Invalid email or password');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-bg">
      <div className="login-card">
        <div className="login-logo">🚛</div>
        <h2>Welcome back</h2>
        <p className="login-sub">Sign in to your account</p>

        <div className="role-tabs">
          {['SHIPPER', 'CARRIER'].map(r => (
            <button
              key={r}
              className={`rtab ${role === r ? 'active' : ''}`}
              onClick={() => setRole(r)}
            >
              {r === 'SHIPPER' ? 'Shipper' : 'Carrier'}
            </button>
          ))}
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
            placeholder="••••••••"
            value={form.password}
            onChange={e => setForm({ ...form, password: e.target.value })}
          />
        </div>

        {error && <p className="error-msg">{error}</p>}

        <button
          className="btn-login"
          onClick={handleLogin}
          disabled={loading}
        >
          {loading ? 'Signing in...' : 'Sign in'}
        </button>

        <p className="login-foot">
          No account?{' '}
          <span className="link" onClick={() => navigate('/register')}>
            Register here
          </span>
        </p>
      </div>
    </div>
  );
}

export default Login;