'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const items = [...document.querySelectorAll('[data-reveal]')];
    const hero = document.querySelector('.hero');
    const journey = document.querySelector('.journey-list');
    const progressBar = document.querySelector('.scroll-progress');
    let observer;
    let scrollFrame = 0;
    let pointerFrame = 0;

    function updateScrollEffects() {
      scrollFrame = 0;
      const scrollMax = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const docProgress = Math.max(0, Math.min(1, window.scrollY / scrollMax));
      if (progressBar) {
        progressBar.style.setProperty('--scroll-progress', String(docProgress));
      }
      if (hero) {
        const bounds = hero.getBoundingClientRect();
        const progress = Math.max(0, Math.min(1, -bounds.top / Math.max(1, bounds.height)));
        hero.style.setProperty('--hero-shift', `${progress * 92}px`);
        hero.style.setProperty('--hero-glow', String(progress * 0.65));
      }
      if (journey) {
        const bounds = journey.getBoundingClientRect();
        const progress = Math.max(
          0,
          Math.min(1, (window.innerHeight * 0.78 - bounds.top) / Math.max(1, bounds.height)),
        );
        journey.style.setProperty('--journey-progress', String(progress));
      }
    }

    function scheduleScrollEffects() {
      if (!preference.matches && !scrollFrame) {
        scrollFrame = requestAnimationFrame(updateScrollEffects);
      }
    }

    function handleHeroPointer(event) {
      if (!hero || preference.matches || !finePointer.matches) return;
      cancelAnimationFrame(pointerFrame);
      pointerFrame = requestAnimationFrame(() => {
        const rect = hero.getBoundingClientRect();
        const x = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const y = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        hero.style.setProperty('--hero-mx', `${x.toFixed(1)}%`);
        hero.style.setProperty('--hero-my', `${y.toFixed(1)}%`);
      });
    }

    function clearScrollEffects() {
      cancelAnimationFrame(scrollFrame);
      cancelAnimationFrame(pointerFrame);
      scrollFrame = 0;
      pointerFrame = 0;
      progressBar?.style.removeProperty('--scroll-progress');
      hero?.style.removeProperty('--hero-shift');
      hero?.style.removeProperty('--hero-glow');
      hero?.style.removeProperty('--hero-mx');
      hero?.style.removeProperty('--hero-my');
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
    hero?.addEventListener('pointermove', handleHeroPointer);
    configureMotion();

    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configureMotion);
      window.removeEventListener('scroll', scheduleScrollEffects);
      window.removeEventListener('resize', scheduleScrollEffects);
      hero?.removeEventListener('pointermove', handleHeroPointer);
      clearScrollEffects();
      for (const item of items) delete item.dataset.motionState;
    };
  }, []);

  return null;
}
