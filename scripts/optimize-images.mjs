// One-off image pipeline: raw sources in assets-src/ -> web-ready AVIF/WebP in public/images/.
// Run with `npm run images`. Sources are kept out of the build path on purpose.
import sharp from 'sharp';
import { readdir, mkdir } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve(import.meta.dirname, '..');
const src = path.join(root, 'assets-src');
const out = path.join(root, 'public/images');

async function emit(input, base, widths, { avif = 55, webp = 78 } = {}) {
  for (const w of widths) {
    const pipe = input.clone().resize({ width: w, withoutEnlargement: true });
    await pipe.clone().avif({ quality: avif, effort: 6 }).toFile(`${base}-${w}.avif`);
    await pipe.clone().webp({ quality: webp, effort: 6 }).toFile(`${base}-${w}.webp`);
  }
}

await mkdir(path.join(out, 'work'), { recursive: true });

// Portrait: crop to 4:5 head-and-shoulders, keeping the studio watermark out of frame.
const portrait = sharp(path.join(src, 'portrait.jpg')).extract({ left: 0, top: 560, width: 3264, height: 4080 });
await emit(portrait, path.join(out, 'me'), [720, 1200]);

// OG image source: square-ish crop around the face.
await sharp(path.join(src, 'portrait.jpg')).extract({ left: 300, top: 900, width: 2664, height: 2664 }).resize(630, 630).jpeg({ quality: 82 }).toFile(path.join(root, 'assets-src/og-face.jpg'));

// Some source screenshots were taken with the browser's tab strip and URL bar in frame.
// Crop that chrome off (fraction of image width, measured per file) so only the product shows.
const chromeTop = { iddera: 0.047, mil: 0.042, udux: 0.048, payments: 0.021, crypto: 0.025 };

// Work screenshots: trim to 16:10 from the top so every frame shares one aspect.
for (const file of await readdir(path.join(src, 'work'))) {
  if (!/\.(png|jpe?g)$/i.test(file)) continue;
  const name = file.replace(/\.[^.]+$/, '');
  const img = sharp(path.join(src, 'work', file));
  const { width, height } = await img.metadata();
  const top = Math.round(width * (chromeTop[name] ?? 0));
  const h = Math.min(height - top, Math.round(width / 1.6));
  await emit(img.extract({ left: 0, top, width, height: h }), path.join(out, 'work', name), [800, 1600]);
  console.log('work', name, `${width}x${height}`);
}
console.log('done');
