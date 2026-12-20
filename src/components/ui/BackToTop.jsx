import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import useReducedMotion from '../../hooks/useReducedMotion';
import { scrollToTop } from '../../utils/scroll';

export default function BackToTop() {
  const marker = useRef(null);
  const [visible, setVisible] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      setVisible(!entry.isIntersecting && entry.boundingClientRect.top < 0);
    });
    observer.observe(marker.current);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <span ref={marker} aria-hidden="true" className="pointer-events-none absolute left-0 top-0 h-150 w-px" />
      <AnimatePresence>
        {visible && (
          <motion.button
            type="button"
            initial={reducedMotion ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: reducedMotion ? 0 : 8 }}
            transition={{ duration: reducedMotion ? 0 : 0.18 }}
            onClick={scrollToTop}
            aria-label="Kembali ke atas"
            className="group fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 w-12 h-12 md:w-14 md:h-14 bg-zinc-900/95 border border-zinc-700/50 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 motion-safe:transition-colors shadow-lg cursor-pointer"
          >
            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="motion-safe:group-hover:-translate-y-1 motion-safe:transition-transform">
              <path d="M12 19V5m-7 7 7-7 7 7" />
            </svg>
          </motion.button>
        )}
      </AnimatePresence>
    </>
  );
}
