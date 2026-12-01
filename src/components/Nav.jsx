import React from 'react';
import { previewData } from '../data/previewData';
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
      <div className='logo'>{previewData.nav.logo}</div>
      <ul className='nav-links'>
        {previewData.nav.links.map(link => (
          <li key={link.id}>
            <button onClick={() => scrollToId(link.id)} aria-label={link.label} aria-expanded='false'>
              {link.label}
            </button>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export default Nav;