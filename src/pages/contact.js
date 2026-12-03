import { site, PREVIEW, isConfirmed, showService } from '../lib/context.js';
import { page, seoTitle, esc, pendingBadge } from '../lib/layout.js';
import { pageHero, breadcrumbs, breadcrumbSchema, businessSchema } from '../lib/components.js';
import { icons } from '../lib/icons.js';

const serviceOptions = () => {
  const opts = [
    ['tree-removal', 'Tree removal', true],
    ['tree-trimming', 'Tree trimming and pruning', showService('treeTrimming'), !isConfirmed('treeTrimming')],
    ['hedge-trimming', 'Hedge trimming and pruning', true],
    ['hedge-removal', 'Complete hedge removal', true],
    ['stump-grinding', 'Stump grinding', true],
    ['other', 'Other / I’m not sure', true],
  ];
  return opts
    .filter(([, , show]) => show)
    .map(
      ([v, l, , pending], i) =>
        `<label class="check"><input type="checkbox" name="service-${v}" value="${l}" data-service-option${i === 0 ? ' id="services-first"' : ''}><span>${l}</span>${pending ? pendingBadge('Proposed') : ''}</label>`
    )
    .join('');
};

const contactDetails = () => {
  const rows = [];
  if (site.phone)
    rows.push(`<li>${icons.phone({ size: 22 })}<div><span class="contact-card__label">Phone</span><a href="tel:${site.phone.replace(/[^\d+]/g, '')}">${esc(site.phone)}</a></div></li>`);
  if (site.email)
    rows.push(`<li>${icons.mail({ size: 22 })}<div><span class="contact-card__label">Email</span><a href="mailto:${esc(site.email)}">${esc(site.email)}</a></div></li>`);
  if (site.serviceArea?.description)
    rows.push(`<li>${icons.pin({ size: 22 })}<div><span class="contact-card__label">Service area</span><span>${esc(site.serviceArea.description)}</span></div></li>`);
  if (site.businessHours?.length)
    rows.push(`<li>${icons.clock({ size: 22 })}<div><span class="contact-card__label">Hours</span>${site.businessHours.map((h) => `<span>${esc(h)}</span>`).join('')}</div></li>`);
  if (site.facebookUrl)
    rows.push(`<li>${icons.facebook({ size: 22 })}<div><span class="contact-card__label">Facebook</span><a href="${esc(site.facebookUrl)}" rel="noopener">Provost Tree Service on Facebook</a></div></li>`);
  return `
    <aside class="contact-card" aria-labelledby="contact-details-heading">
      <h2 id="contact-details-heading">Contact details</h2>
      ${rows.length ? `<ul class="contact-card__list">${rows.join('')}</ul>` : `<p>Send us your project details using this form and we’ll be in touch.</p>${pendingBadge('Phone, email, service area, hours and Facebook awaiting confirmation')}`}
      <div class="contact-card__tip">
        ${icons.alert({ size: 22 })}
        <p>Photos help us understand your project. Please always take them from a safe distance, away from damaged trees or hanging branches.</p>
      </div>
    </aside>`;
};

const field = ({ id, label, type = 'text', autocomplete = '', required = false, hint = '', attrs = '' }) => `
  <div class="field" data-field>
    <label for="${id}">${label}${required ? ' <span class="req">(required)</span>' : ' <span class="opt">(optional)</span>'}</label>
    ${hint ? `<p class="field__hint" id="${id}-hint">${hint}</p>` : ''}
    <input id="${id}" name="${id}" type="${type}"${autocomplete ? ` autocomplete="${autocomplete}"` : ''}${required ? ' required' : ''}${hint ? ` aria-describedby="${id}-hint"` : ''} ${attrs}>
    <p class="field__error" id="${id}-error" hidden></p>
  </div>`;

export default {
  path: '/contact/',
  render: () => {
    const crumbs = [['Home', '/'], ['Contact', '/contact/']];
    return page({
      path: '/contact/',
      active: 'contact',
      title: seoTitle('Request a Quote', { withRegion: false }),
      description:
        'Tell us about your tree, hedge or stump project. Request a quote from Provost Tree Service online, and attach photos if you have them.',
      scripts: ['/assets/js/quote-form.js'],
      schema: [businessSchema(), breadcrumbSchema(crumbs)],
      body: `
      ${pageHero({
        eyebrow: 'Contact us',
        title: 'Let’s talk about your project.',
        intro:
          '<p>Have a tree that needs removing? An overgrown hedge? A stubborn stump that’s in your way?</p><p>Tell us a little about your property and what you’re looking to have done. We’ll discuss the next steps together.</p>',
      })}
      ${breadcrumbs(crumbs)}
      <section class="section contact" aria-labelledby="form-heading">
        <div class="container contact__grid">
          ${contactDetails()}
          <div class="quote">
            <h2 id="form-heading">Request a quote</h2>
            <p class="quote__intro">Fields marked “required” must be filled in. It only takes a couple of minutes.</p>
            <div class="form-alert" data-form-summary tabindex="-1" hidden role="alert">
              <h3>Please fix the following:</h3>
              <ul data-form-summary-list></ul>
            </div>
            <div class="form-alert form-alert--error" data-form-error tabindex="-1" hidden role="alert"></div>
            <form class="quote-form" name="quote-request" method="POST" action="/contact/thank-you/" enctype="multipart/form-data"
              data-netlify="true" netlify-honeypot="company-website" data-quote-form novalidate${site.phone ? ` data-phone="${esc(site.phone)}"` : ''}${site.email ? ` data-email="${esc(site.email)}"` : ''}>
              <input type="hidden" name="form-name" value="quote-request">
              <p class="hp" aria-hidden="true"><label>Leave this field empty <input name="company-website" tabindex="-1" autocomplete="off"></label></p>

              <fieldset class="fieldset">
                <legend>About you</legend>
                ${field({ id: 'name', label: 'Full name', autocomplete: 'name', required: true, attrs: 'maxlength="120"' })}
                <div class="field-row">
                  ${field({ id: 'phone', label: 'Phone number', type: 'tel', autocomplete: 'tel', hint: 'Phone or email: please give at least one.', attrs: 'maxlength="30" inputmode="tel"' })}
                  ${field({ id: 'email', label: 'Email address', type: 'email', autocomplete: 'email', attrs: 'maxlength="160"' })}
                </div>
                ${field({ id: 'town', label: 'Town or community', autocomplete: 'address-level2', required: true, attrs: 'maxlength="120"' })}
                <fieldset class="fieldset fieldset--inline" data-field data-group="contact-method" aria-describedby="contact-method-error">
                  <legend>Preferred contact method <span class="opt">(optional)</span></legend>
                  <div class="radios">
                    <label class="check"><input type="radio" name="preferred-contact" value="Phone call" id="contact-method-first"><span>Phone call</span></label>
                    <label class="check"><input type="radio" name="preferred-contact" value="Email"><span>Email</span></label>
                    <label class="check"><input type="radio" name="preferred-contact" value="No preference" checked><span>No preference</span></label>
                  </div>
                  <p class="field__error" id="contact-method-error" hidden></p>
                </fieldset>
              </fieldset>

              <fieldset class="fieldset" data-field data-group="services" aria-describedby="services-error">
                <legend>Services required <span class="req">(required, choose all that apply)</span></legend>
                <div class="checks">${serviceOptions()}</div>
                <p class="field__error" id="services-error" hidden></p>
              </fieldset>

              <fieldset class="fieldset">
                <legend>Your project</legend>
                <div class="field" data-field>
                  <label for="description">Description of the project <span class="req">(required)</span></label>
                  <p class="field__hint" id="description-hint">For example: how many trees, hedges or stumps, roughly how big, and anything nearby like buildings, fences or power lines.</p>
                  <textarea id="description" name="description" rows="6" required minlength="10" maxlength="3000" aria-describedby="description-hint"></textarea>
                  <p class="field__error" id="description-error" hidden></p>
                </div>
                <div class="field field--files" data-field>
                  <span class="label" id="photos-label">Photos <span class="opt">(optional, up to 3)</span></span>
                  <p class="field__hint" id="photos-hint">JPG, PNG, WebP or HEIC. Up to 10 MB each. Large photos are resized automatically before sending.</p>
                  <div class="files">
                    ${[1, 2, 3]
                      .map(
                        (n) => `<div class="file"><label for="photo-${n}">Photo ${n}</label><input type="file" id="photo-${n}" name="photo-${n}" accept="image/jpeg,image/png,image/webp,image/heic,image/heif,.heic,.heif" aria-describedby="photos-hint photo-${n}-error"><p class="field__error" id="photo-${n}-error" hidden></p></div>`
                      )
                      .join('')}
                  </div>
                </div>
              </fieldset>

              <div class="privacy-note">
                ${icons.shield({ size: 22 })}
                <p>We use the information you send only to respond to your request and prepare your quote. We don’t sell it or add you to a mailing list. Read our <a href="/privacy/">privacy policy</a>.</p>
              </div>

              <button class="btn btn--primary btn--lg quote-form__submit" type="submit" data-submit>
                <span data-submit-label>Request a Quote</span>${icons.arrowRight({ size: 20 })}
              </button>
              <p class="visually-hidden" role="status" aria-live="polite" data-form-status></p>
            </form>
            <div class="form-success" data-form-success tabindex="-1" hidden>
              ${icons.check({ size: 40 })}
              <h3>Thank you. Your quote request has been sent.</h3>
              <p>We’ve received your project details and will be in touch soon to discuss the next steps.</p>
              <p><a class="text-link" href="/">Back to the homepage${icons.arrowRight({ size: 18 })}</a></p>
            </div>
          </div>
        </div>
      </section>`,
    });
  },
};
