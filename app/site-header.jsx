'use client';

import { useEffect, useRef, useState } from 'react';

const links = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', className: 'mobile-contact-link' },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButton = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section')].reverse();
    const breakpoint = window.matchMedia('(min-width: 701px)');

    function updateNavigation() {
      const visibleSection = sections.find(
        (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.4,
      );
      setActiveSection(visibleSection?.id ?? 'home');
    }

    function closeOnResize() {
      setMenuOpen(false);
    }

    window.addEventListener('scroll', updateNavigation, { passive: true });
    window.addEventListener('resize', updateNavigation);
    breakpoint.addEventListener('change', closeOnResize);
    updateNavigation();

    return () => {
      window.removeEventListener('scroll', updateNavigation);
      window.removeEventListener('resize', updateNavigation);
      breakpoint.removeEventListener('change', closeOnResize);
    };
  }, []);

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <a className="brand" href="#home" aria-label="Nabil Bin Kamal home">
        <span className="brand-mark" aria-hidden="true">N</span>
        <span>Nabil Bin Kamal</span>
      </a>
      <button
        ref={menuButton}
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        Menu
      </button>
      <nav id="main-navigation" className={menuOpen ? 'is-open' : undefined} aria-label="Main navigation">
        {links.map(({ id, label, className }) => (
          <a
            key={id}
            href={'#' + id}
            className={className}
            aria-current={activeSection === id ? 'location' : undefined}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>
      <a className="contact-link" href="#contact">Start a project</a>
    </header>
  );
}
