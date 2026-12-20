import sharp from 'sharp';
import { mkdir, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import { projects } from '../src/data/projects.js';

const output = resolve('public/assets/images/optimized');
await mkdir(output, { recursive: true });
let originalBytes = 0;
let responsiveBytes = 0;

for (const project of projects) {
  const source = resolve('public', project.image.slice(1));
  originalBytes += (await stat(source)).size;
  for (const width of [480, 768, 1080]) {
    const destination = resolve(output, `project-${project.id}-${width}.webp`);
    await sharp(source).rotate().resize({ width }).webp({ quality: 78, effort: 5 }).toFile(destination);
    if (width === 768) responsiveBytes += (await stat(destination)).size;
  }
}

for (const width of [144, 288]) {
  await sharp('public/assets/images/me.webp').rotate().resize({ width })
    .webp({ quality: 85, effort: 5 }).toFile(resolve(output, `portrait-${width}.webp`));
}
console.log(`Responsive project images: ${Math.round(originalBytes / 1024)} KB originals → ${Math.round(responsiveBytes / 1024)} KB at 768px. Originals preserved.`);
