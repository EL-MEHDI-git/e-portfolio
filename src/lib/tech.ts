// Tech-stack logos (src/assets/tech/*.svg), inlined as raw SVG so they follow the theme (fill="currentColor").

const logos = import.meta.glob<string>('../assets/tech/*.svg', { query: '?raw', import: 'default', eager: true });

/** Tag names that don't match a file name directly. */
const aliases: Record<string, string> = {
  chromadb: 'chroma',
  amazonwebservices: 'aws',
};

/** Logo key for a tech name ("ChromaDB" -> "chroma"), or undefined if there is no logo for it. */
export function techKey(name: string): string | undefined {
  const k = name.toLowerCase().replace(/[^a-z0-9]/g, '');
  const key = aliases[k] ?? k;
  return logos[`../assets/tech/${key}.svg`] ? key : undefined;
}

/** The logo's SVG markup with extra attributes on the root <svg> (class, width, x, ...). */
export function techSvg(key: string, attrs = ''): string {
  const svg = logos[`../assets/tech/${key}.svg`];
  if (!svg) return '';
  return svg.replace('<svg ', `<svg ${attrs} aria-hidden="true" focusable="false" `);
}
