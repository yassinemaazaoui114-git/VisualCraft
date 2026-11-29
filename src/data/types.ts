export type SectionId = 'frontend' | 'video';

export interface Category {
  id: string;
  section: SectionId;
  name: string;
  blurb: string;
}

export interface Technique {
  id: string;
  name: string;
  section: SectionId;
  category: string;
  /** One-line explanation shown on cards. */
  summary: string;
  /** Plain-language explanation for the detail page. */
  explanation: string;
  howItWorks: string;
  whenToUse: string;
  variations: string[];
  related: string[];
  prompt: string;
  /** Other names people use for the same thing. Searchable. */
  aliases?: string[];
  /** Everyday words someone might use to describe it. Searchable. */
  keywords?: string[];
  /** Honest note when the demo is an approximation. */
  limitation?: string;
  /** ISO date the entry was added to the library. */
  added: string;
  featured?: boolean;
}
