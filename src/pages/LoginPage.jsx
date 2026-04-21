import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './LoginPage.scss';

export function LoginPage() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || '/';

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    if (!email.trim()) {
      setError('Please enter an email.');
      return;
    }
    login(email);
    navigate(from, { replace: true });
  };

  return (
    <div className="login-page">
      <div className="login-page__card">
        <h1 className="login-page__title">Log in</h1>
        <p className="login-page__hint">
          Demo only — use any email and password. Nothing is sent to a server.
        </p>
        <form onSubmit={handleSubmit} className="login-page__form">
          <label className="login-page__label">
            Email
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              autoComplete="username"
            />
          </label>
          <label className="login-page__label">
            Password
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              autoComplete="current-password"
            />
          </label>
          {error && <p className="login-page__error">{error}</p>}
          <button type="submit" className="login-page__submit">
            Continue
          </button>
        </form>
        <p className="login-page__footer">
          <Link to="/">← Back to listings</Link>
        </p>
      </div>
    </div>
  );
}
