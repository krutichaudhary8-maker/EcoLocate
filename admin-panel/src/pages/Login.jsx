import { useState } from 'react';
import { login } from '../api/auth.js';
import { setToken } from '../api/client.js';

export default function Login({ onLoggedIn }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e) {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const token = await login(username, password);
      setToken(token);
      onLoggedIn();
    } catch (err) {
      setError(err.message || 'Login failed.');
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-6">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm bg-white border border-canopy/15 rounded-lg p-8"
      >
        <div className="flex items-center gap-2 font-display font-semibold text-lg text-canopy mb-1">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-copper" />
          EcoLocate
          <span className="text-moss-dark font-mono text-xs font-normal">/ admin</span>
        </div>
        <p className="text-ink/55 text-sm mb-6">Sign in to review facilities and requests.</p>

        <label className="block mb-4">
          <span className="text-sm font-medium text-canopy-dark">Username</span>
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-canopy/20 px-3 py-2 text-sm focus:border-copper focus:ring-1 focus:ring-copper outline-none"
            autoFocus
          />
        </label>

        <label className="block mb-6">
          <span className="text-sm font-medium text-canopy-dark">Password</span>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            className="mt-1.5 w-full rounded-md border border-canopy/20 px-3 py-2 text-sm focus:border-copper focus:ring-1 focus:ring-copper outline-none"
          />
        </label>

        {error && (
          <div className="bg-rust/10 border border-rust/30 text-rust text-sm rounded-md px-3 py-2 mb-4">
            {error}
          </div>
        )}

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-copper hover:bg-copper-light text-canopy-dark font-semibold px-4 py-2.5 rounded-md transition-colors disabled:opacity-60"
        >
          {loading ? 'Signing in…' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
