import { defaultLang, type Lang } from '../i18n';

/** Prefix an internal path with the deploy base (e.g. "/e-portfolio/"). */
export function url(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return `${base}/${path.replace(/^\//, '')}`;
}

/** Same as url(), plus the language prefix ("en/") for non-default languages. */
export function localUrl(lang: Lang, path = ''): string {
  const clean = path.replace(/^\//, '');
  return url(lang === defaultLang ? clean : `${lang}/${clean}`);
}

/** Map the current URL pathname to the same page in `target` language. */
export function switchLangUrl(pathname: string, target: Lang): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  const rest = pathname.startsWith(base) ? pathname.slice(base.length) : pathname;
  const withoutLang = rest.replace(/^\/en(?=\/|$)/, '');
  return localUrl(target, withoutLang);
}
