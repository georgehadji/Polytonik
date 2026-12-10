import { describe, it, expect } from 'vitest';
import { readFileSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { parse } from 'yaml';
import { project } from '../src/schema';
import en from '../src/i18n/en';
import el from '../src/i18n/el';
import passages from '../src/data/passages.json';

const list: Record<string, unknown>[] = parse(readFileSync('src/content/projects.yaml', 'utf8'));
const data = list.map(({ id, ...d }) => ({ f: String(id), d: d as any }));

describe('projects', () => {
  it('has content', () => expect(data.length).toBeGreaterThanOrEqual(15));

  it.each(data)('$f matches the schema in both languages', ({ d }) => {
    const r = project.safeParse(d);
    expect(r.success ? [] : r.error.issues.map((i) => `${i.path.join('.')}: ${i.message}`)).toEqual([]);
  });

  it.each(data)('$f images exist', ({ d }) => {
    for (const img of [d.image, ...(d.more ?? [])]) expect(existsSync(`public${img.src}`), img.src).toBe(true);
  });

  it('a public repo flag always has a repo url', () => {
    for (const { f, d } of data) if (d.repoPublic) expect(d.repo, f).toBeTruthy();
  });

  it('ids are unique', () => expect(new Set(data.map(({ f }) => f)).size).toBe(data.length));

  it('has exactly six flagships with unique order', () => {
    expect(data.filter(({ d }) => d.flagship)).toHaveLength(6);
    const orders = data.map(({ d }) => d.order);
    expect(new Set(orders).size).toBe(orders.length);
  });
});

describe('ui strings', () => {
  const keys = (o: object, p = ''): string[] =>
    Object.entries(o).flatMap(([k, v]) => (v && typeof v === 'object' ? keys(v, `${p}${k}.`) : [`${p}${k}`]));
  it('en and el have the same keys', () => expect(keys(el).sort()).toEqual(keys(en).sort()));
});

describe('security header', () => {
  it('allows the inline head script by its hash', () => {
    const [, script] = readFileSync('src/layouts/Layout.astro', 'utf8').match(/<script is:inline>(.*?)<\/script>/s)!;
    const hash = createHash('sha256').update(script).digest('base64');
    expect(readFileSync('public/.htaccess', 'utf8')).toContain(`'sha256-${hash}'`);
  });
});

describe('polytone passages', () => {
  it('each passage gained marks and kept its words', () => {
    for (const p of passages) {
      expect(p.polytonic).not.toEqual(p.text);
      // stripping all diacritics from both sides must give the same letters: Polytone only adds marks
      const bare = (s: string) => s.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
      expect(bare(p.polytonic)).toEqual(bare(p.text));
    }
  });
});
