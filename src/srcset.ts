import { readFileSync } from 'node:fs';

// Widths of the originals, written by scripts/resize.mjs; empty if the script has not run.
let widths: Record<string, number> = {};
try { widths = JSON.parse(readFileSync('public/images/w/widths.json', 'utf8')); } catch {}

const SIZES = [480, 800, 1200];

/** srcset for an image in /images/, listing its smaller copies and the original. */
export function srcset(src: string): string | undefined {
  const name = src.split('/').pop() ?? '';
  const full = widths[name];
  if (!src.startsWith('/images/') || !full) return undefined;
  return [...SIZES.filter((w) => w < full).map((w) => `/images/w/${name.replace('.webp', `-${w}.webp`)} ${w}w`), `${src} ${full}w`].join(', ');
}
