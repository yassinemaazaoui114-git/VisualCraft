import type { Category, SectionId } from './types';

export const sections: Record<SectionId, { name: string; short: string; blurb: string }> = {
  frontend: {
    name: 'Frontend Design',
    short: 'Frontend',
    blurb: 'Components, layouts, motion and surface effects for websites and apps. Every plate is working HTML and CSS you can poke at.',
  },
  video: {
    name: 'Video Editing',
    short: 'Video',
    blurb: 'Transitions, camera moves, motion graphics and editing grammar, each shown on a small monitor with its timeline.',
  },
};

export const categories: Category[] = [
  { id: 'components', section: 'frontend', name: 'Components', blurb: 'The building blocks people click, open and type into.' },
  { id: 'layouts', section: 'frontend', name: 'Layouts', blurb: 'How a page arranges its content in space.' },
  { id: 'animation', section: 'frontend', name: 'Animations & Interactions', blurb: 'Movement that explains change or answers a gesture.' },
  { id: 'fe-effects', section: 'frontend', name: 'Visual Effects', blurb: 'Surface treatments: blur, texture, light and masks.' },
  { id: 'transitions', section: 'video', name: 'Transitions', blurb: 'How one shot hands over to the next.' },
  { id: 'camera', section: 'video', name: 'Camera Movements', blurb: 'How the camera travels, turns and breathes.' },
  { id: 'motion-graphics', section: 'video', name: 'Motion Graphics', blurb: 'Animated type, shapes and overlays.' },
  { id: 'editing', section: 'video', name: 'Editing Techniques', blurb: 'The grammar of the timeline: sound, speed and rhythm.' },
  { id: 'video-effects', section: 'video', name: 'Visual Effects', blurb: 'Optical and digital looks layered on footage.' },
];

export const categoryById = Object.fromEntries(categories.map((c) => [c.id, c])) as Record<string, Category>;

export const categoriesFor = (section: SectionId) => categories.filter((c) => c.section === section);
