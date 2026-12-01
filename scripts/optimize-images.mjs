// Generates lightweight WebP copies of everything in public/Renders:
//   public/Renders/thumbs/<file>.webp   — 720px wide, used by gallery cards
//   public/Renders/preview/<file>.webp  — 1920px wide, used by the model modal
// Originals are untouched and still used in fullscreen mode.
// Run after adding new renders:  npm run images
import sharp from 'sharp';
import { readdir, mkdir, stat } from 'node:fs/promises';
import path from 'node:path';

const SRC = path.resolve('public/Renders');
const OUT = [
  { dir: path.join(SRC, 'thumbs'), width: 720, quality: 78 },
  { dir: path.join(SRC, 'preview'), width: 1920, quality: 85 },
];

for (const o of OUT) await mkdir(o.dir, { recursive: true });

const files = (await readdir(SRC)).filter((f) => /\.(png|jpe?g|webp)$/i.test(f));
let made = 0;
for (const file of files) {
  const src = path.join(SRC, file);
  const srcTime = (await stat(src)).mtimeMs;
  for (const o of OUT) {
    const dest = path.join(o.dir, `${file}.webp`);
    try {
      if ((await stat(dest)).mtimeMs >= srcTime) continue; // up to date
    } catch {}
    await sharp(src).resize({ width: o.width, withoutEnlargement: true }).webp({ quality: o.quality }).toFile(dest);
    made++;
  }
  process.stdout.write('.');
}
console.log(`\nDone: ${made} images written for ${files.length} sources.`);
