/**
 * Main Application Initializer
 */
import { gsap, ScrollTrigger, Lenis } from './vendor/index.js';
import { initNav } from './nav.js';
import { initPageTransition } from './page-transition.js';

export function initPage() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Register GSAP plugins
  if (gsap && ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  // Initialize Lenis Smooth Scrolling
  let lenis = null;
  if (!isReducedMotion && Lenis && gsap) {
    lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true
    });

    if (ScrollTrigger) {
      lenis.on('scroll', ScrollTrigger.update);
    }

    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
  }

  // Initialize Navigation and Page Transitions
  initNav();
  initPageTransition();

  // Page Entry Animation
  const panel = document.querySelector('.page-transition__panel');
  if (panel && gsap && !isReducedMotion) {
    gsap.fromTo(panel,
      { y: '0%' },
      {
        y: '-100%',
        duration: 0.5,
        ease: 'power2.inOut',
        onComplete: () => {
          gsap.set(panel, { y: '100%' });
        }
      }
    );
  } else if (panel) {
    panel.style.transform = 'translateY(100%)';
  }

  return { lenis };
}
