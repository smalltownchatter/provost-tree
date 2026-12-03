# Photography and graphic assets needed

## Important: the current images are temporary

The images in this build are **temporary placeholders** made for layout and testing:

- The **homepage tree layers** and the **service card photos** (hedge, stump grinder) were cut from the client-approved design mockup image. They are low resolution (the mockup is about 1200 px wide), so they look soft on large and high-density screens.
- The **wood cross-section** and **paper texture** were generated as original artwork for this site and can stay.
- None of the temporary images show Provost Tree Service's own crew, equipment or projects, and none are presented that way. The mockup's tree-removal card photo (a worker in a “Provost” shirt) was deliberately **not used**, because it would look like a real employee.

Replace each temporary image with genuine photos or properly licensed stock (Unsplash, Pexels or paid stock with a commercial licence; keep a note of each licence). Stock photos must never be captioned or described as Provost Tree Service jobs or staff.

**Format for all photos:** WebP, quality about 80, sRGB. Keep the original files somewhere safe too.

---

## 1. Interactive hero tree (highest priority)

The homepage tree is made from separate layers that must line up perfectly. The best approach is one high-resolution photo (or one generated scene) that a designer splits into layers in Photoshop/Affinity, so lighting, perspective and bark texture match.

**Scene brief:** a large, realistic, mature deciduous tree (oak or maple shape) growing on the right of the frame, in late-morning summer sun, on a mown, grassy rural property. Branches spread across the top of the frame. The background is a softly blurred woodland line under a light sky. The left 55% of the frame is open (sky, distant trees, lawn) for the headline. Shot at about chest height, so the trunk base and ground are visible. Not a cartoon, not over-saturated.

**Canvas:** 3840 × 1710 px (ratio 1199 : 534 ≈ 2.245 : 1), exported at 800, 1200 and 1920 px wide. The trunk should sit between 75% and 91% across the canvas, with the cut line at 68.9% of the height. If the new tree sits elsewhere, update the positions listed in README section 7.

| File (each at -800, -1200, -1920.webp) | Content | Transparency |
| --- | --- | --- |
| `hero-background` | The whole scene **without** the tree: sky, blurred woodland, lawn (including the ground where the trunk stood) | Opaque |
| `hero-tree-upper` | Trunk **above** the cut line, all branches and the full canopy | Transparent background |
| `hero-tree-stump` | Trunk **below** the cut line with root flare, plus a light, ringed **cut face** drawn just above the cut line (hidden behind the upper tree until it falls) | Transparent background |
| `hero-ground` | Fresh wood chips and soil where the stump was, softly blended into the grass | Transparent, soft edges |
| `hero-foreground` | Ferns, tall grass and stones in front of the trunk base (stay put throughout) | Transparent background |
| `wood-chips.webp` | Sprite: 8 small wood chips in a row, each in a 32 × 32 cell (256 × 32 total) | Transparent |

Tips: paint the trunk slightly past the cut line on both layers so no gap shows; keep the shadow under the tree on the background layer faint so it still looks right once the tree is gone.

## 2. Service photos

| Where | What to photograph | Size |
| --- | --- | --- |
| Homepage card + Tree removal page | Crew member (in proper safety gear) removing or sectioning a mature tree, or a crane/rope removal in progress. Shoot from a safe distance. | 1600 × 800 (cards), 1600 × 1200 (pages) |
| Homepage card + Hedge page | A freshly trimmed cedar hedge with clean lines on a sunny day | 1600 × 800 and 1600 × 1200 |
| Hedge page | An overgrown hedge **before** trimming, and the same hedge **after** (same angle) | 1600 × 1067 each |
| Hedge page | A hedge **before removal** and the cleared line **after** removal and stump grinding (same angle) | 1600 × 1067 each |
| Homepage card + Stump grinding page | **Provost Tree Service's own stump grinder** working on a stump, with chips flying | 1600 × 800 and 1600 × 1200 |
| Stump grinding page | Stump before, and level ground after grinding (same angle) | 1600 × 1067 each |
| Tree trimming page (if confirmed) | Pruning work in progress, or a tree before/after crown or clearance pruning | 1600 × 1200 |

## 3. People and brand

| Where | What | Size |
| --- | --- | --- |
| Homepage “Good work. Strong roots.” | Natural photo of the owner and/or crew on a job site (with permission) | 1200 × 1000, portrait-leaning |
| About page “Meet the owner” | Friendly portrait of the owner, outdoors, natural light | 1000 × 1250 |
| Header and footer | **Official logo**: SVG preferred (light version for the dark green header) | Vector |
| Favicon | Simple mark from the logo | Square SVG |
| Social sharing | Will be regenerated from the final hero (`static/assets/images/social/og-default.jpg`) | 1200 × 630 |

## 4. Our Work gallery

For each project (with the customer's permission):

- Before and after from the **same spot and angle** (use a landmark like a fence post to line them up)
- 1 to 4 extra photos: equipment on site, work in progress, cleanup
- A one-sentence description, the services involved, and whether the location may be named
- Optional short video clip (15–60 seconds, MP4 or YouTube link)

Photo-taking safety: always photograph from a safe distance, never under a tree being worked on.
