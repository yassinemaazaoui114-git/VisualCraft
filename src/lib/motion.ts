/** True when the user asked the system for reduced motion. Read once per component. */
export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
