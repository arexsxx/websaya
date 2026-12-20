export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(element, immediate = false) {
  window.scrollTo({
    top: Math.max(0, element.getBoundingClientRect().top + window.scrollY - 96),
    behavior: immediate || prefersReducedMotion() ? 'instant' : 'smooth',
  });
}

export function scrollToTop() {
  window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'instant' : 'smooth' });
}
