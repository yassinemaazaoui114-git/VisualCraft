export type SectionId = 'frontend' | 'video';

export interface Category {
  id: string;
  section: SectionId;
  name: string;
  blurb: string;
}

/**
 * One technique entry. What each field holds, its length and its voice are set in
 * DESIGN_STANDARDS.md, "Technique content", and checked by scripts/check-data.mjs.
 * The text fields describe the technique itself; only demoNote and limitation talk about the demo.
 */
export interface Technique {
  id: string;
  name: string;
  section: SectionId;
  category: string;
  /** One sentence for cards: what you see. */
  summary: string;
  /** What it is, in plain language, for the detail page. */
  explanation: string;
  /** The mechanism: how it is built (frontend) or shot and edited (video). */
  howItWorks: string;
  /** Situations it suits, and when to avoid it. */
  whenToUse: string;
  variations: string[];
  related: string[];
  prompt: string;
  /** Other names people use for the same thing. Searchable. */
  aliases?: string[];
  /** Everyday words someone might use to describe it. Searchable. */
  keywords?: string[];
  /** What to watch for or try in this technique's demo. */
  demoNote?: string;
  /** Honest note when the demo is an approximation. */
  limitation?: string;
  /** ISO date the entry was added to the library. */
  added: string;
  featured?: boolean;
}
