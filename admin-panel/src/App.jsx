import { useEffect, useState, useCallback } from 'react';
import Login from './pages/Login.jsx';
import FacilitiesSection from './pages/FacilitiesSection.jsx';
import RecyclingRequestsSection from './pages/RecyclingRequestsSection.jsx';
import { getToken, clearToken, setUnauthorizedHandler } from './api/client.js';

const SECTIONS = [
  { key: 'facilities', label: 'Facility Requests' },
  { key: 'recycling', label: 'Recycling Requests' },
];

export default function App() {
  const [authed, setAuthed] = useState(Boolean(getToken()));
  const [section, setSection] = useState('facilities');

  const logout = useCallback(() => {
    clearToken();
    setAuthed(false);
  }, []);

  useEffect(() => {
    // If any request comes back 401 (token expired/invalid), drop to login.
    setUnauthorizedHandler(() => setAuthed(false));
  }, []);

  if (!authed) {
    return <Login onLoggedIn={() => setAuthed(true)} />;
  }

  return (
    <div className="min-h-screen">
      <header className="bg-canopy text-paper">
        <div className="mx-auto max-w-5xl px-6 h-16 flex items-center justify-between">
          <span className="flex items-center gap-2 font-display font-semibold text-lg">
            <span className="inline-block w-2.5 h-2.5 rounded-full bg-copper" />
            EcoLocate
            <span className="text-moss-light font-mono text-xs font-normal ml-1">/ admin</span>
          </span>
          <nav className="flex items-center gap-1">
            {SECTIONS.map((s) => (
              <button
                key={s.key}
                onClick={() => setSection(s.key)}
                className={`px-3.5 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  section === s.key
                    ? 'bg-copper text-canopy-dark'
                    : 'text-paper/70 hover:text-paper hover:bg-white/5'
                }`}
              >
                {s.label}
              </button>
            ))}
            <button
              onClick={logout}
              className="ml-3 text-sm text-paper/60 hover:text-paper transition-colors"
            >
              Log out
            </button>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-6 py-10">
        {section === 'facilities' ? <FacilitiesSection /> : <RecyclingRequestsSection />}
      </main>
    </div>
  );
}
