import { site, PREVIEW, beforeAfterProjects, showWork } from '../lib/context.js';
import { page, seoTitle, visibleServices, pendingBadge, esc } from '../lib/layout.js';
import { button, sectionHeading, serviceCard, ctaBand, beforeAfter, businessSchema, img } from '../lib/components.js';
import { icons, evergreenRow, logoTrees } from '../lib/icons.js';

// Phones get a slightly softer layer set on purpose (faster first load on mobile data).
const SIZES = '(min-width: 960px) max(100vw, 1300px), (min-width: 600px) 155vw, 150vw';
const srcset = (name) =>
  [800, 1200, 1920].map((w) => `/assets/images/hero/${name}-${w}.webp ${w}w`).join(', ');
/** Every hero layer shares the same canvas size, so they always line up. */
const layer = (name, cls, { priority = false, deferred = false } = {}) =>
  deferred
    ? `<img class="layer ${cls}" data-srcset="${srcset(name)}" sizes="${SIZES}" width="1920" height="855" alt="" decoding="async">`
    : `<img class="layer ${cls}" src="/assets/images/hero/${name}-1200.webp" srcset="${srcset(name)}" sizes="${SIZES}" width="1920" height="855" alt="" decoding="async"${
        priority ? ' fetchpriority="high"' : ''
      }>`;

const arrowSvg = `<svg class="handnote__arrow" viewBox="0 0 60 70" aria-hidden="true" focusable="false"><path d="M8 4c-4 22 6 44 40 56" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/><path d="M36 62l13-1-6-12" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>`;

const hero = () => `
  <section class="hero" aria-labelledby="hero-title" data-tree-hero data-state="standing">
    <div class="hero__content">
      <div class="container">
        <div class="hero__text">
          <p class="eyebrow">Provost Tree Service</p>
          <h1 id="hero-title">From towering trees to overgrown hedges, we’ve got you covered.</h1>
          <p class="hero__lead">Tree removal, hedge trimming, pruning and stump grinding. Helping you maintain, transform and reclaim your outdoor space.</p>
          <div class="hero__actions">
            ${button('/contact/', 'Request a Quote', { arrow: true, cls: 'btn--lg' })}
            ${button('#services', 'Our Services', { variant: 'outline', cls: 'btn--lg' })}
          </div>
        </div>
      </div>
    </div>
    <div class="hero__scene" data-scene>
      <div class="stage" data-stage>
        ${layer('hero-background', 'layer--bg', { priority: true })}
        ${layer('hero-ground', 'layer--ground', { deferred: true })}
        ${layer('hero-tree-stump', 'layer--stump', { priority: true })}
        ${layer('hero-tree-upper', 'layer--upper', { priority: true })}
        ${layer('hero-foreground', 'layer--fore')}
        <span class="kerf" aria-hidden="true"></span>
        <div class="particles" aria-hidden="true" data-particles></div>
        <div class="tree-ui" data-tree-ui hidden>
          <div class="tree-ui__cut" data-ui-cut>
            <span class="cutline" aria-hidden="true"></span>
            <p class="handnote handnote--cut" aria-hidden="true"><span>Try<br>cutting it<br>down!</span>${arrowSvg}</p>
            <button class="tree-btn" type="button" data-action="cut" aria-label="Animate tree removal">
              ${icons.chainsaw({ size: 30 })}
            </button>
          </div>
          <div class="tree-ui__grind" data-ui-grind hidden>
            <p class="handnote handnote--grind" aria-hidden="true">Let’s get rid of that stump, too!</p>
            <button class="tree-btn tree-btn--label" type="button" data-action="grind">
              ${icons.grinder({ size: 24 })}<span>Grind the stump</span>
            </button>
          </div>
        </div>
      </div>
      <div class="tree-done" data-tree-done hidden>
        <h2 class="tree-done__title" tabindex="-1" data-done-title>We’ll take care of the real thing.</h2>
        <p>From the tallest trees to the stubborn stumps they leave behind, we’re here to help.</p>
        <div class="tree-done__actions">
          ${button('/contact/', 'Request a Quote', { arrow: true })}
          <button class="link-button" type="button" data-action="reset">${icons.sprout({ size: 20 })}Grow it back</button>
        </div>
      </div>
      <p class="visually-hidden" role="status" aria-live="polite" data-tree-status></p>
    </div>
  </section>`;

const servicesSection = () => {
  // Homepage shows the three core services (tree trimming appears once confirmed, on the Services page).
  const core = visibleServices().filter((s) => s.key !== 'treeTrimming');
  return `
  <section class="home-services section section--paper" id="services" aria-labelledby="services-heading">
    <div class="container">
      ${sectionHeading('Our Services', { id: 'services-heading' })}
      <div class="card-grid">${core.map((s) => serviceCard(s)).join('')}</div>
      <p class="home-services__more"><a class="text-link" href="/services/">See all of our services${icons.arrowRight({ size: 18 })}</a></p>
    </div>
  </section>`;
};

const benefits = () => `
  <section class="benefits" aria-labelledby="benefits-heading">
    ${evergreenRow('benefits__trees benefits__trees--left')}
    ${evergreenRow('benefits__trees benefits__trees--right')}
    <div class="container">
      <h2 class="visually-hidden" id="benefits-heading">Why choose Provost Tree Service</h2>
      ${PREVIEW ? `<p class="benefits__pending">${pendingBadge('Proposed brand values: awaiting client approval')}</p>` : ''}
      <ul class="benefits__list">
        <li class="benefit">${icons.shield({ size: 52, cls: 'benefit__icon' })}<div><h3>Safety in Mind</h3><p>Careful planning and consideration for your property and surroundings.</p></div></li>
        <li class="benefit">${icons.leaf({ size: 52, cls: 'benefit__icon' })}<div><h3>Property Focused</h3><p>Respect for your home, yard and landscape.</p></div></li>
        <li class="benefit">${icons.handshake({ size: 52, cls: 'benefit__icon' })}<div><h3>Straightforward Service</h3><p>Clear communication about your project from start to finish.</p></div></li>
      </ul>
    </div>
  </section>`;

const difference = () => {
  const featured = beforeAfterProjects.filter((p) => p.featured);
  const list = (featured.length ? featured : beforeAfterProjects).slice(0, 2);
  if (!list.length) {
    if (!PREVIEW) return ''; // never show fictional projects on the live site
    return `
    <section class="difference section" aria-labelledby="difference-heading">
      <div class="container difference__inner">
        <div class="difference__text">
          ${sectionHeading('See the difference.', { id: 'difference-heading', cls: 'section-heading--left' })}
          <p>Every property is different. Take a look at some of our recent projects and see what a difference the right tree and hedge services can make.</p>
          ${pendingBadge('Hidden on the live site until genuine project photos are added')}
        </div>
        <div class="difference__placeholder">
          <p>Before-and-after comparisons of real Provost Tree Service projects will appear here.</p>
          <p><a class="text-link" href="/dev/components/">Preview the comparison slider${icons.arrowRight({ size: 18 })}</a></p>
        </div>
      </div>
    </section>`;
  }
  return `
  <section class="difference section" aria-labelledby="difference-heading">
    <div class="container difference__inner">
      <div class="difference__text">
        ${sectionHeading('See the difference.', { id: 'difference-heading', cls: 'section-heading--left' })}
        <p>Every property is different. Take a look at some of our recent projects and see what a difference the right tree and hedge services can make.</p>
        ${showWork ? button('/our-work/', 'Explore Our Work', { arrow: true }) : ''}
      </div>
      <div class="difference__media">
        ${list.map((p) => beforeAfter({ before: p.before, after: p.after, label: p.title, id: `home-${p.id}` })).join('')}
      </div>
    </div>
  </section>`;
};

const about = () => {
  const media = site.crewPhoto
    ? `<div class="about-teaser__photo">${img({ ...site.crewPhoto, width: site.crewPhoto.width || 900, height: site.crewPhoto.height || 1100 })}</div>`
    : `<div class="about-teaser__art" aria-hidden="true">
        <img src="/assets/images/decor/wood-cross-section.webp" alt="" width="640" height="640" loading="lazy" decoding="async">
        <span class="about-teaser__mark">${logoTrees()}</span>
      </div>`;
  return `
  <section class="about-teaser section section--paper" aria-labelledby="about-heading">
    <div class="container about-teaser__inner">
      ${media}
      <div class="about-teaser__text">
        <p class="eyebrow">About us</p>
        <h2 id="about-heading">Good work. Strong roots.</h2>
        <p>At Provost Tree Service, we believe in doing good work, treating people fairly and taking pride in every job.</p>
        <p>Whether you’re dealing with an unwanted tree, an overgrown hedge or a stump that’s been in your way for years, we’re here to help you make the most of your outdoor space.</p>
        <p>We believe getting tree work done should be straightforward, with clear communication and care for your property.</p>
        ${!site.crewPhoto ? pendingBadge('Owner or crew photo awaiting client photography') : ''}
        ${button('/about/', 'Get to Know Us', { variant: 'primary', arrow: true })}
      </div>
    </div>
  </section>`;
};

export default {
  path: '/',
  render: () =>
    page({
      path: '/',
      active: 'home',
      title: seoTitle('Tree Removal, Hedge Trimming & Stump Grinding'),
      description:
        'Provost Tree Service offers tree removal, hedge trimming and removal, and stump grinding. Tell us about your project and request a quote.',
      scripts: ['/assets/js/tree-hero.js', ...(beforeAfterProjects.length ? ['/assets/js/before-after.js'] : [])],
      schema: [businessSchema()],
      preload: `<link rel="preload" as="image" imagesrcset="${srcset('hero-tree-upper')}" imagesizes="${SIZES}" fetchpriority="high">`,
      bodyClass: 'page-home',
      body: [hero(), servicesSection(), benefits(), difference(), about(), ctaBand()].join('\n'),
    }),
};
