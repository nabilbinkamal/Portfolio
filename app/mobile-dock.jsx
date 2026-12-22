'use client';

import { useEffect, useState } from 'react';
import { FIVERR_URL, WHATSAPP_URL } from './data';

export default function MobileDock() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    function updateDock() {
      const hero = document.getElementById('home');
      const contact = document.getElementById('contact');
      const footer = document.querySelector('.site-footer');
      const pastHero = hero
        ? hero.getBoundingClientRect().bottom < 120
        : window.scrollY > 420;
      const atContact = contact
        ? contact.getBoundingClientRect().top < window.innerHeight * 0.85
        : false;
      const atFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight
        : false;
      setVisible(pastHero && !atContact && !atFooter);
    }

    window.addEventListener('scroll', updateDock, { passive: true });
    window.addEventListener('resize', updateDock);
    updateDock();

    return () => {
      window.removeEventListener('scroll', updateDock);
      window.removeEventListener('resize', updateDock);
    };
  }, []);

  return (
    <div
      className={`mobile-dock${visible ? ' is-visible' : ''}`}
      aria-label="Quick contact actions"
      aria-hidden={!visible}
    >
      <a
        className="mobile-dock-wa"
        href={WHATSAPP_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
      >
        <span className="status-dot" aria-hidden="true" />
        WhatsApp
      </a>
      <a
        className="mobile-dock-fiverr"
        href={FIVERR_URL}
        target="_blank"
        rel="noopener noreferrer"
        tabIndex={visible ? 0 : -1}
      >
        Fiverr ↗
      </a>
    </div>
  );
}
