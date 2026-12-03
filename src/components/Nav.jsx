import { useEffect, useRef, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import './Nav.css';

const Nav = () => {
  const [activeSection, setActiveSection] = useState('beranda');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);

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
    if (!isMenuOpen) return undefined;

    const handleEscape = (event) => {
      if (event.key !== 'Escape') return;
      setIsMenuOpen(false);
      menuButtonRef.current?.focus();
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isMenuOpen]);

  const handleNavigate = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    if (isMenuOpen) menuButtonRef.current?.focus();
    setIsMenuOpen(false);
    scrollToId(id);
  };

  return (
    <header className='navbar'>
      <a className='skip-link' href='#main-content'>Lewati ke konten utama</a>
      <nav className='nav-inner' aria-label='Navigasi utama'>
        <div className='nav-mobile-controls'>
          <button
            ref={menuButtonRef}
            className='nav-menu-toggle'
            type='button'
            aria-label={isMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={isMenuOpen}
            aria-controls='nav-links'
            onClick={() => setIsMenuOpen((open) => !open)}
          >
            {isMenuOpen
              ? <X aria-hidden='true' size={20} />
              : <Menu aria-hidden='true' size={20} />}
            <span>{isMenuOpen ? 'Tutup' : 'Menu'}</span>
          </button>
          <a
            className='nav-mobile-contact'
            href='#kontak'
            onClick={(event) => handleNavigate(event, 'kontak')}
          >
            Hubungi
          </a>
        </div>
        <ul
          className={`nav-links${isMenuOpen ? ' nav-links-open' : ''}`}
          id='nav-links'
          aria-label='Bagian halaman'
        >
          {portfolioData.nav.links.map((link) => (
            <li className={link.id === 'kontak' ? 'nav-contact-item' : undefined} key={link.id}>
              <a
                href={`#${link.id}`}
                aria-current={activeSection === link.id ? 'location' : undefined}
                onClick={(event) => handleNavigate(event, link.id)}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
};

export default Nav;