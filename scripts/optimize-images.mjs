// Converts every photo in /photos-original into responsive WebP files in src/assets/images.
// Usage: drop new photos into photos-original/ (keep the same file names to swap), then `npm run images`.
import sharp from 'sharp';
import { readdirSync, mkdirSync } from 'node:fs';
import { join, parse } from 'node:path';

const SRC = 'photos-original';
const OUT = 'src/assets/images';
const WIDTHS = [720, 1600]; // mobile, desktop (never upscaled beyond the original)
mkdirSync(OUT, { recursive: true });

for (const file of readdirSync(SRC)) {
  if (!/\.(jpe?g|png|webp|avif)$/i.test(file)) continue;
  const { name } = parse(file);
  const img = sharp(join(SRC, file));
  const { width = 0 } = await img.metadata();
  for (const w of WIDTHS) {
    const target = Math.min(w, width);
    await sharp(join(SRC, file))
      .resize({ width: target, withoutEnlargement: true })
      .webp({ quality: 82, effort: 5 })
      .toFile(join(OUT, `${name}-${w}.webp`));
  }
  console.log('✓', name, `(${width}px source)`);
}
