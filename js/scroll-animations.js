/**
 * Scroll Animations Module
 */
import { gsap, ScrollTrigger } from './vendor/index.js';

export function initScrollAnimations() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion || !gsap || !ScrollTrigger) return;

  // Animate fade-up elements
  const fadeUpElements = gsap.utils.toArray('.anim-fade-up');
  fadeUpElements.forEach((el) => {
    // If element is in a staggered container, container handles it
    if (el.closest('[data-stagger]')) return;

    gsap.fromTo(el,
      { opacity: 0, y: 40 },
      {
        opacity: 1,
        y: 0,
        duration: 0.85,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Animate fade-in elements
  const fadeInElements = gsap.utils.toArray('.anim-fade-in');
  fadeInElements.forEach((el) => {
    if (el.closest('[data-stagger]')) return;

    gsap.fromTo(el,
      { opacity: 0 },
      {
        opacity: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Animate scale-up elements
  const scaleUpElements = gsap.utils.toArray('.anim-scale-up');
  scaleUpElements.forEach((el) => {
    gsap.fromTo(el,
      { opacity: 0, scale: 0.95 },
      {
        opacity: 1,
        scale: 1,
        duration: 0.9,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        }
      }
    );
  });

  // Staggered containers
  const staggerContainers = gsap.utils.toArray('[data-stagger]');
  staggerContainers.forEach((container) => {
    const children = container.querySelectorAll('.anim-fade-up, .card, .team-card, .service-card, .process__step, .stat');
    if (!children.length) return;

    gsap.fromTo(children,
      { opacity: 0, y: 35 },
      {
        opacity: 1,
        y: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 85%',
          once: true
        }
      }
    );
  });

  // Stats Counters
  const countElements = gsap.utils.toArray('[data-count]');
  countElements.forEach((el) => {
    const targetValue = parseInt(el.getAttribute('data-count'), 10);
    const suffix = el.getAttribute('data-suffix') || '';
    if (isNaN(targetValue)) return;

    const counter = { val: 0 };
    gsap.to(counter, {
      val: targetValue,
      duration: 2,
      ease: 'power2.out',
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        once: true
      },
      onUpdate: () => {
        el.textContent = `${Math.floor(counter.val)}${suffix}`;
      }
    });
  });
}
