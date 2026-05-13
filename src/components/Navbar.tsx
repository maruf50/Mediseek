import { Link } from 'react-router-dom';
import { Stethoscope, Wallet } from 'lucide-react';
import './Navbar.css';

interface NavbarProps {
  walletBalance?: number;
  userName?: string;
}

function Navbar({ walletBalance = 0, userName = 'U' }: NavbarProps) {
  return (
    <nav className="navbar" role="navigation" aria-label="Main navigation">
      <Link to="/" className="navbar-brand" id="navbar-brand">
        <div className="navbar-logo" aria-hidden="true"><Stethoscope size={22} /></div>
        <div className="navbar-title">Medi<span>Seek</span></div>
      </Link>

      <div className="navbar-actions">
        <Link to="/wallet" className="navbar-wallet" id="navbar-wallet">
          <span className="navbar-wallet-icon"><Wallet size={16} /></span>
          <span>৳{walletBalance.toLocaleString()}</span>
        </Link>
        <Link to="/profile" className="navbar-avatar" id="navbar-avatar" aria-label="Profile">
          {userName.charAt(0).toUpperCase()}
        </Link>
      </div>
    </nav>
  );
}

export default Navbar;
