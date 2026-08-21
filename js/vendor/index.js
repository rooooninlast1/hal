import gsap from './gsap.min.js';
import ScrollTrigger from './ScrollTrigger.min.js';
import Lenis from './lenis.min.js';

if (typeof window !== 'undefined') {
  window.gsap = window.gsap || gsap;
  window.ScrollTrigger = window.ScrollTrigger || ScrollTrigger;
  window.Lenis = window.Lenis || Lenis;
}

export { gsap, ScrollTrigger, Lenis };
