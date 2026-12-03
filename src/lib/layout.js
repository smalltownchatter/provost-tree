import { site, PREVIEW, BASE_URL, YEAR, showWork, showService, region } from './context.js';
import { services } from './content.js';
import { icons, logoTrees } from './icons.js';

export const esc = (s = '') =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

/** Title helper: "Tree Removal in {Region} | Provost Tree Service", region omitted until confirmed. */
export const seoTitle = (topic, { withRegion = true } = {}) =>
  `${topic}${withRegion && region ? ` in ${region}` : ''} | ${site.businessName}`;

export const visibleServices = () => services.filter((s) => showService(s.key));

/** Small visible marker for content that only appears in preview builds. */
export const pendingBadge = (label = 'Awaiting client confirmation') =>
  PREVIEW ? `<span class="pending-badge">${esc(label)}</span>` : '';

export const logo = ({ footer = false } = {}) => `
  <a class="logo${footer ? ' logo--footer' : ''}" href="/" aria-label="${esc(site.businessName)}, home">
    ${logoTrees()}
    <span class="logo__text" aria-hidden="true">
      <span class="logo__name">Provost</span>
      <span class="logo__sub">Tree Service</span>
    </span>
  </a>`;

const navItems = () => {
  const items = [
    { href: '/', label: 'Home', key: 'home' },
    { href: '/services/', label: 'Services', key: 'services', children: true },
    { href: '/about/', label: 'About', key: 'about' },
  ];
  if (showWork) items.push({ href: '/our-work/', label: 'Our Work', key: 'our-work' });
  items.push({ href: '/contact/', label: 'Contact', key: 'contact' });
  return items;
};

const header = (active) => {
  const svc = visibleServices();
  const nav = navItems()
    .map((item) => {
      const current = item.key === active;
      const aria = current ? ' aria-current="page"' : '';
      if (!item.children) {
        return `<li class="nav__item"><a class="nav__link" href="${item.href}"${aria}>${item.label}</a></li>`;
      }
      return `<li class="nav__item nav__item--has-menu" data-dropdown>
          <div class="nav__split">
            <a class="nav__link" href="${item.href}"${aria}>${item.label}</a>
            <button class="nav__toggle" type="button" aria-expanded="false" aria-controls="services-menu">
              <span class="visually-hidden">Show service pages</span>${icons.chevronDown({ size: 18 })}
            </button>
          </div>
          <ul class="nav__menu" id="services-menu">
            <li><a href="/services/">All services</a></li>
            ${svc
              .map(
                (s) =>
                  `<li><a href="/services/${s.slug}/"${active === s.slug ? ' aria-current="page"' : ''}>${esc(s.navName)}${
                    showService(s.key) && !site.services[s.key].confirmed ? pendingBadge('Proposed') : ''
                  }</a></li>`
              )
              .join('')}
          </ul>
        </li>`;
    })
    .join('');
  return `
  <header class="site-header" data-header>
    <div class="site-header__inner container">
      ${logo()}
      <nav class="nav" aria-label="Main">
        <button class="nav__burger" type="button" aria-expanded="false" aria-controls="main-menu" data-menu-button>
          <span class="nav__burger-open">${icons.menu({ size: 26 })}</span>
          <span class="nav__burger-close">${icons.close({ size: 26 })}</span>
          <span class="nav__burger-label">Menu</span>
        </button>
        <div class="nav__panel" id="main-menu" data-menu>
          <ul class="nav__list">${nav}</ul>
          <a class="btn btn--quote" href="/contact/">Request a Quote</a>
        </div>
      </nav>
    </div>
  </header>`;
};

const footer = () => {
  const svc = visibleServices();
  const contact = [];
  if (site.phone)
    contact.push(
      `<li>${icons.phone({ size: 18 })}<a href="tel:${site.phone.replace(/[^\d+]/g, '')}">${esc(site.phone)}</a></li>`
    );
  if (site.email) contact.push(`<li>${icons.mail({ size: 18 })}<a href="mailto:${esc(site.email)}">${esc(site.email)}</a></li>`);
  if (site.serviceArea?.description) contact.push(`<li>${icons.pin({ size: 18 })}<span>${esc(site.serviceArea.description)}</span></li>`);
  if (site.facebookUrl)
    contact.push(
      `<li>${icons.facebook({ size: 18 })}<a href="${esc(site.facebookUrl)}" rel="noopener">Find us on Facebook<span class="visually-hidden"> (opens Facebook)</span></a></li>`
    );
  const contactBlock = contact.length
    ? `<ul class="footer__contact">${contact.join('')}</ul>`
    : `<p class="footer__contact-fallback">The quickest way to reach us is our <a href="/contact/">quote request form</a>.</p>${
        PREVIEW ? pendingBadge('Phone, email, service area and Facebook awaiting confirmation') : ''
      }`;
  return `
  <footer class="site-footer">
    <div class="container site-footer__grid">
      <div class="footer__brand">
        ${logo({ footer: true })}
        <p>Tree removal, hedge trimming and removal, and stump grinding. Helping you maintain, transform and reclaim your outdoor space.</p>
      </div>
      <nav class="footer__col" aria-label="Footer">
        <h2 class="footer__heading">Explore</h2>
        <ul>
          <li><a href="/">Home</a></li>
          <li><a href="/services/">Services</a></li>
          <li><a href="/about/">About</a></li>
          ${showWork ? '<li><a href="/our-work/">Our Work</a></li>' : ''}
          <li><a href="/contact/">Contact</a></li>
          <li><a href="/contact/">Request a Quote</a></li>
        </ul>
      </nav>
      <nav class="footer__col" aria-label="Services">
        <h2 class="footer__heading">Services</h2>
        <ul>${svc.map((s) => `<li><a href="/services/${s.slug}/">${esc(s.navName)}</a></li>`).join('')}</ul>
      </nav>
      <div class="footer__col">
        <h2 class="footer__heading">Get in touch</h2>
        ${contactBlock}
      </div>
    </div>
    <div class="site-footer__bottom">
      <div class="container site-footer__bottom-inner">
        <p>&copy; <span data-year>${YEAR}</span> ${esc(site.businessName)}. All rights reserved.</p>
        <p><a href="/privacy/">Privacy policy</a></p>
        <p class="footer__credit">Website by <a href="${site.credit.url}" rel="noopener">${esc(site.credit.label)}</a></p>
      </div>
    </div>
  </footer>`;
};

const previewBar = () =>
  PREVIEW
    ? `<aside class="preview-bar" aria-label="Preview notice"><strong>Preview build.</strong> Items marked “Awaiting client confirmation” are hidden on the live site.</aside>`
    : '';

/**
 * Render a full page.
 * @param {object} p
 * @param {string} p.path       URL path, e.g. '/services/'
 * @param {string} p.title      <title>
 * @param {string} p.description meta description
 * @param {string} p.body       main HTML
 * @param {string} [p.active]   nav key
 * @param {string[]} [p.scripts] extra module scripts
 * @param {object[]} [p.schema] JSON-LD objects
 * @param {boolean} [p.noindex]
 * @param {string} [p.ogImage]
 * @param {string} [p.preload] extra <head> html
 * @param {string} [p.bodyClass]
 */
export const page = ({
  path,
  title,
  description,
  body,
  active = '',
  scripts = [],
  schema = [],
  noindex = false,
  ogImage = '/assets/images/social/og-default.jpg',
  preload = '',
  bodyClass = '',
}) => {
  const canonical = BASE_URL ? `${BASE_URL}${path}` : '';
  const robots = noindex || PREVIEW ? '<meta name="robots" content="noindex, nofollow">' : '';
  const ogImg = BASE_URL ? `${BASE_URL}${ogImage}` : ogImage;
  const ld = schema.length
    ? `<script type="application/ld+json">${JSON.stringify(schema.length === 1 ? schema[0] : { '@context': 'https://schema.org', '@graph': schema.map(({ ['@context']: _c, ...rest }) => rest) }).replace(/</g, '\\u003c')}</script>`
    : '';
  return `<!doctype html>
<html lang="en-CA" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
${robots}
${canonical ? `<link rel="canonical" href="${canonical}">` : ''}
<meta name="theme-color" content="#1C3022">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${esc(site.businessName)}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
${canonical ? `<meta property="og:url" content="${canonical}">` : ''}
<meta property="og:image" content="${ogImg}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(site.businessName)}: tree removal, hedge trimming and stump grinding">
<meta property="og:locale" content="en_CA">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="manifest" href="/site.webmanifest">
<link rel="preload" href="/assets/fonts/roboto-slab-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="/assets/fonts/source-sans-3-latin-wght-normal.woff2" as="font" type="font/woff2" crossorigin>
${preload}
<link rel="stylesheet" href="/assets/css/main.css?v=${process.env.ASSET_VERSION || ''}">
<script>document.documentElement.classList.replace('no-js','js');</script>
<script type="module" src="/assets/js/main.js?v=${process.env.ASSET_VERSION || ''}"></script>
${scripts.map((s) => `<script type="module" src="${s}?v=${process.env.ASSET_VERSION || ''}"></script>`).join('\n')}
${ld}
</head>
<body class="${bodyClass}">
<a class="skip-link" href="#main">Skip to main content</a>
${previewBar()}
${header(active)}
<main id="main" tabindex="-1">
${body}
</main>
${footer()}
</body>
</html>`;
};
