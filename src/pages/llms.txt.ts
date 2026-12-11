import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { strings } from '../i18n/util';
import { site as studio } from '../data/site';

// /llms.txt (llmstxt.org): the site in plain Markdown for language models, built from the same
// content as the pages, so it never says more than the site does.
export const GET: APIRoute = async ({ site }) => {
  const s = strings.en;
  const url = (p: string) => new URL(p, site).href;
  const all = (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
  const areas = Object.entries(s.work.areas) as [keyof typeof s.work.areas, string][];
  const line = (p: (typeof all)[number]) => {
    const d = p.data;
    const live = d.live ? ` Live: ${d.live}` : '';
    return `- [${d.title.en}](${url(`/work/${p.id}/`)}): ${d.summary.en} Status: ${d.status.en}.${live}`;
  };
  const text = [
    '# POLYTONIK',
    '',
    `> ${s.meta.description}`,
    '',
    `Every project below has its own page in English and in Greek (the Greek page is the same address under /el/). Contact: ${studio.email}.`,
    '',
    '## Services',
    '',
    `- [${s.services.web.title}](${url('/websites/')}): ${s.services.web.description}`,
    `- [${s.services.ai.title}](${url('/ai-apps/')}): ${s.services.ai.description}`,
    `- [${s.services.science.title}](${url('/research/')}): ${s.services.science.description}`,
    `- [${s.contact.page.title}](${url('/contact/')}): ${s.contact.page.description}`,
    '',
    ...areas.flatMap(([key, name]) => {
      const list = all.filter((p) => p.data.area === key);
      return list.length ? [`## ${name}`, '', ...list.map(line), ''] : [];
    }),
    '## Optional',
    '',
    `- [Τι φτιάχνει το POLYTONIK](${url('/el/stoudio-logismikou/')}): the studio's work described in Greek.`,
    `- [Sitemap](${url('/sitemap.xml')}): every page in both languages.`,
    '',
  ].join('\n');
  return new Response(text, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
