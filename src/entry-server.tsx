import { renderToString } from 'react-dom/server';
import { StaticRouter } from 'react-router-dom';
import { MotionConfig } from 'framer-motion';
import { AppContent } from './App';

export function render(pathname: string) {
  return renderToString(
    <MotionConfig reducedMotion="always">
      <StaticRouter location={pathname}>
        <AppContent />
      </StaticRouter>
    </MotionConfig>,
  );
}
