import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Account } from '../Types';
import { BACKEND_URL } from '../config';

function LandingPage() {
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [showError, setShowError] = useState<string>('');

  const navigate = useNavigate();

  async function handleSubmit(e: any) {
    e.preventDefault();

    const newAccount: Account = {
      username: username,
      password: password,
    };

    const res = await fetch(`${BACKEND_URL}/login`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newAccount),
    });

    const account = await res.json();

    console.log(account);

    if (!res.ok || account.error) {
      setShowError(account.error);
      return;
    }

    if (account.dbUser) {
      sessionStorage.setItem('currentaccount', JSON.stringify(account.dbUser));
      navigate(`/dashboard/${account.dbUser.id}`);
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Welcome!</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input
              name="username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </label>
          <label>
            Password
            <input
              name="password"
              placeholder="Password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </label>
          <button type="submit" className="primary">
            Sign in
          </button>
          {showError && <p style={{ color: 'red' }}>{showError}</p>}
        </form>
        <p className="auth-footer">
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
