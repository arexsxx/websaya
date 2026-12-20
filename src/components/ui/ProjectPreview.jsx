import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'framer-motion';

export default function ProjectPreview({ project, x, y }) {
  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {project && (
        <motion.div
          key={project.link}
          data-project-preview=""
          aria-hidden="true"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.96 }}
          transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
          style={{ x, y }}
          className="pointer-events-none fixed left-0 top-0 z-40 w-70 aspect-16/10 overflow-hidden rounded-xl border border-blue-300/30 bg-zinc-900 shadow-[0_20px_50px_rgba(0,0,0,0.45)]"
        >
          <img src={project.previewImage || project.image} alt="" width="560" height="350" className="h-full w-full object-cover" decoding="async" />
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
