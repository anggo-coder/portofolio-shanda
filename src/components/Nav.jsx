import React from 'react';
import { portfolioData } from '../data/portfolioData';
import './Nav.css';

const Nav = () => {
  const scrollToId = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className='navbar'>
      <div className='logo'>{portfolioData.nav.logo}</div>
      <ul className='nav-links'>
        {portfolioData.nav.links.map(link => (
          <li key={link.id}>
            <button onClick={() => scrollToId(link.id)} aria-label={link.label}>
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;