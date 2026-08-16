import { useState } from 'react';
import type { Account } from '../Types';
import {  useNavigate, Link } from 'react-router-dom';
import { BACKEND_URL } from '../config.ts';

function RegisterPage() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  async function handleSubmit(e: any) {
    e.preventDefault();

    const newAccount: Account = {
      username,
      password
    };

   const res =  await fetch(`${BACKEND_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(newAccount),
    });

    if (res.ok) {
      navigate('/');
    }
  }

  return (
    <div className="auth-page">
      <div className="auth-card">
        <h1>Create account</h1>
        <form onSubmit={handleSubmit}>
          <label>
            Username
            <input
              name="username"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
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
              required
            />
          </label>
          <button type="submit" className="primary">
            Register
          </button>
        </form>
        <Link to='/'>Login</Link>
      </div>
    </div>
  );
}

export default RegisterPage;
