# Provost Tree Service website

The website for Provost Tree Service: tree removal, hedge trimming and removal, and stump grinding.

It is a fast, static site built with plain HTML, CSS and JavaScript. A small Node script (no dependencies) assembles the pages from shared templates and one central business-information file, and Netlify hosts it.

| Page | URL |
| --- | --- |
| Home (with the interactive tree) | `/` |
| Services | `/services/` |
| Tree removal | `/services/tree-removal/` |
| Tree trimming & pruning (proposed, hidden until confirmed) | `/services/tree-trimming/` |
| Hedge trimming & removal | `/services/hedge-services/` |
| Stump grinding | `/services/stump-grinding/` |
| About | `/about/` |
| Our Work (hidden from menus until real projects are added) | `/our-work/` |
| Contact / quote request | `/contact/` |
| Privacy policy | `/privacy/` |
| Custom 404 | any missing page |

Related documents:

- [CLIENT-INFORMATION-NEEDED.md](CLIENT-INFORMATION-NEEDED.md): every open question for the client
- [PHOTOGRAPHY-NEEDED.md](PHOTOGRAPHY-NEEDED.md): every photo and graphic asset still needed, including the hero tree layers
- [docs/TESTING.md](docs/TESTING.md): what was tested and the remaining known issues

---

## 1. Working on the site locally

You need Node.js 20 or newer. Nothing else needs installing.

```bash
npm run dev        # preview build (shows items awaiting confirmation) + local server
# open http://localhost:8080

npm run build      # production build into ./dist (hides anything unconfirmed)
npm run serve      # serve ./dist on http://localhost:8080
```

The local server accepts form posts and prints their size, so you can try the quote form locally. **Nothing is sent anywhere locally.** Real submissions only work once the site is on Netlify.

### Preview builds vs. production builds

| | Preview build | Production build |
| --- | --- | --- |
| When | `npm run dev` / `npm run preview`, Netlify deploy previews and branch deploys | `npm run build`, Netlify production deploys (the `main` branch) |
| Unconfirmed services, owner details, brand values | Shown, with a yellow **“Awaiting client confirmation”** label | Hidden |
| Photo placeholders | Shown as dashed boxes | Hidden |
| Our Work page | In the menu | Hidden from menus/search until real projects exist |
| `/dev/components/` test page | Included | Not built |
| Search engines | Blocked (`noindex`, `robots.txt` disallow) | Allowed |

This means the client can review everything on a Netlify deploy preview, while the live site never shows placeholders, guesses or unconfirmed claims.

---

## 2. Project structure

```
build.mjs                  Build script: renders every page into ./dist
netlify.toml               Netlify build settings and headers
src/
  data/site.js             ★ Central business information (edit this)
  data/projects.js         ★ Our Work gallery projects (edit this)
  lib/context.js           Build mode (preview/production) and helpers
  lib/content.js           Service names, card text, images and FAQs
  lib/layout.js            Shared <head>, header, navigation and footer
  lib/components.js        Reusable pieces: buttons, cards, CTA band, FAQ, before/after, structured data
  lib/icons.js             Inline SVG icons and the temporary evergreen logo mark
  pages/*.js               One file per page (or group of pages)
static/                    Copied as-is into ./dist
  assets/css/main.css      All styles (organised into numbered sections)
  assets/js/main.js        Menu, dropdown, copyright year (every page)
  assets/js/tree-hero.js   Interactive tree (homepage only)
  assets/js/quote-form.js  Quote form validation and submission (contact page)
  assets/js/before-after.js Before/after comparison slider
  assets/js/gallery.js     Gallery filters and full-size photo viewer
  assets/fonts/            Self-hosted fonts + licences
  assets/images/hero/      Interactive tree layers (temporary, see PHOTOGRAPHY-NEEDED.md)
  assets/images/services/  Service photos (temporary)
  assets/images/decor/     Wood cross-section, paper texture
  assets/images/projects/  Real project photos go here
  assets/images/social/    Social sharing image (og-default.jpg, 1200×630)
  favicon.svg, *.png       Favicons and app icons
scripts/serve.mjs          Tiny local web server
```

Fonts: Roboto Slab (headings, Apache 2.0), Source Sans 3 (body, SIL OFL) and Kalam (handwritten note by the tree, SIL OFL), all self-hosted from `static/assets/fonts/`.

---

## 3. Updating business information

All business details live in **`src/data/site.js`**. Edit that one file and every page, the footer, the contact page and the search-engine data update together.

1. Open `src/data/site.js`.
2. Find the field, for example `phone: null,`
3. Replace `null` with the confirmed value, in quotes: `phone: '(555) 555-0123',`
4. Save, commit and push. Netlify rebuilds the site in about a minute.

Rules:

- `null` (or an empty list `[]`) means **awaiting client confirmation**. Empty fields are hidden automatically on the live site, so the site never shows a blank or a placeholder.
- Only enter information the owner has confirmed. Never guess.
- `serviceArea.region` is also used in page titles, for example “Tree Removal in Provost & Area | Provost Tree Service”. Leave it `null` until confirmed.
- `domain` sets canonical links, the sitemap and social sharing URLs. Until it is set, Netlify's site address is used automatically.
- `freeEstimates`: only set to `true` if estimates really are free and no-obligation. The site doesn't say “free” anywhere until the policy is confirmed (wording would then need adding to the call-to-action text).
- To publish **Tree trimming & pruning**, change `treeTrimming: { confirmed: false }` to `true`. It then appears in the menus, the Services page, the footer, the quote form and the sitemap.
- Owner details (`ownerName`, `owner.*`, `yearsExperience`, `qualifications`, `insurance`) fill the “Meet the owner” section on the About page, which stays hidden until at least one is confirmed.
- To add an owner or crew photo, put a WebP file in `static/assets/images/about/` and set `owner.photo` / `crewPhoto` to its path, with a short description as the alt text.

Wording on pages (headings, paragraphs) lives in `src/pages/*.js` and service wording in `src/lib/content.js`. Edit the text between the backticks.

---

## 4. Adding gallery projects (Our Work)

Only add real, customer-approved Provost Tree Service projects.

1. Prepare the photos: same angle for before and after, landscape, about 1600 px wide, exported as WebP at about 80% quality (Squoosh.app is a free tool for this). Keep each photo under ~300 KB.
2. Create a folder `static/assets/images/projects/<project-id>/` and add the photos, for example `before.webp` and `after.webp`.
3. Open `src/data/projects.js`, copy the commented example, remove the `//` and fill it in:
   - `categories`: one or more of `tree-removal`, `hedge-trimming`, `hedge-removal`, `stump-grinding` (these drive the filters)
   - `before` / `after`: give both to get the comparison slider; include each photo's real `width` and `height`
   - `alt`: describe what the photo shows, for someone who can't see it
   - `location`: **only** if the customer has approved publishing it, otherwise `null`
   - `video`: optional YouTube/Vimeo embed URL or an `.mp4` in `static/`
   - `featured: true` shows the project in the homepage “See the difference” section
4. Commit and push.

As soon as the first project is added, the Our Work page appears in the menu, footer and sitemap, and the homepage “See the difference” section appears with an **Explore Our Work** button. No other changes are needed.

---

## 5. The quote request form (Netlify Forms)

The form on `/contact/` is a Netlify Form named **`quote-request`**.

How it works:

- JavaScript checks the form before sending and shows clear, linked error messages.
- Large photos are resized in the browser (to 2000 px, JPEG) so a submission stays under Netlify's 8 MB limit. Up to three photos are allowed (one per field, because Netlify Forms doesn't support several files in one field). Each must be JPG, PNG, WebP or HEIC and under 10 MB before resizing.
- The submission is sent to Netlify. **The thank-you message only appears after Netlify confirms it received the submission.** If sending fails, the visitor sees an error, and everything they typed is kept so they can try again.
- Without JavaScript, the form posts normally and Netlify shows `/contact/thank-you/` after storing the submission.
- Spam protection: a hidden honeypot field (`company-website`) plus Netlify's built-in spam filtering.

### One-time Netlify setup (required before the form works)

1. In Netlify: **Site configuration → Forms → Enable form detection**. Then trigger a new deploy so Netlify registers the `quote-request` form.
2. **Forms → Form notifications → Add notification → Email notification**: send new `quote-request` submissions to the business email address. (Uploaded photos appear as download links in the notification and in the Netlify dashboard.)
3. Optional: keep **spam filtering** on (default).
4. After the site is deployed, **send a real test submission** with a photo attached, then confirm the email arrives and the photo opens. Delete the test from the Forms dashboard afterwards.

Server-side checks: Netlify validates the form name and fields it detected at deploy time, enforces the 8 MB upload limit and runs spam filtering. It does not enforce “required” fields on its own. If stricter server-side validation is wanted later, it can be added with a small Netlify Function in front of the form (see docs/TESTING.md, “Remaining items”).

Netlify Forms' free tier includes 100 submissions and 10 MB of uploads per month; check the current limits on your Netlify plan.

---

## 6. Deploying

Netlify is already connected to the GitHub repository `smalltownchatter/provost-tree`.

- **Production** = the `main` branch. Merging into `main` publishes the live site.
- **Pull requests** get a Netlify **deploy preview** automatically (built in preview mode, not indexed by search engines). Use it to review changes with the client.

Netlify settings come from `netlify.toml` (build command `node build.mjs`, publish folder `dist`, Node 22).

Before going live:

1. Work through [CLIENT-INFORMATION-NEEDED.md](CLIENT-INFORMATION-NEEDED.md) and fill in `src/data/site.js`.
2. Replace the temporary photos (see [PHOTOGRAPHY-NEEDED.md](PHOTOGRAPHY-NEEDED.md)).
3. Set up the form notifications (section 5).
4. Add the custom domain in Netlify (**Domain management**), set `domain` in `site.js`, and turn on HTTPS.
5. Submit `https://<domain>/sitemap.xml` in Google Search Console, and link the website from the Google Business Profile.

---

## 7. The interactive tree (how it is built)

The homepage hero is made of separate, transparent image layers that are stacked exactly on top of each other (`static/assets/images/hero/`). Every layer has the same canvas size (1199 × 534 ratio, exported at 800, 1200 and 1920 px wide), so they always line up:

| Layer | File | Role |
| --- | --- | --- |
| Background | `hero-background-*.webp` | Lawn, blurred woodland and sky with no tree |
| Cleared ground | `hero-ground-*.webp` | Wood chips and soil revealed after grinding |
| Stump | `hero-tree-stump-*.webp` | Lower trunk below the cut line, plus the cut face |
| Upper tree | `hero-tree-upper-*.webp` | Trunk above the cut line and the whole canopy |
| Foreground | `hero-foreground-*.webp` | Ferns, stones and grass in front of the trunk |
| Wood chips | `wood-chips.webp` | Sprite of 8 chips used for sawdust/chip particles |

`static/assets/js/tree-hero.js` moves between the states standing → cutting → fallen → grinding → cleared, using CSS transforms, opacity and the Web Animations API (no libraries). The upper tree pivots around the hinge at the right edge of the cut (`transform-origin: 91.1% 68.9%`), so it always falls to the right, away from the headline and menu. It is clipped inside the hero, so it can't cause sideways scrolling.

If you replace the layers, keep the same canvas proportions and cut height, or update these values in `main.css` and `tree-hero.js`:

- cut line height: 68.9% of the canvas (`.tree-ui__cut`, `.kerf`, `.layer--upper` transform-origin)
- trunk centre: 83% across; trunk edges at 74.8% and 91.1%

Accessibility: the controls are real buttons (“Animate tree removal”, “Grind the stump”, “Grow it back”), progress is announced to screen readers, focus moves to the next control, repeated clicks are ignored while an animation runs, and with “reduce motion” turned on the stages simply fade from one to the next. Without JavaScript the tree is just a picture and the controls are not shown.
