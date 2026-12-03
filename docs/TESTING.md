# Testing summary

Tested on 3 December 2026 against local builds (production and preview modes) in Chromium, using Playwright, axe-core 4 and Lighthouse 12.

## What was tested

| Area | How | Result |
| --- | --- | --- |
| Layout at 375, 390, 768, 1024, 1440 and 1920 px | Every page rendered at each width, checked for horizontal scrolling, one `<h1>` per page and console errors; screenshots reviewed | Pass: no horizontal scroll, no errors |
| Homepage vs. mockup | Side-by-side screenshot review at 1440 px; heading size, hero height (~605 px), card layout, benefits band and CTA band refined to match | Close match (see “Remaining items”) |
| Navigation | Tab order, Services dropdown by mouse hover, click and keyboard (Enter / Esc returns focus to the toggle), mobile menu open/close, Esc to close | Pass |
| Internal links | Every internal link on every page requested | Pass: no broken links |
| Interactive tree | Cut → fall → grind → cleared → “Grow it back”, by mouse and by keyboard, at 1440 px and 375 px; repeated clicking during the animation; status announcements; focus moves to the next control | Pass |
| Reduced motion | Same flow with `prefers-reduced-motion: reduce`: simple fades, no particles | Pass |
| No JavaScript | Tree controls hidden, menus usable, comparison images shown stacked, form posts to Netlify directly | Pass (by design; reviewed in markup) |
| Quote form | Empty submit (error summary with links + inline errors + `aria-invalid`), bad phone/email, preferred-method rules, a 5.9 MB photo (resized to about 1.5 MB before upload), a simulated server error (error shown, no success message, data kept), and a successful submission (success shown only after a 200 response) | Pass |
| Before/after slider | Pointer drag, arrow keys, view buttons (Before / Compare / After / Side by side), on the preview-only `/dev/components/` page | Pass |
| Gallery filters and full-size viewer | Filter buttons with `aria-pressed` and a live “Showing N projects” message; lightbox opens, closes with Esc, focus returns to the thumbnail | Pass |
| Accessibility (automated) | axe-core (WCAG 2.0/2.1/2.2 A + AA and best practices) on all 13 pages at 1440 and 375 px, plus open dropdown, open mobile menu, form-error state, both tree end states and lightbox | 0 violations |
| Lighthouse, homepage, mobile | Production build on the local test server | Performance 91, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse, homepage, desktop | | Performance 99, Accessibility 100, Best Practices 100, SEO 100 |
| Lighthouse, contact and hedge pages, mobile | | Performance 98–99, Accessibility 100, Best Practices 100, SEO 100 |
| Production build | No placeholders, no “awaiting confirmation” labels, no tree trimming page or form option, Our Work hidden from menus and sitemap, no `/dev/` page; sitemap lists 8 indexable pages | Pass |

The local test server has no compression or HTTP/2, so Lighthouse flags “text compression” and “cache lifetimes”. Netlify handles both in production, so real-world scores should be the same or better.

## Not yet tested (needs the live Netlify site)

- **Real Netlify Forms submissions, including photo uploads and notification emails.** Netlify only registers the form after a deploy. Follow README section 5 and send a real test with a photo after the first deploy.
- Safari (macOS and iOS) and Firefox: the code avoids browser-specific features, but a quick manual check on an iPhone is recommended before launch, especially the tree animation and photo uploads (iPhones send HEIC photos, which are uploaded as-is).
- Screen readers: built and labelled for VoiceOver/NVDA, but only automated checks were run. A short manual pass with VoiceOver is recommended.

## Remaining items

1. **Temporary imagery.** The hero tree layers and service photos come from the low-resolution design mockup, so they are soft on large or high-density screens, and the cleared background behind the tree is partly reconstructed. Replace them as described in PHOTOGRAPHY-NEEDED.md. This is the biggest visual gap to close before launch.
2. **Business details** are all awaiting confirmation (CLIENT-INFORMATION-NEEDED.md). Until they're filled in, the footer and contact page point people to the quote form only.
3. **Server-side validation.** Netlify Forms checks the form name, fields, upload size and spam, but not “required” fields. The browser checks run before every JavaScript submission. If stricter server checks are wanted, add a Netlify Function in front of the form.
4. **Logo** is a temporary wordmark.
5. **Domain**: canonical URLs, the sitemap and absolute social-image URLs use Netlify's site URL until `domain` is set in `src/data/site.js`.
