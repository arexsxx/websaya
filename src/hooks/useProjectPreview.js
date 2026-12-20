import { useEffect, useRef, useState } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';
import useReducedMotion from './useReducedMotion';

const pointerQuery = '(min-width: 1024px) and (hover: hover) and (pointer: fine)';
const reducedQuery = '(prefers-reduced-motion: reduce)';
const width = 280;
const height = width * 10 / 16;
const inset = 16;
const gap = 24;

export default function useProjectPreview() {
  const [project, setProject] = useState(null);
  const activeProject = useRef(null);
  const reducedMotion = useReducedMotion();
  const targetX = useMotionValue(0);
  const targetY = useMotionValue(0);
  const x = useSpring(targetX, { stiffness: 280, damping: 32, mass: 0.6 });
  const y = useSpring(targetY, { stiffness: 280, damping: 32, mass: 0.6 });

  const hide = () => {
    if (!activeProject.current) return;
    activeProject.current = null;
    setProject(null);
  };

  useEffect(() => {
    const dismiss = () => {
      if (!activeProject.current) return;
      activeProject.current = null;
      setProject(null);
    };
    const pointer = window.matchMedia(pointerQuery);
    const reduced = window.matchMedia(reducedQuery);
    const handleEscape = (event) => {
      if (event.key === 'Escape') dismiss();
    };
    window.addEventListener('scroll', dismiss, { passive: true });
    window.addEventListener('resize', dismiss);
    window.addEventListener('blur', dismiss);
    document.addEventListener('keydown', handleEscape);
    pointer.addEventListener('change', dismiss);
    reduced.addEventListener('change', dismiss);
    return () => {
      window.removeEventListener('scroll', dismiss);
      window.removeEventListener('resize', dismiss);
      window.removeEventListener('blur', dismiss);
      document.removeEventListener('keydown', handleEscape);
      pointer.removeEventListener('change', dismiss);
      reduced.removeEventListener('change', dismiss);
    };
  }, []);

  const show = (event, nextProject) => {
    if (reducedMotion || event.pointerType !== 'mouse' || !window.matchMedia(pointerQuery).matches) {
      hide();
      return;
    }

    const nextX = Math.max(inset, event.clientX + gap + width <= window.innerWidth - inset
      ? event.clientX + gap : event.clientX - width - gap);
    const nextY = Math.max(inset, Math.min(event.clientY - height / 2, window.innerHeight - height - inset));
    targetX.set(nextX);
    targetY.set(nextY);
    // Start beside the pointer; springs only smooth movement after entry.
    if (!activeProject.current) {
      x.jump(nextX);
      y.jump(nextY);
    }
    if (activeProject.current?.link !== nextProject.link) setProject(nextProject);
    activeProject.current = nextProject;
  };

  return { project: reducedMotion ? null : project, x, y, show, hide };
}
