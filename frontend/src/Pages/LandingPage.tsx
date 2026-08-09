import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import type { Account } from '../Types';

function LandingPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const navigate = useNavigate();

  async function handleSubmit(e: any) {
    e.preventDefault();

    const newAccount: Account = {
      username: username,
      password: password,
    };

    const res = await fetch('http://localhost:8080/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newAccount),
    });

    if (!res.ok) {
      const errorData = await res.json();
      throw new Error(errorData.error || 'Inloggningen misslyckades');
    }

    const account = await res.json();

    sessionStorage.setItem('currentaccount', JSON.stringify(account.dbUser));

    navigate(`/dashboard/${account.dbUser.id}`);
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
        </form>
        <p className="auth-footer">
          <Link to="/register">Create an account</Link>
        </p>
      </div>
    </div>
  );
}

export default LandingPage;
