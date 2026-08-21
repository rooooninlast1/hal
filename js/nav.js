/**
 * Navigation Module
 */
export function initNav() {
  const nav = document.querySelector('.site-nav');
  const hamburger = document.querySelector('.site-nav__hamburger');
  const mobileMenu = document.querySelector('.mobile-menu');

  if (nav) {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        nav.classList.add('site-nav--scrolled');
      } else {
        nav.classList.remove('site-nav--scrolled');
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
  }

  if (hamburger && mobileMenu) {
    let isOpen = false;

    const toggleMenu = (forceState) => {
      isOpen = forceState !== undefined ? forceState : !isOpen;
      hamburger.classList.toggle('is-active', isOpen);
      mobileMenu.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', isOpen.toString());
      document.body.style.overflow = isOpen ? 'hidden' : '';
    };

    hamburger.addEventListener('click', () => toggleMenu());

    // Close mobile menu when clicking a link inside it
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
      link.addEventListener('click', () => {
        toggleMenu(false);
      });
    });

    // Close on Escape key
    window.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && isOpen) {
        toggleMenu(false);
      }
    });
  }
}
