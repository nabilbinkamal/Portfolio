'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const hero = document.querySelector('.hero');
    const journey = document.querySelector('.journey-list');
    const progressBar = document.querySelector('.scroll-progress');
    const animTargets = () => [...document.querySelectorAll('[data-anim]')];
    const parallaxCards = () => [...document.querySelectorAll('.project-card')];
    const journeyItems = () => [...document.querySelectorAll('.journey-list > li')];
    const magneticBtns = () => [...document.querySelectorAll('.button-primary, .header-cta')];

    let rafId = 0;
    let pointerRaf = 0;

    function updateFrame() {
      rafId = 0;
      if (preference.matches) return;

      const vh = window.innerHeight || 800;
      const scrollY = window.scrollY || window.pageYOffset || 0;
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - vh);
      const docProgress = Math.max(0, Math.min(1, scrollY / scrollMax));

      // Batch all reads first
      const heroBounds = hero?.getBoundingClientRect() ?? null;
      const journeyBounds = journey?.getBoundingClientRect() ?? null;
      const targets = animTargets();
      const targetRects = targets.map((el) => ({ el, rect: el.getBoundingClientRect() }));
      const cards = parallaxCards();
      const cardRects = cards.map((card) => ({ card, rect: card.getBoundingClientRect() }));
      const jItems = journeyItems();
      const jRects = jItems.map((li) => ({ li, rect: li.getBoundingClientRect() }));

      // Batch all writes second
      if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', docProgress.toFixed(4));
      }

      // Hero parallax + graceful exit fade/scale
      if (hero && heroBounds) {
        const hp = Math.max(0, Math.min(1, -heroBounds.top / Math.max(1, heroBounds.height)));
        hero.style.setProperty('--hero-shift', `${(hp * 115).toFixed(1)}px`);
        hero.style.setProperty('--hero-scale', (1 + hp * 0.08).toFixed(4));
        hero.style.setProperty('--hero-exit-y', `${(hp * -54).toFixed(1)}px`);
        hero.style.setProperty('--hero-exit-opacity', Math.max(0.15, 1 - hp * 1.15).toFixed(3));
        hero.style.setProperty('--hero-glow', (hp * 0.72).toFixed(3));
      }

      // Reversible scroll-in / scroll-out choreography
      const enterLine = vh * 0.92;
      const exitTopLine = vh * -0.14;
      for (const { el, rect } of targetRects) {
        if (rect.height === 0 && rect.width === 0) continue;
        let state = 'visible';
        if (rect.top > enterLine) state = 'below';
        else if (rect.bottom < exitTopLine) state = 'above';
        if (el.dataset.animState !== state) {
          el.dataset.animState = state;
        }
      }

      // Continuous subtle parallax inside every visible project card image
      for (const { card, rect } of cardRects) {
        if (rect.bottom < -120 || rect.top > vh + 120) continue;
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        const shift = Math.max(-18, Math.min(18, centerOffset * 28));
        card.style.setProperty('--card-parallax', `${shift.toFixed(1)}px`);
      }

      // Glowing journey timeline + sequential active dots
      if (journey && journeyBounds) {
        const jp = Math.max(
          0,
          Math.min(1, (vh * 0.74 - journeyBounds.top) / Math.max(1, journeyBounds.height)),
        );
        journey.style.setProperty('--journey-progress', jp.toFixed(4));
        for (const { li, rect } of jRects) {
          const lit = rect.top + 32 <= vh * 0.74;
          li.classList.toggle('is-lit', lit);
        }
      }
    }

    function scheduleUpdate() {
      if (!preference.matches && !rafId) {
        rafId = requestAnimationFrame(updateFrame);
      }
    }

    function handleHeroPointer(event) {
      if (!hero || preference.matches || !finePointer.matches) return;
      cancelAnimationFrame(pointerRaf);
      pointerRaf = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        hero.style.setProperty('--hero-mx', `${x.toFixed(1)}%`);
        hero.style.setProperty('--hero-my', `${y.toFixed(1)}%`);
      });
    }

    // Subtle magnetic pull on primary buttons (desktop fine pointer only)
    const cleanups = [];
    function attachMagnetic() {
      cleanups.splice(0).forEach((fn) => fn());
      if (preference.matches || !finePointer.matches) return;
      for (const btn of magneticBtns()) {
        const onMove = (e) => {
          const r = btn.getBoundingClientRect();
          const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
          const dy = (e.clientY - (r.top + r.height / 2)) * 0.22;
          btn.style.setProperty('--mag-x', `${dx.toFixed(1)}px`);
          btn.style.setProperty('--mag-y', `${dy.toFixed(1)}px`);
        };
        const onLeave = () => {
          btn.style.removeProperty('--mag-x');
          btn.style.removeProperty('--mag-y');
        };
        btn.addEventListener('pointermove', onMove);
        btn.addEventListener('pointerleave', onLeave);
        cleanups.push(() => {
          onLeave();
          btn.removeEventListener('pointermove', onMove);
          btn.removeEventListener('pointerleave', onLeave);
        });
      }
    }

    function clearMotion() {
      cancelAnimationFrame(rafId);
      cancelAnimationFrame(pointerRaf);
      rafId = 0;
      pointerRaf = 0;
      root.classList.remove('motion-ready');
      progressBar?.style.removeProperty('--scroll-progress');
      if (hero) {
        [
          '--hero-shift',
          '--hero-scale',
          '--hero-exit-y',
          '--hero-exit-opacity',
          '--hero-glow',
          '--hero-mx',
          '--hero-my',
        ].forEach((p) => hero.style.removeProperty(p));
      }
      journey?.style.removeProperty('--journey-progress');
      for (const el of animTargets()) el.dataset.animState = 'visible';
      for (const card of parallaxCards()) card.style.removeProperty('--card-parallax');
      for (const li of journeyItems()) li.classList.remove('is-lit');
      cleanups.splice(0).forEach((fn) => fn());
    }

    function configure() {
      if (preference.matches) {
        clearMotion();
        return;
      }
      root.classList.add('motion-ready');
      attachMagnetic();
      updateFrame();
    }

    preference.addEventListener('change', configure);
    finePointer.addEventListener('change', attachMagnetic);
    window.addEventListener('scroll', scheduleUpdate, { passive: true });
    window.addEventListener('resize', scheduleUpdate);
    window.addEventListener('hashchange', () => setTimeout(scheduleUpdate, 60));

    // Re-sync when switching Gallery/Index or Spotlight tabs (DOM mutation)
    const mo = new MutationObserver(() => scheduleUpdate());
    const mainEl = document.querySelector('main');
    if (mainEl) mo.observe(mainEl, { childList: true, subtree: true });

    configure();
    // Double-run after fonts/images settle
    const settleTimer = setTimeout(scheduleUpdate, 250);
    hero?.addEventListener('pointermove', handleHeroPointer);

    return () => {
      clearTimeout(settleTimer);
      mo.disconnect();
      preference.removeEventListener('change', configure);
      finePointer.removeEventListener('change', attachMagnetic);
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      hero?.removeEventListener('pointermove', handleHeroPointer);
      clearMotion();
    };
  }, []);

  return null;
}
