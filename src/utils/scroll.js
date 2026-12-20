let smoothScroller;

export function setSmoothScroller(instance) {
  smoothScroller = instance;
  return () => {
    if (smoothScroller === instance) smoothScroller = undefined;
  };
}

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

export function scrollToSection(element, immediate = false) {
  scrollToPosition(Math.max(0, element.getBoundingClientRect().top + window.scrollY - 96), immediate);
}

export function scrollToPosition(top, immediate = false) {
  const instant = immediate || prefersReducedMotion();
  if (smoothScroller) {
    smoothScroller.resize();
    smoothScroller.scrollTo(top, { immediate: instant });
    return;
  }
  window.scrollTo({ top, behavior: instant ? 'instant' : 'smooth' });
}

export function scrollToTop() {
  scrollToPosition(0);
}
