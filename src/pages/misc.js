import { site, PREVIEW, YEAR } from '../lib/context.js';
import { page, seoTitle, esc } from '../lib/layout.js';
import { pageHero, button, breadcrumbs, beforeAfter } from '../lib/components.js';
import { icons } from '../lib/icons.js';

export const thankYou = {
  path: '/contact/thank-you/',
  noSitemap: true,
  render: () =>
    page({
      path: '/contact/thank-you/',
      title: `Thank you | ${site.businessName}`,
      description: 'Your quote request has been sent to Provost Tree Service.',
      noindex: true,
      body: `
      ${pageHero({ eyebrow: 'Request received', title: 'Thank you. Your quote request has been sent.' })}
      <section class="section"><div class="container container--narrow prose">
        <p class="lead">We’ve received your project details and will be in touch soon to discuss the next steps.</p>
        <p>${button('/', 'Back to the homepage', { variant: 'outline', arrow: true })}</p>
      </div></section>`,
    }),
};

export const privacy = {
  path: '/privacy/',
  render: () => {
    const contactLine = site.email
      ? `email us at <a href="mailto:${esc(site.email)}">${esc(site.email)}</a>${site.phone ? ` or call ${esc(site.phone)}` : ''}`
      : site.phone
      ? `call us at ${esc(site.phone)}`
      : 'contact us using the <a href="/contact/">contact form</a>';
    return page({
      path: '/privacy/',
      title: `Privacy Policy | ${site.businessName}`,
      description: 'How Provost Tree Service collects, uses and protects the information you send through this website.',
      body: `
      ${pageHero({ eyebrow: 'Privacy', title: 'Privacy policy' })}
      ${breadcrumbs([['Home', '/'], ['Privacy policy', '/privacy/']])}
      <section class="section"><div class="container container--narrow prose">
        <p class="lead">Your privacy matters to us. This policy explains what information this website collects, why we collect it and how we look after it.</p>
        <h2>Information you give us</h2>
        <p>When you use our quote request form, we collect the details you choose to provide: your name, phone number, email address, town or community, the services you’re interested in, a description of your project, any photos you attach and your preferred contact method.</p>
        <h2>How we use it</h2>
        <p>We use this information only to respond to your enquiry, discuss your project and prepare a quote. We don’t sell, rent or trade your personal information, and we won’t add you to a mailing list without your permission.</p>
        <h2>Photos</h2>
        <p>Photos you send are used to understand your project. We will never publish photos of your property on this website or elsewhere without your permission.</p>
        <h2>How your information is stored</h2>
        <p>This website is hosted by Netlify, which processes form submissions on our behalf and stores them securely. Submissions are kept only as long as we need them to respond to you and for our normal business records, and are then deleted.</p>
        <h2>Cookies and tracking</h2>
        <p>This website does not use advertising or analytics cookies. Our hosting provider may keep standard technical logs (such as IP addresses) for security and to keep the site running reliably.</p>
        <h2>Links to other websites</h2>
        <p>This site may link to other websites, such as social media pages. We aren’t responsible for their privacy practices, so please review their policies.</p>
        <h2>Your choices</h2>
        <p>You can ask to see, correct or delete the personal information we hold about you at any time. To do so, ${contactLine}.</p>
        <h2>Changes to this policy</h2>
        <p>We may update this policy from time to time. The latest version will always be on this page.</p>
        <p class="muted">Last updated: <time datetime="${new Date().toISOString().slice(0, 10)}">${new Date().toLocaleDateString('en-CA', { year: 'numeric', month: 'long', day: 'numeric' })}</time></p>
      </div></section>`,
    });
  },
};

export const notFound = {
  path: '/404.html',
  file: '404.html',
  noSitemap: true,
  render: () =>
    page({
      path: '/404.html',
      title: `Page not found | ${site.businessName}`,
      description: 'Sorry, we couldn’t find that page.',
      noindex: true,
      body: `
      <section class="not-found">
        <div class="container not-found__inner">
          <img class="not-found__stump" src="/assets/images/decor/wood-cross-section-sm.webp" alt="" width="320" height="320">
          <div>
            <p class="eyebrow">Error 404</p>
            <h1>Looks like this page has been cleared.</h1>
            <p class="lead">The page you’re looking for may have moved or no longer exists. Here are a few places to start instead:</p>
            <ul class="not-found__links">
              <li><a href="/">Homepage</a></li>
              <li><a href="/services/">Our services</a></li>
              <li><a href="/contact/">Request a quote</a></li>
            </ul>
            ${button('/', 'Back to the homepage', { arrow: true })}
          </div>
        </div>
      </section>`,
    }),
};

/** Preview-only page for testing shared components with clearly labelled sample imagery. */
export const devComponents = {
  path: '/dev/components/',
  noSitemap: true,
  previewOnly: true,
  render: () => {
    const full = { src: '/assets/images/dev/demo-before.webp', alt: 'Illustration of the homepage tree, standing', width: 1200, height: 534 };
    const cleared = { src: '/assets/images/dev/demo-after.webp', alt: 'Illustration of the same scene with the tree and stump removed', width: 1200, height: 534 };
    return page({
      path: '/dev/components/',
      title: `Component preview | ${site.businessName}`,
      description: 'Internal preview of website components.',
      noindex: true,
      scripts: ['/assets/js/before-after.js', '/assets/js/gallery.js'],
      body: `
      ${pageHero({ eyebrow: 'Preview only', title: 'Component preview', intro: '<p>This page only exists on preview builds. The images below are the homepage illustration, <strong>not a real project</strong>, and are used only to test the components.</p>' })}
      <section class="section"><div class="container">
        <h2>Before-and-after slider</h2>
        <p>Drag the handle, use the arrow keys (Home/End and Page Up/Page Down also work), or choose a view button.</p>
        <div class="demo-ba">${beforeAfter({ before: full, after: cleared, label: 'Sample comparison (illustration, not a real project)', id: 'demo' })}</div>
        <h2 class="mt-xl">Gallery filters and full-size viewer</h2>
        <div class="filters" role="group" aria-label="Filter projects by service">
          ${[['all', 'All projects'], ['tree-removal', 'Tree removal'], ['hedge-trimming', 'Hedge trimming'], ['hedge-removal', 'Hedge removal'], ['stump-grinding', 'Stump grinding']]
            .map(([k, l], i) => `<button type="button" class="filter" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`)
            .join('')}
        </div>
        <p class="visually-hidden" role="status" aria-live="polite" data-filter-status></p>
        <div class="projects" data-projects>
          ${[['tree-removal', 'Sample card A (tree removal)'], ['hedge-trimming hedge-removal', 'Sample card B (hedge)'], ['stump-grinding', 'Sample card C (stump grinding)']]
            .map(
              ([c, t]) => `<article class="project" data-categories="${c}"><div class="project__media"><img src="${full.src}" alt="" width="1200" height="534"></div><div class="project__body"><h3 class="project__title">${t}</h3><p>Sample text. Not a real project.</p><ul class="project__thumbs"><li><button type="button" class="project__thumb" data-lightbox="${full.src}" data-alt="${full.alt}"><img src="${full.src}" alt="" width="1200" height="534"><span class="visually-hidden">View full size: ${full.alt}</span></button></li><li><button type="button" class="project__thumb" data-lightbox="${cleared.src}" data-alt="${cleared.alt}"><img src="${cleared.src}" alt="" width="1200" height="534"><span class="visually-hidden">View full size: ${cleared.alt}</span></button></li></ul></div></article>`
            )
            .join('')}
        </div>
        <p class="projects__empty" data-projects-empty hidden>No projects in this category yet.</p>
        <dialog class="lightbox" data-lightbox-dialog aria-label="Full-size photo">
          <form method="dialog"><button class="lightbox__close" type="submit">${icons.close({ size: 24 })}<span class="visually-hidden">Close full-size photo</span></button></form>
          <img alt="" data-lightbox-img>
          <p class="lightbox__caption" data-lightbox-caption></p>
        </dialog>
      </div></section>`,
    });
  },
};
