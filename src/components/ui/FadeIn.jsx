import { useEffect, useRef } from 'react';
import useReducedMotion from '../../hooks/useReducedMotion';
import { observeReveal } from '../../utils/reveal';

export default function FadeIn({
  children,
  delay = 0,
  direction = 'up',
  className = '',
  triggerOnLoad = false,
}) {
  const elementRef = useRef(null);
  const completed = useRef(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const element = elementRef.current;
    if (reducedMotion || completed.current || !element.animate) return;
    if (element.getBoundingClientRect().bottom <= 0) {
      completed.current = true;
      return;
    }

    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const distance = finePointer ? 24 : 14;
    const offsets = {
      up: `translateY(${distance}px)`,
      down: `translateY(-${distance}px)`,
      left: `translateX(${distance}px)`,
      right: `translateX(-${distance}px)`,
      none: 'none',
    };
    let animation;
    let stopObserving = () => {};
    const finish = () => {
      completed.current = true;
      element.style.removeProperty('opacity');
      stopObserving();
      animation?.cancel();
    };
    const reveal = () => {
      element.style.removeProperty('opacity');
      animation = element.animate([
        { opacity: 0, transform: offsets[direction] || offsets.up },
        { opacity: 1, transform: 'none' },
      ], {
        duration: finePointer ? 800 : 550,
        delay: Math.min(Math.max(delay, 0), 0.4) * 1000,
        easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        fill: 'both',
      });
      animation.onfinish = finish;
    };

    // Keep server-rendered content readable; only mounted, supported clients animate.
    element.style.opacity = '0';
    element.addEventListener('focusin', finish);
    if (triggerOnLoad) reveal();
    else stopObserving = observeReveal(element, reveal);

    return () => {
      stopObserving();
      element.removeEventListener('focusin', finish);
      if (animation) {
        animation.onfinish = null;
        animation.cancel();
      }
      element.style.removeProperty('opacity');
    };
  }, [delay, direction, reducedMotion, triggerOnLoad]);

  return <div ref={elementRef} className={className}>{children}</div>;
}
