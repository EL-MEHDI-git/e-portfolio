import type { Lang } from '../i18n';

const locales: Record<Lang, string> = { fr: 'fr-FR', en: 'en-GB' };
const present: Record<Lang, string> = { fr: 'Présent', en: 'Present' };

/** "2025-01" -> "janv. 2025" / "Jan 2025" */
export function formatMonth(ym: string, lang: Lang): string {
  const [y, m] = ym.split('-').map(Number);
  return new Intl.DateTimeFormat(locales[lang], { month: 'short', year: 'numeric' }).format(new Date(y, m - 1, 1));
}

export function formatRange(start: string, end: string | undefined, lang: Lang): string {
  return `${formatMonth(start, lang)} — ${end ? formatMonth(end, lang) : present[lang]}`;
}
