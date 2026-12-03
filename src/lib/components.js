import { site, BASE_URL, region } from './context.js';
import { faqs } from './content.js';
import { icons, evergreenRow } from './icons.js';
import { esc, visibleServices } from './layout.js';

export const button = (href, label, { variant = 'primary', arrow = false, cls = '', attrs = '' } = {}) =>
  `<a class="btn btn--${variant} ${cls}" href="${href}"${attrs}>${label}${arrow ? icons.arrowRight({ size: 20 }) : ''}</a>`;

export const sectionHeading = (text, { id = '', level = 2, cls = '' } = {}) =>
  `<h${level} class="section-heading ${cls}"${id ? ` id="${id}"` : ''}><span>${text}</span></h${level}>`;

export const img = ({ src, alt = '', width, height }, { cls = '', lazy = true, sizes = '', fetchpriority = '' } = {}) =>
  `<img class="${cls}" src="${src}" alt="${esc(alt)}" width="${width}" height="${height}"${lazy ? ' loading="lazy"' : ''} decoding="async"${
    sizes ? ` sizes="${sizes}"` : ''
  }${fetchpriority ? ` fetchpriority="${fetchpriority}"` : ''}>`;

/** Interior page header band. */
export const pageHero = ({ eyebrow = '', title, intro = '', image = null, id = 'page-title' }) => `
  <section class="page-hero${image ? ' page-hero--image' : ''}" aria-labelledby="${id}">
    ${evergreenRow('page-hero__trees page-hero__trees--left')}
    ${evergreenRow('page-hero__trees page-hero__trees--right')}
    <div class="container page-hero__inner">
      <div class="page-hero__text">
        ${eyebrow ? `<p class="eyebrow eyebrow--light">${eyebrow}</p>` : ''}
        <h1 id="${id}">${title}</h1>
        ${intro ? `<div class="page-hero__intro">${intro}</div>` : ''}
      </div>
      ${image ? `<div class="page-hero__media">${img(image, { lazy: false, fetchpriority: 'high' })}</div>` : ''}
    </div>
  </section>`;

/** Final call-to-action band with wood cross-section, matching the homepage mockup. */
export const ctaBand = ({
  heading = 'Ready to get started?',
  text = 'Tell us about your project. We’d be happy to discuss what you need and provide a quote.',
  label = 'Request a Quote',
  href = '/contact/',
  id = 'cta-heading',
} = {}) => `
  <section class="cta-band" aria-labelledby="${id}">
    <img class="cta-band__wood" src="/assets/images/decor/wood-cross-section.webp" alt="" width="640" height="640" loading="lazy" decoding="async">
    <div class="container cta-band__inner">
      <div class="cta-band__text">
        <h2 id="${id}">${heading}</h2>
        <p>${text}</p>
      </div>
      ${button(href, label, { arrow: true, cls: 'btn--lg' })}
    </div>
  </section>`;

export const faqSection = (pageKey, { heading = 'Frequently asked questions' } = {}) => {
  const items = faqs.filter((f) => f.pages.includes(pageKey));
  if (!items.length) return '';
  return `
  <section class="faq section" aria-labelledby="faq-heading">
    <div class="container container--narrow">
      ${sectionHeading(heading, { id: 'faq-heading' })}
      <div class="faq__list">
        ${items
          .map(
            (f) => `<details class="faq__item">
          <summary><span>${f.q}</span>${icons.plus({ size: 22, cls: 'faq__icon' })}</summary>
          <div class="faq__answer">${f.a}</div>
        </details>`
          )
          .join('')}
      </div>
    </div>
  </section>`;
};

export const faqSchema = (pageKey) => {
  const items = faqs.filter((f) => f.pages.includes(pageKey));
  if (!items.length) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a.replace(/<[^>]+>/g, '') },
    })),
  };
};

export const serviceCard = (s, { headingLevel = 3 } = {}) => `
  <article class="service-card">
    <a class="service-card__media" href="/services/${s.slug}/" tabindex="-1" aria-hidden="true">
      ${img(s.image, { sizes: '(min-width: 960px) 380px, 100vw' })}
    </a>
    <div class="service-card__body">
      <h${headingLevel} class="service-card__title">${icons[s.icon]({ size: 30, cls: 'service-card__icon' })}<span>${s.name}</span></h${headingLevel}>
      <p>${s.cardText}</p>
      <a class="text-link" href="/services/${s.slug}/">${s.linkText}${icons.arrowRight({ size: 18 })}</a>
    </div>
  </article>`;

/** Accessible before/after comparison. Works without JS (shows both images stacked). */
export const beforeAfter = ({ before, after, label = 'Before and after comparison', id }) => `
  <figure class="ba" data-before-after>
    <div class="ba__frame" style="aspect-ratio:${before.width}/${before.height}">
      <img class="ba__img ba__img--after" src="${after.src}" alt="After: ${esc(after.alt)}" width="${after.width}" height="${after.height}" loading="lazy" decoding="async">
      <div class="ba__before" data-ba-before>
        <img class="ba__img" src="${before.src}" alt="Before: ${esc(before.alt)}" width="${before.width}" height="${before.height}" loading="lazy" decoding="async">
      </div>
      <span class="ba__tag ba__tag--before" aria-hidden="true">Before</span>
      <span class="ba__tag ba__tag--after" aria-hidden="true">After</span>
      <div class="ba__handle" aria-hidden="true"><span></span></div>
      <label class="visually-hidden" for="${id}-range">${esc(label)}: drag to reveal more of the before or after photo</label>
      <input class="ba__range" id="${id}-range" type="range" min="0" max="100" value="50" step="1" aria-valuetext="50% before photo shown" data-ba-range>
    </div>
    <figcaption class="ba__caption">
      <span>${esc(label)}</span>
      <span class="ba__views" role="group" aria-label="Choose a view">
        <button type="button" class="ba__view" data-ba-view="before">Before</button>
        <button type="button" class="ba__view" data-ba-view="compare" aria-pressed="true">Compare</button>
        <button type="button" class="ba__view" data-ba-view="after">After</button>
        <button type="button" class="ba__view" data-ba-view="side">Side by side</button>
      </span>
    </figcaption>
  </figure>`;

/** LocalBusiness structured data built only from confirmed fields. */
export const businessSchema = () => {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'LocalBusiness',
    '@id': BASE_URL ? `${BASE_URL}/#business` : '#business',
    name: site.businessName,
    description:
      'Tree removal, hedge trimming and removal, and stump grinding. Helping you maintain, transform and reclaim your outdoor space.',
  };
  if (BASE_URL) {
    data.url = `${BASE_URL}/`;
    data.image = `${BASE_URL}/assets/images/social/og-default.jpg`;
    data.logo = `${BASE_URL}/apple-touch-icon.png`;
  }
  if (site.phone) data.telephone = site.phone;
  if (site.email) data.email = site.email;
  if (site.serviceArea?.communities?.length)
    data.areaServed = site.serviceArea.communities.map((name) => ({ '@type': 'City', name }));
  else if (region) data.areaServed = region;
  const same = [site.facebookUrl, site.googleBusinessProfileUrl].filter(Boolean);
  if (same.length) data.sameAs = same;
  if (site.ownerName) data.founder = { '@type': 'Person', name: site.ownerName };
  data.makesOffer = visibleServices()
    .filter((s) => site.services[s.key].confirmed)
    .map((s) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: s.schemaType } }));
  return data;
};

export const serviceSchema = (s) => {
  const d = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    serviceType: s.schemaType,
    name: s.name,
    description: s.summary,
    provider: { '@type': 'LocalBusiness', name: site.businessName, ...(BASE_URL ? { '@id': `${BASE_URL}/#business` } : {}) },
  };
  if (BASE_URL) d.url = `${BASE_URL}/services/${s.slug}/`;
  if (site.serviceArea?.communities?.length) d.areaServed = site.serviceArea.communities;
  else if (region) d.areaServed = region;
  return d;
};

export const breadcrumbSchema = (items) => ({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, path], i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name,
    ...(BASE_URL ? { item: `${BASE_URL}${path}` } : {}),
  })),
});

export const breadcrumbs = (items) => `
  <nav class="breadcrumbs container" aria-label="Breadcrumb">
    <ol>${items
      .map(([name, path], i) =>
        i === items.length - 1
          ? `<li><span aria-current="page">${name}</span></li>`
          : `<li><a href="${path}">${name}</a></li>`
      )
      .join('')}</ol>
  </nav>`;
