import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import './Navbar.css';

function Navbar() {
  const [open, setOpen] = useState(false);
  return (
    <nav className="navbar">
      <Link to="/" className="brand">🏔️ Algérie Tourisme</Link>
      <ul className={`nav-links ${open ? 'open' : ''}`}>
        <li><Link to="/">Accueil</Link></li>
        <li><Link to="/wilayas">Wilayas</Link></li>
        <li><Link to="/sites">Sites Touristiques</Link></li>
        <li><Link to="/login">Connexion</Link></li>
      </ul>
      <button className="hamburger" onClick={() => setOpen(!open)}>☰</button>
    </nav>
  );
}
export default Navbar;
