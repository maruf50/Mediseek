import { Link, useLocation } from 'react-router-dom';
import { Home, ClipboardList, Search, Wallet, User } from 'lucide-react';
import './BottomNav.css';

function BottomNav() {
  const location = useLocation();
  const path = location.pathname;

  const isActive = (route: string) => path === route ? 'active' : '';

  return (
    <nav className="bottom-nav" role="navigation" aria-label="Bottom navigation">
      <Link to="/" className={`bottom-nav-item ${isActive('/')}`} id="nav-home">
        <span className="bottom-nav-icon"><Home size={20} /></span>
        <span className="bottom-nav-label">Home</span>
      </Link>

      <Link to="/history" className={`bottom-nav-item ${isActive('/history')}`} id="nav-history">
        <span className="bottom-nav-icon"><ClipboardList size={20} /></span>
        <span className="bottom-nav-label">History</span>
      </Link>

      <Link to="/" className="bottom-nav-item bottom-nav-cta" id="nav-check">
        <span className="bottom-nav-icon"><Search size={20} /></span>
        <span className="bottom-nav-label">Check</span>
      </Link>

      <Link to="/wallet" className={`bottom-nav-item ${isActive('/wallet')}`} id="nav-wallet">
        <span className="bottom-nav-icon"><Wallet size={20} /></span>
        <span className="bottom-nav-label">Wallet</span>
      </Link>

      <Link to="/profile" className={`bottom-nav-item ${isActive('/profile')}`} id="nav-profile">
        <span className="bottom-nav-icon"><User size={20} /></span>
        <span className="bottom-nav-label">Profile</span>
      </Link>
    </nav>
  );
}

export default BottomNav;
