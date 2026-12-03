import site from '../data/site.js';
import projects from '../data/projects.js';

/**
 * Build context.
 * PREVIEW builds (Netlify deploy previews / branch deploys, or `npm run preview`)
 * show content awaiting confirmation with a visible "Awaiting confirmation" label so it
 * can be reviewed. PRODUCTION builds hide everything that is unconfirmed.
 */
const netlifyContext = process.env.CONTEXT || '';
export const PREVIEW =
  process.env.SHOW_PENDING === '1' ||
  netlifyContext === 'deploy-preview' ||
  netlifyContext === 'branch-deploy';

export const BASE_URL = (site.domain || process.env.URL || '').replace(/\/$/, '');
export const YEAR = new Date().getFullYear();

/** Projects with genuine photographs. */
export const realProjects = projects.filter((p) => p && p.id);
export const hasProjects = realProjects.length > 0;
export const beforeAfterProjects = realProjects.filter((p) => p.before && p.after);

/** Show the Our Work page in menus? Only once genuine projects exist (or in previews). */
export const showWork = hasProjects || PREVIEW;

export const isConfirmed = (key) => Boolean(site.services[key]?.confirmed);
export const showService = (key) => isConfirmed(key) || PREVIEW;

export const region = site.serviceArea?.region || null;
export { site, projects };
