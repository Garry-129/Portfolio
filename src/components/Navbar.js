import React, { useState } from 'react';
import './Navbar.css';

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const handleScroll = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <div className="nav-logo">Portfolio</div>
        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          <div className="nav-link" onClick={() => handleScroll('hero')}>Home</div>
          <div className="nav-link" onClick={() => handleScroll('about')}>About</div>
          <div className="nav-link" onClick={() => handleScroll('skills')}>Skills</div>
          <div className="nav-link" onClick={() => handleScroll('projects')}>Projects</div>
          <div className="nav-link" onClick={() => handleScroll('experience')}>Experience</div>
          <div className="nav-link" onClick={() => handleScroll('contact')}>Contact</div>
        </div>
        <div className="hamburger" onClick={() => setIsOpen(!isOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;