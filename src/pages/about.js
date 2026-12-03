import { site, PREVIEW } from '../lib/context.js';
import { page, seoTitle, pendingBadge, esc } from '../lib/layout.js';
import { pageHero, ctaBand, img, button, breadcrumbs, breadcrumbSchema, businessSchema, sectionHeading } from '../lib/components.js';
import { icons } from '../lib/icons.js';

const paras = (v) => (Array.isArray(v) ? v : v ? [v] : []).map((t) => `<p>${esc(t)}</p>`).join('');

const ownerSection = () => {
  const o = site.owner || {};
  const facts = [];
  if (site.yearsExperience) facts.push(`<li><strong>${esc(site.yearsExperience)}+ years</strong> of experience</li>`);
  (site.qualifications || []).forEach((q) => facts.push(`<li>${esc(q)}</li>`));
  if (site.insurance) facts.push(`<li>${esc(site.insurance)}</li>`);
  const hasContent = site.ownerName || o.businessHistory || o.whyStarted || o.communityConnections || facts.length;
  if (hasContent) {
    return `
    <section class="section section--paper" aria-labelledby="owner-heading">
      <div class="container owner">
        ${o.photo ? `<div class="owner__photo">${img({ src: o.photo, alt: o.photoAlt || site.ownerName || '', width: 800, height: 1000 })}</div>` : ''}
        <div class="owner__text">
          <p class="eyebrow">Meet the owner</p>
          <h2 id="owner-heading">${site.ownerName ? esc(site.ownerName) : 'Meet the owner'}</h2>
          ${paras(o.businessHistory)}${paras(o.whyStarted)}${paras(o.communityConnections)}
          ${facts.length ? `<ul class="owner__facts">${facts.join('')}</ul>` : ''}
        </div>
      </div>
    </section>`;
  }
  if (!PREVIEW) return '';
  const slots = ['Owner’s name', 'Owner’s photograph', 'Business history', 'Years of experience', 'Why the business was started', 'Qualifications and training', 'Community connections'];
  return `
    <section class="section section--paper" aria-labelledby="owner-heading">
      <div class="container owner owner--pending">
        <div class="photo-slot owner__photo">${icons.expand({ size: 28 })}<p>Owner’s photograph</p></div>
        <div class="owner__text">
          <p class="eyebrow">Meet the owner</p>
          <h2 id="owner-heading">Meet the owner</h2>
          ${pendingBadge('This section is hidden on the live site until the owner’s details are confirmed')}
          <p>This space is reserved for the owner’s own story. It will include:</p>
          <ul class="owner__slots">${slots.map((s) => `<li>${s}</li>`).join('')}</ul>
        </div>
      </div>
    </section>`;
};

const values = [
  ['shield', 'Safety', 'Careful planning and attention to the people, buildings and surroundings near every job.'],
  ['home', 'Respect for your property', 'We treat your home, yard and landscape the way we’d want our own treated.'],
  ['chat', 'Communication', 'Clear, straightforward conversations about your project from the first call to the final cleanup.'],
  ['medal', 'Pride in our work', 'We take pride in every job, big or small, and in leaving your property ready for what’s next.'],
];

export default {
  path: '/about/',
  render: () => {
    const crumbs = [['Home', '/'], ['About', '/about/']];
    return page({
      path: '/about/',
      active: 'about',
      title: seoTitle('About Us'),
      description:
        'Good people. Hard work. Care for your property. Learn about Provost Tree Service and what matters to us on every tree and hedge job.',
      schema: [businessSchema(), breadcrumbSchema(crumbs)],
      body: `
      ${pageHero({ eyebrow: 'About us', title: 'Good people. Hard work. Care for your property.' })}
      ${breadcrumbs(crumbs)}
      <section class="section" aria-label="Our approach">
        <div class="container container--narrow prose about-intro">
          <p class="lead">At Provost Tree Service, we believe in doing good work, treating people fairly and taking pride in every job.</p>
          <p>We understand that hiring someone to work on your trees and hedges is an important decision. You’re trusting someone with your property, your outdoor space and, in many cases, the surroundings of your home.</p>
          <p class="about-intro__pull">That’s a responsibility we take seriously.</p>
        </div>
      </section>
      ${ownerSection()}
      <section class="section values" aria-labelledby="values-heading">
        <div class="container">
          ${sectionHeading('What matters to us', { id: 'values-heading' })}
          <ul class="values__grid">
            ${values.map(([icon, h, t]) => `<li class="value">${icons[icon]({ size: 40, cls: 'value__icon' })}<h3>${h}</h3><p>${t}</p></li>`).join('')}
          </ul>
          <p class="values__cta">${button('/contact/', 'Request a Quote', { arrow: true, cls: 'btn--lg' })}</p>
        </div>
      </section>
      ${ctaBand()}`,
    });
  },
};
