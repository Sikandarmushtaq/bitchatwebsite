import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';

function scrollToId(id) {
  document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

function Navbar() {
  const { pathname } = useLocation();
  const [role, setRole] = useState('BitChat');

  useEffect(() => {
    if (pathname !== '/') {
      setRole('BitChat');
      return undefined;
    }
    const onRole = (e) => setRole(e.detail || 'BitChat');
    window.addEventListener('bitchat-role', onRole);
    return () => window.removeEventListener('bitchat-role', onRole);
  }, [pathname]);

  const onSection = (id) => (e) => {
    if (window.location.pathname !== '/') return;
    e.preventDefault();
    scrollToId(id);
  };

  return (
    <header className="marketing-nav">
      <Link to="/" className="brand">
        <span className="brand-mark">B</span>
        {role}
      </Link>
      <nav className="pill-nav">
        <Link to="/" onClick={onSection('home')}>
          Home
        </Link>
        <Link to="/#features" onClick={onSection('features')}>
          Features
        </Link>
        <Link to="/#how-it-works" onClick={onSection('how-it-works')}>
          How it works
        </Link>
        <Link to="/#pricing" onClick={onSection('pricing')}>
          Pricing
        </Link>
        <Link to="/signup" className="nav-contact">
          Create account
        </Link>
      </nav>
    </header>
  );
}

export default Navbar;
