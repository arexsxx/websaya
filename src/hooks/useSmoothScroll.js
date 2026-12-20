import { useEffect } from 'react';
import Lenis from 'lenis';
import { setSmoothScroller } from '../utils/scroll';

export default function useSmoothScroll() {
  useEffect(() => {
    const enabled = window.matchMedia('(prefers-reduced-motion: no-preference)');
    let instance;
    let detach;
    const update = () => {
      if (enabled.matches && !instance) {
        let multiTouch = false;
        instance = new Lenis({
          autoRaf: true,
          lerp: 0.1,
          smoothWheel: true,
          syncTouch: true,
          syncTouchLerp: 0.1,
          virtualScroll: ({ event }) => {
            if (!event.touches) return true;
            if (event.touches.length > 1) multiTouch = true;
            if (!multiTouch) return true;
            if (event.touches.length === 0) multiTouch = false;
            return false;
          },
          anchors: false,
          prevent: (element) => Boolean(element.closest('[data-lenis-prevent]')),
        });
        detach = setSmoothScroller(instance);
      } else if (!enabled.matches && instance) {
        detach();
        instance.destroy();
        instance = undefined;
      }
    };
    update();
    enabled.addEventListener('change', update);
    return () => {
      enabled.removeEventListener('change', update);
      detach?.();
      instance?.destroy();
    };
  }, []);
}
