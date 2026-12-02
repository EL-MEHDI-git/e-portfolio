const fmt = new Intl.DateTimeFormat('fr-FR', { month: 'short', year: 'numeric' });

/** "2025-01" -> "janv. 2025" */
export function formatMonth(ym: string): string {
  const [y, m] = ym.split('-').map(Number);
  return fmt.format(new Date(y, m - 1, 1));
}

export function formatRange(start: string, end?: string): string {
  return `${formatMonth(start)} — ${end ? formatMonth(end) : 'Présent'}`;
}
