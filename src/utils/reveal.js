const callbacks = new Map();
let observer;

export function observeReveal(element, reveal) {
  if (!("IntersectionObserver" in window)) {
    reveal();
    return () => {};
  }

  const stop = () => {
    observer?.unobserve(element);
    callbacks.delete(element);
    if (!callbacks.size) {
      observer?.disconnect();
      observer = undefined;
    }
  };

  observer ??= new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      callbacks.get(entry.target)?.();
    }
  }, { rootMargin: "0px 0px -48px 0px" });

  callbacks.set(element, () => {
    stop();
    reveal();
  });
  observer.observe(element);
  return stop;
}
