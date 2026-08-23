import { Routes, Route, Link, useLocation } from 'react-router-dom';
import LandingPage from './pages/LandingPage.jsx';
import AddFacilityPage from './pages/AddFacilityPage.jsx';

function NavBar() {
  const location = useLocation();
  const isAdd = location.pathname === '/provider/register';

  return (
    <header className="sticky top-0 z-30 bg-canopy text-paper">
      <div className="mx-auto max-w-6xl px-6 flex items-center justify-between h-16">
        <Link to="/provider" className="flex items-center gap-2 font-display font-semibold tracking-tight text-lg">
          <span className="inline-block w-2.5 h-2.5 rounded-full bg-copper" />
          EcoLocate
          <span className="text-moss-light font-mono text-xs font-normal tracking-normal ml-1">
            / providers
          </span>
        </Link>
        <nav className="flex items-center gap-6 text-sm">
          <a href="#how-it-works" className="hidden sm:inline hover:text-copper-light transition-colors">
            How it works
          </a>
          <Link
            to="/provider/register"
            className={`px-4 py-2 rounded-md font-medium transition-colors ${
              isAdd
                ? 'bg-copper text-canopy-dark'
                : 'bg-moss hover:bg-moss-light text-canopy-dark'
            }`}
          >
            Register your facility
          </Link>
        </nav>
      </div>
    </header>
  );
}

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-paper text-ink font-body antialiased">
      <NavBar />
      <main className="flex-1">
        <Routes>
          <Route index element={<LandingPage />} />
          <Route path="register" element={<AddFacilityPage />} />
        </Routes>
      </main>
      <footer className="bg-canopy-dark text-paper/60 text-sm py-8">
        <div className="mx-auto max-w-6xl px-6 flex flex-col sm:flex-row justify-between gap-2">
          <span>EcoLocate — Find it. Recycle it. Make an impact.</span>
          <span className="font-mono text-xs">Facility Provider Portal</span>
        </div>
      </footer>
    </div>
  );
}