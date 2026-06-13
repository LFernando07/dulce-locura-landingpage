import Lenis from 'lenis';

let lenisInstance: Lenis | null = null;

/**
 * Get the current Lenis instance (e.g., to pause it)
 * @returns The Lenis instance or null if not initialized
 */
export const getLenis = () => lenisInstance;

/**
 * Set the Lenis instance (called by SmoothScroll component)
 */
export const setLenis = (instance: Lenis | null) => {
  lenisInstance = instance;
};
