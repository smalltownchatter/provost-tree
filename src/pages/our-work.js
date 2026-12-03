import { PREVIEW, realProjects, hasProjects } from '../lib/context.js';
import { page, seoTitle, esc, pendingBadge } from '../lib/layout.js';
import { pageHero, ctaBand, breadcrumbs, breadcrumbSchema, beforeAfter, button } from '../lib/components.js';
import { icons } from '../lib/icons.js';

const FILTERS = [
  ['all', 'All projects'],
  ['tree-removal', 'Tree removal'],
  ['hedge-trimming', 'Hedge trimming'],
  ['hedge-removal', 'Hedge removal'],
  ['stump-grinding', 'Stump grinding'],
];
const catLabel = Object.fromEntries(FILTERS);

const projectCard = (p) => {
  const thumbs = [p.before && { ...p.before, label: 'Before' }, p.after && { ...p.after, label: 'After' }, ...(p.images || [])].filter(Boolean);
  const media =
    p.before && p.after
      ? beforeAfter({ before: p.before, after: p.after, label: p.title, id: `work-${p.id}` })
      : thumbs[0]
      ? `<img src="${thumbs[0].src}" alt="${esc(thumbs[0].alt)}" width="${thumbs[0].width}" height="${thumbs[0].height}" loading="lazy" decoding="async">`
      : '';
  const video = p.video
    ? /\.(mp4|webm)$/i.test(p.video)
      ? `<video class="project__video" controls preload="none" src="${esc(p.video)}"></video>`
      : `<div class="project__video"><iframe src="${esc(p.video)}" title="Video: ${esc(p.title)}" loading="lazy" allow="fullscreen; picture-in-picture" allowfullscreen></iframe></div>`
    : '';
  return `
  <article class="project" data-categories="${(p.categories || []).join(' ')}">
    <div class="project__media">${media}</div>
    <div class="project__body">
      <p class="project__cats">${(p.categories || []).map((c) => `<span>${catLabel[c] || c}</span>`).join('')}</p>
      <h2 class="project__title">${esc(p.title)}</h2>
      ${p.location ? `<p class="project__location">${icons.pin({ size: 16 })}${esc(p.location)}</p>` : ''}
      ${p.description ? `<p>${esc(p.description)}</p>` : ''}
      ${video}
      ${
        thumbs.length
          ? `<ul class="project__thumbs">${thumbs
              .map(
                (t) =>
                  `<li><button type="button" class="project__thumb" data-lightbox="${t.src}" data-alt="${esc(t.alt)}"><img src="${t.src}" alt="" width="${t.width}" height="${t.height}" loading="lazy" decoding="async"><span class="visually-hidden">View full size: ${esc(
                    t.label ? `${t.label}, ` : ''
                  )}${esc(t.alt)}</span></button></li>`
              )
              .join('')}</ul>`
          : ''
      }
    </div>
  </article>`;
};

export default {
  path: '/our-work/',
  render: () => {
    const crumbs = [['Home', '/'], ['Our Work', '/our-work/']];
    const gallery = hasProjects
      ? `
      <div class="filters" role="group" aria-label="Filter projects by service">
        ${FILTERS.map(([k, l], i) => `<button type="button" class="filter" data-filter="${k}" aria-pressed="${i === 0}">${l}</button>`).join('')}
      </div>
      <p class="visually-hidden" role="status" aria-live="polite" data-filter-status></p>
      <div class="projects" data-projects>${realProjects.map(projectCard).join('')}</div>
      <p class="projects__empty" data-projects-empty hidden>No projects in this category yet. Check back soon.</p>
      <dialog class="lightbox" data-lightbox-dialog aria-label="Full-size photo">
        <form method="dialog"><button class="lightbox__close" type="submit">${icons.close({ size: 24 })}<span class="visually-hidden">Close full-size photo</span></button></form>
        <img alt="" data-lightbox-img>
        <p class="lightbox__caption" data-lightbox-caption></p>
      </dialog>`
      : `
      <div class="empty-state">
        ${icons.sprout({ size: 48 })}
        <h2>Project photos are on the way.</h2>
        <p>We’re gathering photos of real Provost Tree Service projects to share here. In the meantime, we’d be happy to talk about yours.</p>
        ${PREVIEW ? pendingBadge('Hidden from menus, search and the sitemap until genuine project photos are added') : ''}
        ${PREVIEW ? `<p><a class="text-link" href="/dev/components/">Preview the gallery filters, lightbox and comparison slider${icons.arrowRight({ size: 18 })}</a></p>` : ''}
        ${button('/contact/', 'Request a Quote', { arrow: true })}
      </div>`;
    return page({
      path: '/our-work/',
      active: 'our-work',
      title: seoTitle('Our Work: Tree & Hedge Projects', { withRegion: false }),
      description:
        'Real properties. Real projects. See before-and-after photos of tree removal, hedge trimming, hedge removal and stump grinding by Provost Tree Service.',
      noindex: !hasProjects,
      scripts: hasProjects ? ['/assets/js/before-after.js', '/assets/js/gallery.js'] : [],
      schema: [breadcrumbSchema(crumbs)],
      body: `
      ${pageHero({
        eyebrow: 'Our work',
        title: 'Real properties. Real projects.',
        intro:
          '<p>No two trees are quite the same, and neither are the properties we work on. Explore some of our projects to see the difference Provost Tree Service can make.</p>',
      })}
      ${breadcrumbs(crumbs)}
      <section class="section" aria-label="Project gallery">
        <div class="container">${gallery}</div>
      </section>
      ${ctaBand()}`,
    });
  },
};
