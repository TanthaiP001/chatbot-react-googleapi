import React from 'react';

const Navbar = () => {
  return (
    <nav className="cyberpunk-nav">
      <div className="nav-brand">
        <span className="glitch-text">V</span>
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
