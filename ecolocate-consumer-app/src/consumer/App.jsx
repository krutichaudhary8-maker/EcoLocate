import { useEffect, useMemo, useState } from 'react';
import DeviceFilter from './components/DeviceFilter.jsx';
import FacilityList from './components/FacilityList.jsx';
import LoginPage from './components/LoginPage.jsx';
import SignupPage from './components/SignupPage.jsx';
import ProfilePage from './components/ProfilePage.jsx';
import SubmitDeviceModal from './components/SubmitDeviceModal.jsx';
import { fetchApprovedFacilities } from './api/api.js';
import { getToken, getCachedUser, logout } from './api/auth.js';
import AskAssistantPage from './components/AskAssistantPage.jsx';
import './App.css';

// Haversine formula — straight-line distance in km between two coordinates.
function getDistanceKm(lat1, lon1, lat2, lon2) {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos((lat1 * Math.PI) / 180) *
      Math.cos((lat2 * Math.PI) / 180) *
      Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export default function App() {
  const [facilities, setFacilities] = useState([]);
  const [status, setStatus] = useState('loading'); // loading | ready | error
  const [activeDevice, setActiveDevice] = useState('All');
  const [cityQuery, setCityQuery] = useState('');
  const [userLocation, setUserLocation] = useState(null); // { lat, lng }
const [locationStatus, setLocationStatus] = useState('idle'); // idle | loading | error

  // view: 'browse' | 'login' | 'signup' | 'profile'
  const [view, setView] = useState(() => {
    const params = new URLSearchParams(window.location.search);
    return params.get('view') === 'login' ? 'login' : 'browse';
  });
  const [user, setUser] = useState(getCachedUser());
  const [recycleTarget, setRecycleTarget] = useState(null); // facility being recycled
  const [confirmation, setConfirmation] = useState(null);

  const isLoggedIn = !!getToken();

  // If an admin or provider is already logged in (token cached from a
  // previous session) and lands on the consumer root, send them straight
  // to their own dashboard instead of showing the consumer browse page.
  useEffect(() => {
    const cachedUser = getCachedUser();
    if (cachedUser?.role === 'admin') {
      window.location.href = '/admin';
    } else if (cachedUser?.role === 'provider') {
      window.location.href = '/provider';
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    fetchApprovedFacilities()
      .then((data) => {
        if (!cancelled) {
          setFacilities(data);
          setStatus('ready');
        }
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const deviceOptions = useMemo(() => {
    const set = new Set();
    facilities.forEach((f) => (f.acceptedDevices || []).forEach((d) => set.add(d)));
    return ['All', ...Array.from(set).sort()];
  }, [facilities]);

  const filtered = useMemo(() => {
  let result = facilities.filter((f) => {
    const matchesDevice =
      activeDevice === 'All' || (f.acceptedDevices || []).includes(activeDevice);
    const matchesCity =
      cityQuery.trim() === '' ||
      (f.city || '').toLowerCase().includes(cityQuery.trim().toLowerCase());
    return matchesDevice && matchesCity;
  });

  if (userLocation) {
    result = result
      .map((f) => ({
        ...f,
        distanceKm:
          typeof f.latitude === 'number' && typeof f.longitude === 'number'
            ? getDistanceKm(userLocation.lat, userLocation.lng, f.latitude, f.longitude)
            : null,
      }))
      .sort((a, b) => {
        if (a.distanceKm == null) return 1;
        if (b.distanceKm == null) return -1;
        return a.distanceKm - b.distanceKm;
      });
  }

  return result;
}, [facilities, activeDevice, cityQuery, userLocation]);

  function handleUseLocation() {
  if (!navigator.geolocation) {
    setLocationStatus('error');
    return;
  }
  setLocationStatus('loading');
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      setUserLocation({ lat: pos.coords.latitude, lng: pos.coords.longitude });
      setLocationStatus('idle');
    },
    () => {
      setLocationStatus('error');
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

  function handleRecycleHere(facility) {
    if (!isLoggedIn) {
      setView('login');
      return;
    }
    setRecycleTarget(facility);
  }

  function handleLogout() {
    logout();
    setUser(null);
    setView('browse');
  }

    if (view === 'login') {
    return (
      <LoginPage
        onLoggedIn={(u) => {
          if (u.role === 'admin') {
            window.location.href = '/admin';
            return;
          }
          if (u.role === 'provider') {
            window.location.href = '/provider';
            return;
          }
          setUser(u);
          setView('browse');
        }}
        onSwitchToSignup={() => setView('signup')}
      />
    );
  }

  if (view === 'signup') {
    return (
      <SignupPage
        onSignedUp={(u) => {
          if (u.role === 'admin') {
            window.location.href = '/admin';
            return;
          }
          if (u.role === 'provider') {
            window.location.href = '/provider';
            return;
          }
          setUser(u);
          setView('browse');
        }}
        onSwitchToLogin={() => setView('login')}
      />
    );
  }

  if (view === 'profile') {
    return (
      <div className="page">
        <NavBar isLoggedIn={isLoggedIn} onNavigate={setView} />
        <ProfilePage onLogout={handleLogout} />
      </div>
    );
  }

  if (view === 'assistant') {
  return (
    <div className="page">
      <NavBar isLoggedIn={isLoggedIn} onNavigate={setView} />
      <AskAssistantPage />
    </div>
  );
}

  return (
    <div className="page">
      <NavBar isLoggedIn={isLoggedIn} onNavigate={setView} />

      <header className="hero">
        <p className="hero__eyebrow">EcoLocate</p>
        <h1 className="hero__title">What do you need to get rid of?</h1>
        <p className="hero__sub">
          Pick what's in your hand. We'll show every verified drop-off point that takes it.
        </p>
        <DeviceFilter
          options={deviceOptions}
          active={activeDevice}
          onSelect={setActiveDevice}
        />
        <div className="hero__city">
          <div className="hero__location">
           <button
            type="button"
            className="hero__location-btn"
            onClick={handleUseLocation}
            disabled={locationStatus === 'loading'}
           >
           {locationStatus === 'loading' ? 'Locating…' : '📍 Use my location'}
          </button>
           {locationStatus === 'error' && (
           <p className="hero__location-error">Couldn't get your location. Check browser permissions.</p>
          )}
          {userLocation && locationStatus !== 'loading' && (
          <p className="hero__location-active">Showing nearest facilities first</p>
            )}
        </div>
          <label htmlFor="city-input" className="hero__city-label">
            Narrow by city
          </label>
          <input
            id="city-input"
            type="text"
            placeholder="e.g. Ahmedabad"
            value={cityQuery}
            onChange={(e) => setCityQuery(e.target.value)}
          />
        </div>
      </header>

      <main className="results">
        {confirmation && (
          <div className="banner-success">
            Request submitted — estimated {confirmation.estimatedReward} points, pending
            verification.{' '}
            <button className="link-btn" onClick={() => setView('profile')}>
              View in profile
            </button>
          </div>
        )}
        {status === 'loading' && <p className="state-msg">Loading verified facilities…</p>}
        {status === 'error' && (
          <p className="state-msg state-msg--error">
            Couldn't reach the facility list. Check that the backend is running, then reload.
          </p>
        )}
        {status === 'ready' && (
          <FacilityList
            facilities={filtered}
            activeDevice={activeDevice}
            isLoggedIn={isLoggedIn}
            onRecycleHere={handleRecycleHere}
          />
        )}
      </main>

      {recycleTarget && (
        <SubmitDeviceModal
          facility={recycleTarget}
          onClose={() => setRecycleTarget(null)}
          onSubmitted={(request) => {
            setRecycleTarget(null);
            setConfirmation(request);
          }}
        />
      )}
    </div>
  );
}

function NavBar({ isLoggedIn, onNavigate }) {
  return (
    <nav className="navbar">
      <span className="navbar__brand">EcoLocate</span>
      <div className="navbar__links">
        <button className="link-btn" onClick={() => onNavigate('browse')}>
          Find facilities
        </button>
        <button className="link-btn" onClick={() => onNavigate('assistant')}>
           Ask Assistant
        </button>
        {isLoggedIn ? (
          <button className="link-btn" onClick={() => onNavigate('profile')}>
            My profile
          </button>
        ) : (
          <>
            <button className="link-btn" onClick={() => onNavigate('login')}>
              Log in
            </button>
            <button className="link-btn link-btn--primary" onClick={() => onNavigate('signup')}>
              Sign up
            </button>
          </>
        )}
      </div>
    </nav>
  );
}
