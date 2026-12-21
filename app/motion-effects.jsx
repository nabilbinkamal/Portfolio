'use client';

import { useEffect } from 'react';

export default function MotionEffects() {
  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const precisePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    const items = [...document.querySelectorAll('[data-reveal]')];
    const cards = [...document.querySelectorAll('[data-tilt]')];
    const hero = document.querySelector('.hero');
    const journey = document.querySelector('.journey-list');
    let observer;
    let scrollFrame = 0;

    function updateScrollEffects() {
      scrollFrame = 0;
      const heroBounds = hero.getBoundingClientRect();
      const journeyBounds = journey.getBoundingClientRect();
      const heroProgress = Math.max(0, Math.min(1, -heroBounds.top / heroBounds.height));
      const journeyProgress = Math.max(0, Math.min(1, (window.innerHeight * 0.74 - journeyBounds.top) / journeyBounds.height));
      hero.style.setProperty('--hero-shift', `${heroProgress * 110}px`);
      hero.style.setProperty('--hero-glow', String(heroProgress * 0.85));
      journey.style.setProperty('--journey-progress', String(journeyProgress));
    }

    function scheduleScrollEffects() {
      if (!preference.matches && !scrollFrame) {
        scrollFrame = requestAnimationFrame(updateScrollEffects);
      }
    }

    function clearScrollEffects() {
      cancelAnimationFrame(scrollFrame);
      scrollFrame = 0;
      hero.style.removeProperty('--hero-shift');
      hero.style.removeProperty('--hero-glow');
      journey.style.removeProperty('--journey-progress');
    }

    function configureReveals() {
      observer?.disconnect();
      for (const item of items) delete item.dataset.motionState;
      if (preference.matches || !('IntersectionObserver' in window)) return;

      observer = new IntersectionObserver((entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          delete entry.target.dataset.motionState;
          observer.unobserve(entry.target);
        }
      }, { threshold: 0.12 });

      for (const item of items) {
        if (item.getBoundingClientRect().top < window.innerHeight) continue;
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

    const detachCardEffects = cards.map((card) => {
      let frame = 0;

      function reset() {
        cancelAnimationFrame(frame);
        frame = 0;
        for (const property of ['--tilt-x', '--tilt-y', '--light-x', '--light-y']) {
          card.style.removeProperty(property);
        }
      }

      function trackPointer(event) {
        if (preference.matches || !precisePointer.matches || event.pointerType === 'touch') return;
        cancelAnimationFrame(frame);
        frame = requestAnimationFrame(() => {
          const bounds = card.parentElement.getBoundingClientRect();
          const x = Math.max(0, Math.min(1, (event.clientX - bounds.left) / bounds.width));
          const y = Math.max(0, Math.min(1, (event.clientY - bounds.top) / bounds.height));
          card.style.setProperty('--tilt-x', `${(0.5 - y) * 13}deg`);
          card.style.setProperty('--tilt-y', `${(x - 0.5) * 13}deg`);
          card.style.setProperty('--light-x', `${x * 100}%`);
          card.style.setProperty('--light-y', `${y * 100}%`);
        });
      }

      card.addEventListener('pointermove', trackPointer);
      card.addEventListener('pointerleave', reset);
      preference.addEventListener('change', reset);
      precisePointer.addEventListener('change', reset);
      return () => {
        reset();
        card.removeEventListener('pointermove', trackPointer);
        card.removeEventListener('pointerleave', reset);
        preference.removeEventListener('change', reset);
        precisePointer.removeEventListener('change', reset);
      };
    });

    return () => {
      observer?.disconnect();
      preference.removeEventListener('change', configureMotion);
      window.removeEventListener('scroll', scheduleScrollEffects);
      window.removeEventListener('resize', scheduleScrollEffects);
      clearScrollEffects();
      for (const item of items) delete item.dataset.motionState;
      for (const detach of detachCardEffects) detach();
    };
  }, []);

  return null;
}
