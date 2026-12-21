'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const items = [...document.querySelectorAll('[data-reveal]')];
    const hero = document.querySelector('.hero');
    const journey = document.querySelector('.journey-list');
    let observer;
    let scrollFrame = 0;

    function updateScrollEffects() {
      scrollFrame = 0;
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -bounds.top / bounds.height));
        hero.style.setProperty('--hero-shift', `${progress * 96}px`);
        hero.style.setProperty('--hero-glow', String(progress * 0.72));
      }
      if (journey) {
        const bounds = journey.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight * 0.76 - bounds.top) / bounds.height),
        );
        journey.style.setProperty('--journey-progress', String(progress));
      }
    }

    function scheduleScrollEffects() {
      if (!preference.matches && !scrollFrame) {
        scrollFrame = requestAnimationFrame(updateScrollEffects);
      }
    }

    function clearScrollEffects() {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      hero?.style.removeProperty('--hero-shift');
      hero?.style.removeProperty('--hero-glow');
      journey?.style.removeProperty('--journey-progress');
    }

    function configureReveals() {
      observer?.disconnect();
      for (const item of items) delete item.dataset.motionState;
      if (preference.matches || !('IntersectionObserver' in window)) return;

      observer = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            delete entry.target.dataset.motionState;
            observer.unobserve(entry.target);
          }
        },
        { threshold: 0.04 },
      );

      for (const item of items) {
        if (item.getBoundingClientRect().top < window.innerHeight * 0.96) continue;
        item.dataset.motionState = 'pending';
        observer.observe(item);
      }
    }

    function configureMotion() {
      configureReveals();
      if (preference.matches) clearScrollEffects();
      else scheduleScrollEffects();
    }

    preference.addEventListener('change', configureMotion);
    window.addEventListener('scroll', scheduleScrollEffects, { passive: true });
    window.addEventListener('resize', scheduleScrollEffects);
    configureMotion();

    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configureMotion);
      window.removeEventListener('scroll', scheduleScrollEffects);
      window.removeEventListener('resize', scheduleScrollEffects);
      clearScrollEffects();
      for (const item of items) delete item.dataset.motionState;
    };
  }, []);

  return null;
}
