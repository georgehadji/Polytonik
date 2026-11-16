// Converts raw screenshots/outputs in .work/raw into web-ready webp in public/images.
import sharp from 'sharp';
import { readdirSync, mkdirSync, copyFileSync } from 'node:fs';
import { extname, basename } from 'node:path';

const src = '.work/raw', dst = 'public/images';
mkdirSync(dst, { recursive: true });
for (const f of readdirSync(src)) {
  const ext = extname(f).toLowerCase(), name = basename(f, ext);
  if (ext === '.svg') { copyFileSync(`${src}/${f}`, `${dst}/${f}`); continue; }
  const img = sharp(`${src}/${f}`);
  const { width, height } = await img.metadata();
  // client-site and UI screenshots: keep the first screen only
  const crop = height > width * 0.75 && /vercel|ui|ktiniatreio|dermatologos|logotherapeia|sac-2026|weebot/.test(name)
    ? img.extract({ left: 0, top: 0, width, height: Math.round(width * 0.625) }) : img;
  const out = await crop.resize({ width: Math.min(width, 1600), withoutEnlargement: true }).webp({ quality: 80 }).toFile(`${dst}/${name}.webp`);
  console.log(name, out.width + 'x' + out.height, Math.round(out.size / 1024) + 'K');
}
