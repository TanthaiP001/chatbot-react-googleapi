import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="cyberpunk-nav">
      <div className="nav-brand">
        <span className="glitch-text">SORCERY</span>
        <span className="neon-text">AGENT</span>
      </div>
      <div className="nav-links">
        <a href="#" className="nav-link">Home</a>
        <a href="#" className="nav-link">About</a>
        <a href="#" className="nav-link">Services</a>
        <a href="#" className="nav-link">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
