import en from './en';
import el from './el';
import { areas } from '../schema';

export type Lang = 'en' | 'el';
export const strings = { en, el };

/** Each work area wears one polytonic mark: the idea of the page. */
export const marks: Record<(typeof areas)[number], { char: string; name: { en: string; el: string } }> = {
  ai: { char: '´', name: { en: 'acute', el: 'οξεία' } },
  apps: { char: '῀', name: { en: 'circumflex', el: 'περισπωμένη' } },
  android: { char: '`', name: { en: 'grave', el: 'βαρεία' } },
  science: { char: '῾', name: { en: 'rough breathing', el: 'δασεία' } },
  web: { char: '᾿', name: { en: 'smooth breathing', el: 'ψιλή' } },
};
export { areas };

/** Path in the given language; `path` is the English path, starting with '/'. */
export const href = (lang: Lang, path = '/') => (lang === 'el' ? `/el${path}` : path);

/** The same page in the other language. */
export const otherLangPath = (lang: Lang, pathname: string) =>
  lang === 'el' ? pathname.replace(/^\/el(?=\/|$)/, '') || '/' : `/el${pathname}`;
