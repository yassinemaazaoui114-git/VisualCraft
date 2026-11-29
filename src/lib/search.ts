import { categoryById, sections, techniques, type Technique } from '../data';

const STOP = new Set(
  'a an the and or of to in on at for with by is are it its this that when where what which like thing things something some my me i want how make effect does do look looks kind sort way so be as from into one its'.split(' '),
);

/** Everyday phrasing mapped to the vocabulary used in the library. */
const SYNONYMS: Record<string, string[]> = {
  appear: ['reveal', 'fade', 'entrance', 'enter', 'in'],
  appears: ['reveal', 'fade', 'entrance'],
  disappear: ['fade', 'out', 'exit'],
  after: ['stagger', 'sequence'],
  another: ['stagger', 'sequence'],
  sequence: ['stagger', 'cascade', 'sequential'],
  bounce: ['spring', 'elastic', 'overshoot'],
  bouncy: ['spring', 'elastic'],
  blur: ['blur', 'frosted', 'glass', 'backdrop'],
  blurry: ['blur', 'frosted', 'glass'],
  glass: ['glassmorphism', 'frosted'],
  shake: ['handheld', 'shaky'],
  shaky: ['handheld'],
  zoom: ['zoom', 'push', 'dolly', 'scale'],
  closer: ['push', 'dolly', 'zoom'],
  mouse: ['cursor', 'hover', 'pointer'],
  pointer: ['cursor', 'hover'],
  follow: ['following', 'tracking', 'trail'],
  follows: ['following', 'tracking', 'trail'],
  popup: ['modal', 'dialog'],
  window: ['modal', 'dialog'],
  menu: ['dropdown', 'navigation', 'sidebar'],
  scroll: ['scroll', 'scrolling', 'parallax', 'sticky'],
  scrolling: ['scroll', 'parallax', 'sticky'],
  depth: ['parallax', 'dolly', 'layers'],
  layers: ['parallax', 'overlapping', 'masking'],
  slow: ['slow', 'motion', 'ramp'],
  fast: ['speed', 'ramp', 'whip'],
  speed: ['ramp', 'remapping', 'slow'],
  sound: ['audio', 'j-cut', 'l-cut'],
  audio: ['sound', 'j-cut', 'l-cut'],
  old: ['grain', 'film', 'vintage'],
  vintage: ['grain', 'film', 'leaks'],
  texture: ['noise', 'grain'],
  black: ['fade', 'dip'],
  rotate: ['orbit', 'tilt', 'dutch'],
  around: ['orbit', 'arc'],
  shape: ['morph', 'morphing', 'mask'],
  text: ['typography', 'text', 'reveal', 'title'],
  words: ['typography', 'text'],
  title: ['text', 'reveal', 'lower'],
  tiles: ['bento', 'grid'],
  grid: ['bento', 'masonry', 'dashboard'],
  glow: ['glow', 'halo', 'neon'],
  light: ['glow', 'leaks', 'luma'],
  colors: ['gradient', 'blend', 'chromatic'],
  broken: ['glitch'],
  distorted: ['glitch', 'chromatic'],
  together: ['split', 'blend'],
  side: ['split', 'sidebar', 'slide'],
};

const norm = (s: string) => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');

function stem(w: string) {
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  return w;
}

const tokenize = (s: string) =>
  norm(s)
    .split(/[^a-z0-9-]+/)
    .filter(Boolean);

interface Field {
  text: string;
  tokens: Set<string>;
  weight: number;
  label?: string;
}

interface IndexEntry {
  t: Technique;
  fields: Field[];
}

function field(text: string, weight: number, label?: string): Field {
  return { text: norm(text), tokens: new Set(tokenize(text).map(stem)), weight, label };
}

const index: IndexEntry[] = techniques.map((t) => ({
  t,
  fields: [
    field(t.name, 10),
    ...(t.aliases ?? []).map((a) => field(a, 8, a)),
    ...(t.keywords ?? []).map((k) => field(k, 6)),
    field(categoryById[t.category].name, 3),
    field(sections[t.section].name, 1),
    field(t.summary, 2),
    field(t.explanation, 1),
  ],
}));

export interface SearchResult {
  technique: Technique;
  score: number;
  /** The alias or phrase that matched, shown as "also called…" */
  matched?: string;
}

export function search(query: string, limit = 50): SearchResult[] {
  const q = norm(query).trim();
  if (!q) return [];
  const words = tokenize(q).filter((w) => !STOP.has(w));
  const terms = words.map(stem);
  const expanded = new Set<string>();
  words.forEach((w) => (SYNONYMS[w] ?? SYNONYMS[stem(w)] ?? []).forEach((s) => expanded.add(stem(s))));
  terms.forEach((t) => expanded.delete(t));

  const results: SearchResult[] = [];
  for (const { t, fields } of index) {
    let score = 0;
    let matched: string | undefined;
    let bestLabelScore = 0;
    for (const f of fields) {
      let s = 0;
      // Whole phrase match is the strongest signal.
      if (q.length > 2 && f.text.includes(q)) s += f.weight * 3;
      if (f.text.startsWith(q)) s += f.weight * 2;
      for (const term of terms) {
        if (f.tokens.has(term)) s += f.weight;
        else if (term.length > 2 && [...f.tokens].some((tok) => tok.startsWith(term))) s += f.weight * 0.6;
      }
      for (const term of expanded) if (f.tokens.has(term)) s += f.weight * 0.35;
      score += s;
      if (f.label && s > bestLabelScore) {
        bestLabelScore = s;
        matched = f.label;
      }
    }
    // Reward results that cover more of the query words.
    const covered = terms.filter((term) => fields.some((f) => [...f.tokens].some((tok) => tok.startsWith(term)))).length;
    if (terms.length > 1) score *= 0.5 + covered / terms.length;
    if (score > 1.5) results.push({ technique: t, score, matched: bestLabelScore > 4 ? matched : undefined });
  }
  return results.sort((a, b) => b.score - a.score).slice(0, limit);
}
