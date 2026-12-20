import { useEffect, useRef } from 'react';
import useReducedMotion from './useReducedMotion';

export default function useCardTilt() {
  const cardRef = useRef(null);
  const frameRef = useRef(0);
  const activeRef = useRef(false);
  const pointerRef = useRef({ x: 0, y: 0 });
  const reducedMotion = useReducedMotion();

  const reset = () => {
    cancelAnimationFrame(frameRef.current);
    frameRef.current = 0;
    activeRef.current = false;
    cardRef.current?.removeAttribute('data-tilting');
    window.removeEventListener('scroll', update);
    window.removeEventListener('resize', update);
  };

  function update() {
    if (!activeRef.current || frameRef.current) return;
    frameRef.current = requestAnimationFrame(() => {
      frameRef.current = 0;
      const card = cardRef.current;
      if (!activeRef.current || !card) return;
      // Measure the stable wrapper so the card's own rotation cannot skew its input.
      const bounds = card.parentElement.getBoundingClientRect();
      const { x: pointerX, y: pointerY } = pointerRef.current;
      if (pointerX < bounds.left || pointerX > bounds.right
        || pointerY < bounds.top || pointerY > bounds.bottom) {
        reset();
        return;
      }
      const x = Math.max(-1, Math.min(1, (pointerX - bounds.left) / bounds.width * 2 - 1));
      const y = Math.max(-1, Math.min(1, (pointerY - bounds.top) / bounds.height * 2 - 1));
      card.style.setProperty('--card-rotate-x', `${(-y * 4).toFixed(2)}deg`);
      card.style.setProperty('--card-rotate-y', `${(x * 4).toFixed(2)}deg`);
      card.dataset.tilting = 'true';
    });
  }

  useEffect(() => {
    const pointer = window.matchMedia('(hover: hover) and (pointer: fine)');
    pointer.addEventListener('change', reset);
    return () => {
      pointer.removeEventListener('change', reset);
      reset();
    };
  }, [reducedMotion]);

  const onPointerEnter = (event) => {
    if (reducedMotion || event.pointerType !== 'mouse'
      || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    activeRef.current = true;
    pointerRef.current = { x: event.clientX, y: event.clientY };
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    update();
  };

  const onPointerMove = (event) => {
    if (!activeRef.current || event.pointerType !== 'mouse') return;
    pointerRef.current = { x: event.clientX, y: event.clientY };
    update();
  };

  return {
    ref: cardRef,
    onPointerEnter,
    onPointerMove,
    onPointerLeave: reset,
    onPointerCancel: reset,
    onPointerDown: reset,
    onBlur: reset,
  };
}
