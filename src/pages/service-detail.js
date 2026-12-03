import { site, PREVIEW } from '../lib/context.js';
import { page, seoTitle, pendingBadge } from '../lib/layout.js';
import { serviceBySlug } from '../lib/content.js';
import { pageHero, faqSection, faqSchema, ctaBand, img, button, breadcrumbs, breadcrumbSchema, serviceSchema, sectionHeading } from '../lib/components.js';
import { icons } from '../lib/icons.js';

const checklist = (items) =>
  `<ul class="checklist">${items.map((i) => `<li>${icons.check({ size: 22 })}<span>${i}</span></li>`).join('')}</ul>`;

const photoSlot = (text) =>
  PREVIEW
    ? `<div class="photo-slot">${icons.expand({ size: 28 })}<p>${text}</p>${pendingBadge('Awaiting genuine project photos')}</div>`
    : '';

const pages = {
  'tree-removal': {
    topic: 'Tree Removal',
    description:
      'Tree removal with care for your property. Provost Tree Service removes dead, damaged, unstable and unwanted trees. Request a tree removal quote.',
    title: 'Tree removal with care for your property.',
    intro:
      'Whether you have an unwanted tree, a damaged tree or a tree that’s become a concern, Provost Tree Service can help you reclaim your outdoor space.',
    cta: 'Request a Tree Removal Quote',
    body: () => `
      <section class="section" aria-labelledby="when-heading">
        <div class="container split">
          <div>
            <h2 id="when-heading">When might you need a tree removed?</h2>
            ${checklist([
              'Dead or deteriorating trees',
              'Trees damaged by severe weather',
              'Trees showing signs of instability',
              'Trees growing too close to buildings',
              'Trees standing in the way of landscaping or property improvement projects',
              'Unwanted trees taking up valuable space',
            ])}
            <p class="lead-sm">Every tree and property is different. We’ll discuss your concerns, consider the surrounding area and help determine an appropriate approach to your project.</p>
          </div>
          <div class="split__media">${img(serviceBySlug['tree-removal'].feature, { sizes: '(min-width: 960px) 45vw, 100vw' })}</div>
        </div>
      </section>
      <section class="section section--paper" aria-labelledby="stump-heading">
        <div class="container split split--reverse">
          <div>
            <h2 id="stump-heading">What about the stump?</h2>
            <p>Once the tree is removed, stump grinding can help eliminate the remaining obstruction and prepare the space for your next project.</p>
            ${button('/services/stump-grinding/', 'Learn more about stump grinding', { variant: 'outline', arrow: true })}
          </div>
          <div class="split__media">${img(serviceBySlug['stump-grinding'].image, { sizes: '(min-width: 960px) 45vw, 100vw' })}</div>
        </div>
      </section>`,
  },
  'tree-trimming': {
    topic: 'Tree Trimming & Pruning',
    description:
      'Tree trimming and pruning from Provost Tree Service. Manage overgrown branches, improve clearance and maintain the look of your trees.',
    title: 'Give your trees a little room to grow.',
    intro:
      'Tree trimming and pruning can help manage overgrown branches, improve clearance and maintain the appearance of your outdoor space.',
    cta: 'Request a Tree Trimming Quote',
    body: () => `
      <section class="section" aria-labelledby="benefits-heading">
        <div class="container split">
          <div>
            <h2 id="benefits-heading">How trimming and pruning can help</h2>
            ${checklist([
              'Removing dead or damaged branches',
              'Improving clearance around buildings and driveways',
              'Managing overgrown branches',
              'Maintaining the appearance of trees',
              'Addressing problematic branches',
            ])}
          </div>
          <div class="split__media">${img(serviceBySlug['tree-trimming'].feature, { sizes: '(min-width: 960px) 45vw, 100vw' })}</div>
        </div>
      </section>`,
  },
  'hedge-services': {
    topic: 'Hedge Trimming & Removal',
    description:
      'Hedge trimming, overdue hedge cutting and complete hedge removal with stump grinding from Provost Tree Service. Request a hedge service quote.',
    title: 'From a little off the top to a fresh start.',
    intro:
      'Whether your hedges need routine pruning, have become overgrown or need to be removed completely, Provost Tree Service can help.',
    cta: 'Request a Hedge Service Quote',
    body: () => `
      <section class="section" aria-labelledby="hedge-options">
        <div class="container">
          <h2 class="visually-hidden" id="hedge-options">Hedge services</h2>
          <div class="hedge-grid">
            <article class="hedge-card" data-num="01">
              
              ${icons.shears({ size: 40, cls: 'hedge-card__icon' })}
              <h3>Hedge pruning and maintenance</h3>
              <p>Keep your hedges looking neat and well maintained with regular trimming and pruning.</p>
            </article>
            <article class="hedge-card" data-num="02">
              
              ${icons.leaf({ size: 40, cls: 'hedge-card__icon' })}
              <h3>Overdue hedge trimming</h3>
              <p>Has your hedge gotten a little out of hand?</p>
              <p>We can help manage overgrown hedges, improve clearance and restore their shape where possible.</p>
            </article>
            <article class="hedge-card" data-num="03">
              
              ${icons.stump({ size: 40, cls: 'hedge-card__icon' })}
              <h3>Complete hedge removal</h3>
              <p>Whether you’re installing a new fence, updating your landscaping or looking to open up your outdoor space, we offer complete hedge removal and stump grinding.</p>
            </article>
          </div>
        </div>
      </section>
      <section class="section section--paper" aria-labelledby="hedge-closing">
        <div class="container split">
          <div>
            <h2 id="hedge-closing">From seasonal maintenance to a complete transformation, we’re here to help.</h2>
            <p>Tell us about your hedge, how long it is and what you’d like to do with the space. Photos are welcome.</p>
            ${button('/contact/', 'Request a Hedge Service Quote', { arrow: true })}
          </div>
          <div class="split__media">${img(serviceBySlug['hedge-services'].image, { sizes: '(min-width: 960px) 45vw, 100vw' })}</div>
        </div>
      </section>
      ${
        PREVIEW
          ? `<section class="section" aria-labelledby="hedge-photos">
        <div class="container">
          ${sectionHeading('Hedge projects', { id: 'hedge-photos' })}
          <div class="photo-slots">${photoSlot('Before-and-after: hedge trimming')}${photoSlot('Before-and-after: complete hedge removal')}</div>
        </div>
      </section>`
          : ''
      }`,
  },
  'stump-grinding': {
    topic: 'Stump Grinding',
    description:
      'Stump grinding from Provost Tree Service. Remove old tree and hedge stumps, make mowing easier and create space for landscaping.',
    title: 'Don’t let an old stump get in your way.',
    intro:
      'Whether you’ve recently had a tree removed or have an old stump that’s been sitting in your yard for years, Provost Tree Service can help you reclaim your outdoor space.',
    cta: 'Request a Stump Grinding Quote',
    body: () => `
      <section class="section" aria-labelledby="room-heading">
        <div class="container split">
          <div>
            <h2 id="room-heading">Make room for what’s next.</h2>
            ${checklist([
              'Removes visible tree and hedge stumps',
              'Reduces obstacles when mowing',
              'Helps reduce tripping hazards',
              'Creates space for landscaping',
              'Improves the appearance and usability of your property',
            ])}
            <p class="lead-sm">Whether you have one stump or several, get in touch to discuss your project.</p>
          </div>
          <div class="split__media">${img(serviceBySlug['stump-grinding'].feature, { sizes: '(min-width: 960px) 45vw, 100vw' })}</div>
        </div>
      </section>
      ${
        PREVIEW
          ? `<section class="section section--paper" aria-labelledby="stump-photos">
        <div class="container">
          ${sectionHeading('Equipment and completed work', { id: 'stump-photos' })}
          <div class="photo-slots">${photoSlot('Photo of Provost Tree Service’s own stump grinder')}${photoSlot('Before-and-after: stump grinding')}</div>
        </div>
      </section>`
          : ''
      }`,
  },
};

export const serviceDetailPages = Object.entries(pages).map(([slug, p]) => {
  const s = serviceBySlug[slug];
  return {
    path: `/services/${slug}/`,
    serviceKey: s.key,
    render: () => {
      const crumbs = [['Home', '/'], ['Services', '/services/'], [s.name, `/services/${slug}/`]];
      return page({
        path: `/services/${slug}/`,
        active: slug === 'tree-removal' || slug ? 'services' : '',
        title: seoTitle(p.topic),
        description: p.description,
        schema: [serviceSchema(s), faqSchema(slug), breadcrumbSchema(crumbs)].filter(Boolean),
        noindex: !site.services[s.key].confirmed,
        body: `
        ${pageHero({
          eyebrow: s.name,
          title: p.title,
          intro: `<p>${p.intro}</p>${!site.services[s.key].confirmed ? pendingBadge('Proposed service: awaiting client confirmation before publication') : ''}<p class="page-hero__actions">${button('/contact/', p.cta, { arrow: true })}</p>`,
          image: s.image,
        })}
        ${breadcrumbs(crumbs)}
        ${p.body()}
        ${faqSection(slug)}
        ${ctaBand({ label: p.cta })}`,
      });
    },
  };
});
