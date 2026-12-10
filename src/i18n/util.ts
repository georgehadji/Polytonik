import en from './en';
import el from './el';
import { areas } from '../schema';

export type Lang = 'en' | 'el';
export const strings = { en, el };

/** Each work area wears one polytonic mark: the idea of the page. */
export { areas };

/** Path in the given language; `path` is the English path, starting with '/'. */
export const href = (lang: Lang, path = '/') => (lang === 'el' ? `/el${path}` : path);

/** The same page in the other language. */
export const otherLangPath = (lang: Lang, pathname: string) =>
  lang === 'el' ? pathname.replace(/^\/el(?=\/|$)/, '') || '/' : `/el${pathname}`;
