export function projectImageSources(id) {
  return [480, 768, 1080]
    .map((width) => `/assets/images/optimized/project-${id}-${width}.webp ${width}w`)
    .join(', ');
}

export const projectImageSizes = [
  '(min-width: 1400px) 540px',
  '(min-width: 1280px) calc((100vw - 320px) / 2)',
  '(min-width: 1024px) calc((100vw - 160px) / 2)',
  '(min-width: 768px) calc((100vw - 112px) / 2)',
  '(min-width: 640px) calc((100vw - 88px) / 2)',
  '(min-width: 600px) calc((100vw - 72px) / 2)',
  '(min-width: 375px) calc(100vw - 48px)',
  'calc(100vw - 40px)',
].join(', ');
