import { useEffect, useRef, useState } from 'react';
import { Mail, Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import './Nav.css';

const Nav = () => {
  const [activeSection, setActiveSection] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);
  const menuToggleRef = useRef(null);

  useEffect(() => {
    const sections = portfolioData.nav.links
      .map((link) => document.getElementById(link.id))
      .filter(Boolean);

    if (!sections.length) return undefined;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActiveSection(entry.target.id);
      });
    }, {
      rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuToggleRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [menuOpen]);

  const handleNavigate = (id) => {
    setMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header className='navbar'>
      <nav className='nav-inner' aria-label='Navigasi utama'>
        <button
          className='nav-logo'
          type='button'
          onClick={() => handleNavigate('hero')}
        >
          {portfolioData.nav.logo}
        </button>
        <div className='nav-controls'>
          <button
            className='nav-menu-toggle'
            type='button'
            aria-controls='primary-navigation'
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Tutup menu' : 'Buka menu'}
            ref={menuToggleRef}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X aria-hidden='true' size={18} /> : <Menu aria-hidden='true' size={18} />}
            <span>Menu</span>
          </button>
          <button
            className='nav-contact'
            type='button'
            aria-label='Hubungi Aulia'
            onClick={() => handleNavigate('kontak')}
          >
            <Mail aria-hidden='true' size={17} />
            <span>Hubungi</span>
          </button>
        </div>
        <ul
          className={`nav-links${menuOpen ? ' is-open' : ''}`}
          id='primary-navigation'
          aria-label='Bagian halaman'
        >
          {portfolioData.nav.links.map((link) => (
            <li key={link.id}>
              <button
                type='button'
                aria-current={activeSection === link.id ? 'location' : undefined}
                onClick={() => handleNavigate(link.id)}
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Nav;