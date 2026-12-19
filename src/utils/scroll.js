export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(element, immediate = false) {
  if (window.portfolioLenis && !prefersReducedMotion()) {
    window.portfolioLenis.scrollTo(element, { offset: -96, immediate });
  } else {
    window.scrollTo({
      top: Math.max(0, element.getBoundingClientRect().top + window.scrollY - 96),
      behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth',
    });
  }
}

export function scrollToTop() {
  if (window.portfolioLenis && !prefersReducedMotion()) {
    window.portfolioLenis.scrollTo(0, { duration: 1.2 });
  } else {
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
  }
}
