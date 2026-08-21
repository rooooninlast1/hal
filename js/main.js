/**
 * Main Application Initializer
 */
import { initNav } from './nav.js';
import { initPageTransition } from './page-transition.js';

export function initPage() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Register GSAP plugins
  if (window.gsap && window.ScrollTrigger) {
    window.gsap.registerPlugin(window.ScrollTrigger);
  }

  // Initialize Lenis Smooth Scrolling
  let lenis = null;
  if (!isReducedMotion && window.Lenis && window.gsap) {
    lenis = new window.Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });

    if (window.ScrollTrigger) {
      lenis.on('scroll', window.ScrollTrigger.update);
    }

    window.gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
  }

  // Initialize Navigation and Page Transitions
  initNav();
  initPageTransition();

  // Page Entry Animation
  const panel = document.querySelector('.page-transition__panel');
  if (panel && window.gsap && !isReducedMotion) {
    window.gsap.fromTo(panel,
      { y: '0%' },
      {
        y: '-100%',
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          window.gsap.set(panel, { y: '100%' });
        }
      }
    );
  }

  return { lenis };
}
