import { useState } from 'react';
import FacilitiesSection from './pages/FacilitiesSection.jsx';
import RecyclingRequestsSection from './pages/RecyclingRequestsSection.jsx';
import { getToken, clearToken } from './api/client.js';

const SECTIONS = [
  { key: 'facilities', label: 'Facility Requests' },
  { key: 'recycling', label: 'Recycling Requests' },
];

const USER_KEY = 'ecolocate_user_cache';

function getCachedUser() {
  const raw = localStorage.getItem(USER_KEY);
  return raw ? JSON.parse(raw) : null;
}

export default function App() {
  const [section, setSection] = useState('facilities');
  const token = getToken();
  const user = getCachedUser();

  // Not logged in at all, or logged in but not an admin.
  if (!token || !user || user.role !== 'admin') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-paper text-ink font-body antialiased px-6 text-center gap-4">
        <p className="text-lg font-display font-semibold">Admin access required</p>
        <p className="text-ink/70 max-w-sm">
          Log in with an admin account to access this page.
        </p>
        
          href="/"
          className="px-4 py-2 rounded-md bg-moss text-white font-medium hover:bg-moss-dark transition-colors"
        >
          Go to login
        </a>
      </div>
    );
  }

  function logout() {
    clearToken();
    localStorage.removeItem(USER_KEY);
    window.location.href = '/';
  }

  return (
    <div className="min-h-screen bg-paper text-ink font-body antialiased">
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