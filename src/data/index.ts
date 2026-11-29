import { frontendTechniques } from './frontend';
import { videoTechniques } from './video';
import type { SectionId, Technique } from './types';

export const techniques: Technique[] = [...frontendTechniques, ...videoTechniques];

export const techniqueById = Object.fromEntries(techniques.map((t) => [t.id, t])) as Record<string, Technique>;

export const techniquesIn = (section: SectionId) => techniques.filter((t) => t.section === section);

export const featured = techniques.filter((t) => t.featured);

export const recentlyAdded = [...techniques].sort((a, b) => b.added.localeCompare(a.added)).slice(0, 6);

export * from './types';
export * from './categories';
