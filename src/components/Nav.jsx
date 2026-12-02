import { useEffect, useState } from 'react';
import { portfolioData } from '../data/portfolioData';
import { scrollToId } from '../lib/scroll';
import './Nav.css';

const Nav = () => {
  const [activeSection, setActiveSection] = useState('hero');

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

  const handleNavigate = (event, id) => {
    event.preventDefault();
    setActiveSection(id);
    scrollToId(id);
  };

  return (
    <header className='navbar'>
      <nav className='nav-inner' aria-label='Navigasi utama'>
        <ul className='nav-links' aria-label='Bagian halaman'>
          {portfolioData.nav.links.map((link) => (
            <li key={link.id}>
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