'use client';

import { useEffect, useRef, useState } from 'react';
import { FIVERR_URL, WHATSAPP_URL } from './data';

const navLinks = [
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact', mobileOnly: true },
];

export default function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const menuButton = useRef(null);

  useEffect(() => {
    const sections = [...document.querySelectorAll('main > section[id]')].reverse();
    const desktopQuery = window.matchMedia('(min-width: 761px)');

    function updateHeader() {
      setScrolled(window.scrollY > 36);
      const visible = sections.find(
        (section) => section.getBoundingClientRect().top <= window.innerHeight * 0.35,
      );
      setActiveSection(visible?.id ?? 'home');
    }

    function handleBreakpoint() {
      if (desktopQuery.matches) setMenuOpen(false);
    }

    window.addEventListener('scroll', updateHeader, { passive: true });
    window.addEventListener('resize', updateHeader);
    desktopQuery.addEventListener('change', handleBreakpoint);
    updateHeader();

    return () => {
      window.removeEventListener('scroll', updateHeader);
      window.removeEventListener('resize', updateHeader);
      desktopQuery.removeEventListener('change', handleBreakpoint);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [menuOpen]);

  function handleKeyDown(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false);
      menuButton.current?.focus();
    }
  }

  return (
    <header
      className={`site-header${scrolled ? ' is-scrolled' : ''}${menuOpen ? ' menu-open' : ''}`}
      onKeyDown={handleKeyDown}
    >
      <a className="brand" href="#home" aria-label="Nabil Bin Kamal home">
        <span className="brand-mark" aria-hidden="true">
          N
        </span>
        <span>Nabil Bin Kamal</span>
      </a>

      <button
        ref={menuButton}
        className="menu-button"
        type="button"
        aria-expanded={menuOpen}
        aria-controls="main-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </button>

      <nav
        id="main-navigation"
        className={menuOpen ? 'is-open' : undefined}
        aria-label="Main navigation"
      >
        <div className="mobile-nav-links">
          {navLinks.map(({ id, label, mobileOnly }) => {
            const isCurrent =
              activeSection === id ||
              (id === 'work' && activeSection === 'spotlight') ||
              (id === 'services' && activeSection === 'process');
            return (
              <a
                key={id}
                href={`#${id}`}
                className={mobileOnly ? 'mobile-only-link' : undefined}
                aria-current={isCurrent ? 'location' : undefined}
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            );
          })}
        </div>

        <div className="mobile-nav-actions">
          <a
            className="button-primary"
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Message on WhatsApp
          </a>
          <a
            className="button-secondary"
            href={FIVERR_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setMenuOpen(false)}
          >
            Hire me on Fiverr
          </a>
        </div>
      </nav>

      <a className="header-cta" href="#contact">
        Start a project
      </a>
    </header>
  );
}
