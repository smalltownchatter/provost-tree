import { site } from '../lib/context.js';
import { page, seoTitle, visibleServices, pendingBadge } from '../lib/layout.js';
import { pageHero, faqSection, faqSchema, ctaBand, img, button, breadcrumbs, breadcrumbSchema, businessSchema } from '../lib/components.js';
import { icons } from '../lib/icons.js';

export default {
  path: '/services/',
  render: () => {
    const svc = visibleServices();
    const rows = svc
      .map(
        (s, i) => `
      <article class="service-row${i % 2 ? ' service-row--flip' : ''}" aria-labelledby="svc-${s.slug}">
        <div class="service-row__media">${img(s.feature, { sizes: '(min-width: 960px) 50vw, 100vw' })}</div>
        <div class="service-row__text">
          <p class="service-row__icon">${icons[s.icon]({ size: 40 })}</p>
          <h2 id="svc-${s.slug}">${s.name}</h2>
          ${!site.services[s.key].confirmed ? pendingBadge('Proposed service: awaiting client confirmation') : ''}
          <p>${s.summary}</p>
          ${button(`/services/${s.slug}/`, s.linkText, { variant: 'outline', arrow: true })}
        </div>
      </article>`
      )
      .join('');
    return page({
      path: '/services/',
      active: 'services',
      title: seoTitle('Tree Services'),
      description:
        'Tree removal, hedge trimming and removal, and stump grinding from Provost Tree Service. Maintain, transform and reclaim your property.',
      schema: [businessSchema(), faqSchema('services'), breadcrumbSchema([['Home', '/'], ['Services', '/services/']])],
      body: `
      ${pageHero({
        eyebrow: 'Our services',
        title: 'Taking care of your trees, hedges and outdoor space.',
        intro:
          '<p>From removing unwanted trees to maintaining overgrown hedges and grinding stubborn stumps, Provost Tree Service helps you maintain, transform and reclaim your property.</p>',
      })}
      ${breadcrumbs([['Home', '/'], ['Services', '/services/']])}
      <section class="section section--tight" aria-label="Services we offer">
        <div class="container service-rows">${rows}</div>
      </section>
      ${faqSection('services')}
      ${ctaBand({
        heading: 'Not sure what service you need?',
        text: 'You don’t need to have all the answers before contacting us. Tell us what you’re dealing with, and we’ll discuss your options together.',
        label: 'Let’s Talk About Your Project',
      })}`,
    });
  },
};
