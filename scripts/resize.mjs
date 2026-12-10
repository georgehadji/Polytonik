// Makes smaller copies of every WebP in public/images (into public/images/w/) so phones can load a
// picture that fits their screen. Runs before dev and build; skips copies that are already up to date.
import sharp from 'sharp';
import { readdirSync, statSync, mkdirSync, writeFileSync, existsSync } from 'node:fs';

const SRC = 'public/images', OUT = 'public/images/w', WIDTHS = [480, 800, 1200];
mkdirSync(OUT, { recursive: true });
const widths = {};
for (const f of readdirSync(SRC).filter((f) => f.endsWith('.webp'))) {
  const src = `${SRC}/${f}`;
  const { width } = await sharp(src).metadata();
  widths[f] = width;
  for (const w of WIDTHS.filter((w) => w < width)) {
    const out = `${OUT}/${f.replace('.webp', `-${w}.webp`)}`;
    if (existsSync(out) && statSync(out).mtimeMs >= statSync(src).mtimeMs) continue;
    await sharp(src).resize({ width: w }).webp({ quality: 65 }).toFile(out);
  }
}
writeFileSync(`${OUT}/widths.json`, JSON.stringify(widths, null, 1));
