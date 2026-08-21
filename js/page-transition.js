/**
 * Page Transition Module
 */
import { gsap } from './vendor/index.js';

export function initPageTransition() {
  const isReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (isReducedMotion) return;

  let transitionOverlay = document.querySelector('.page-transition');
  let panel = document.querySelector('.page-transition__panel');

  if (!transitionOverlay) {
    transitionOverlay = document.createElement('div');
    transitionOverlay.className = 'page-transition';
    panel = document.createElement('div');
    panel.className = 'page-transition__panel';
    transitionOverlay.appendChild(panel);
    document.body.appendChild(transitionOverlay);
  }

  // Intercept links with data-transition or internal links
  document.addEventListener('click', (e) => {
    const link = e.target.closest('a');
    if (!link) return;

    const href = link.getAttribute('href');
    if (!href || href.startsWith('#') || href.startsWith('mailto:') || href.startsWith('tel:') || link.target === '_blank') {
      return;
    }

    // Ignore if link is to current page hash or modifier keys pressed
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;

    const currentUrl = new URL(window.location.href);
    const targetUrl = new URL(href, window.location.origin);

    if (targetUrl.origin !== currentUrl.origin) return;
    if (targetUrl.pathname === currentUrl.pathname && targetUrl.search === currentUrl.search) return;

    e.preventDefault();

    if (gsap) {
      gsap.fromTo(panel,
        { y: '100%' }, 
        { 
          y: '0%', 
          duration: 0.45, 
          ease: 'power2.inOut',
          onComplete: () => {
            window.location.href = href;
          }
        }
      );
    } else {
      window.location.href = href;
    }
  });
}
