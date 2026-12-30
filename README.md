# Infinity Gym — Commercial Fitness Website Concept

**Live Deployment:** [https://sankha1769.github.io/Infinity-GYM/](https://sankha1769.github.io/Infinity-GYM/)

> **Portfolio case study / fictional demonstration.** Infinity Gym is not an operating business. Illustrative INR rates across Monthly, Quarterly, Half-Yearly, and Annual billing cycles are demo values selected for presentation only — no real payments, memberships, reviews, awards, certifications, statistics, addresses, phone numbers, hours, or staff credentials are fabricated or processed.

Infinity Gym is a responsive, zero-dependency static fitness club website built to show how commercial UI/UX judgment, welcoming storytelling, clean engineering, and measured performance work together for a real gym owner.

---

## Real Lighthouse 12.8.2 Audit Results

Run locally against `/Infinity-GYM/` via [`tests/run-lighthouse.mjs`](tests/run-lighthouse.mjs) with gzip text compression and cache headers matching GitHub Pages CDN behavior (full JSON in [`tests/lighthouse-summary.json`](tests/lighthouse-summary.json)):

| Profile | Performance | Accessibility | Best Practices | SEO | FCP | LCP | CLS | TBT |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Mobile** | **99** | **100** | **100** | **100** | `0.9 s` | **`2.3 s`** | **`0.01`** | `20 ms` |
| **Desktop** | **97** | **100** | **100** | **100** | `0.3 s` | **`1.3 s`** | **`0`** | `0 ms` |

---

## Visual Previews & Real Browser Recordings

### Desktop Five-Stage Walkthrough & Mobile Touch Interaction

> **Honest framing:** The desktop hero is a **2.5D scroll-controlled photographic walkthrough** linking five independent `1672×941` illustrative photographs with a coordinated `16vw` structural column and dual `clip-path` masking — not continuous live-action video or a true navigable 3D environment. Mobile (`<= 900px`) uses an independent non-pinned hero with a taller `4:3` trainer crop, left/right touch swipe, and a single-row swipeable scene selector.

| Desktop Five-Scene Walkthrough (Forward → Reverse) | Mobile Hero Touch Interaction (All 5 Scenes) |
|---|---|
| ![Desktop five-scene walkthrough recording](docs/screenshots/hero-walkthrough-recording.gif) | ![Mobile hero five-scene switching recording](docs/screenshots/mobile-hero-interaction.gif) |

### Complete Header-to-Footer Page Captures

| Complete Desktop Homepage (`1920px`) | Complete Mobile Homepage (`390px`) |
|---|---|
| ![Full desktop website at 1920px](docs/screenshots/desktop-full-1920.png) | ![Full mobile website at 390px](docs/screenshots/mobile-full.png) |

> *Note on `desktop-full-1920.png`:* Headless full-page screenshots freeze `position: sticky` inside the `420svh` pinned hero track, displaying empty space beneath the pinned opening viewport until the crimson marquee resumes. Live scrolling keeps the walkthrough continuously pinned across all five scenes.

### Mobile UX & Conversion Highlights

| Mobile Hero (`4:3` Crop + Swipe Selector) | Mobile Navigation Drawer (`>= 44×44` + Focus Trap) |
|---|---|
| ![Mobile-first hero with single-row swipeable selector](docs/screenshots/mobile-hero.png) | ![Refined mobile navigation drawer](docs/screenshots/mobile-drawer.png) |

| Mobile Facilities (Grid-Aligned Swipe) | Mobile Membership (`2×2` Billing Tabs) | Mobile Comparison (Zero Overflow) |
|---|---|---|
| ![Mobile facilities gallery](docs/screenshots/mobile-facilities.png) | ![Mobile membership card and 2x2 billing selector](docs/screenshots/mobile-membership.png) | ![Mobile-friendly comparison table](docs/screenshots/mobile-comparison.png) |

### Desktop Walkthrough Scenes, Column Wipes & Sections

| Strength (`1440×900`) | Transition 1 (Strength → Boxing) | Boxing |
|---|---|---|
| ![Strength scene](docs/screenshots/hero-strength.png) | ![Column wipe 1](docs/screenshots/hero-transition-1.png) | ![Boxing scene](docs/screenshots/hero-boxing.png) |

| Transition 2 (Boxing → Conditioning) | Conditioning | Transition 3 (Conditioning → Mobility) |
|---|---|---|
| ![Column wipe 2](docs/screenshots/hero-transition-2.png) | ![Conditioning scene](docs/screenshots/hero-conditioning.png) | ![Column wipe 3](docs/screenshots/hero-transition-3.png) |

| Mobility & Recovery | Transition 4 (Mobility → Coaching) | Personal Coaching |
|---|---|---|
| ![Mobility scene](docs/screenshots/hero-mobility.png) | ![Column wipe 4](docs/screenshots/hero-transition-4.png) | ![Coaching scene](docs/screenshots/hero-coaching.png) |

| Training Showcase (Warm Ivory) | Facilities Marquee (Grid-Aligned) | Coaching Team (Warm Ivory) |
|---|---|---|
| ![Training showcase](docs/screenshots/desktop-training.png) | ![Facilities marquee aligned flush with heading](docs/screenshots/desktop-facilities.png) | ![Coaching team](docs/screenshots/desktop-coaches.png) |

| Member Experience (Human Storytelling) | Membership (4 Billing Cycles, 7-Row Subgrid) | Enquiry & FAQ (Light Neutral) |
|---|---|---|
| ![Member experience section](docs/screenshots/desktop-experience.png) | ![Membership options with billing cycle selector](docs/screenshots/desktop-membership.png) | ![Enquiry and FAQ section](docs/screenshots/desktop-visit.png) |

| Validated Enquiry Dialog (`Coaching — Annual`) | Closing CTA & Footer | Custom 404 Page |
|---|---|---|
| ![Enquiry dialog showing Coaching Annual](docs/screenshots/enquiry-dialog.png) | ![Closing CTA and footer](docs/screenshots/desktop-closing.png) | ![Custom 404 page](docs/screenshots/404-desktop.png) |

---

## Key Features & Engineering Highlights

- **~60 / 30 / 10 Warm Editorial Palette:** ~60% Warm Ivory (`#F3F1ED`) & Warm Neutral (`#EAE6DF`), ~30% Carbon/Charcoal (`#0C0D0E` / `#17191B`) & industrial gym photography, ~10% Crimson (`#C5172D` / `#9E1224` / `#B01327`) accents.
- **Self-Hosted SIL OFL Fonts:** Variable WOFF2 subsets (`fonts/oswald-var-latin.woff2` `21 KB` + `fonts/inter-var-latin.woff2` `48 KB`) preloaded locally with `font-display: swap` — consistent rendering across Windows, Android, iOS, and macOS with zero external CDN requests.
- **Responsive Media (`srcset` / `sizes`):** All five walkthrough scenes and the closing banner include crisp `-800.webp` mobile variants (`26–42 KB`, up to **81% smaller** than `1672w` desktop frames). Scenes 2–5 use `loading="lazy"` on initial load and eager background decode only on desktop non-`Save-Data` connections.
- **Single-Source JSON Architecture:** `data/content.json` drives the marquee, intro, training (`suitableFor` + single-interface mobile tags), 5 facilities (grid-aligned desktop marquee + `Pause`/`Play` + native mobile swipe), 4 role-based coaches, 3 welcoming Member Experience cards, 4 membership billing cycles (`Monthly`, `Quarterly`, `Half-Yearly`, `Annual`) across 3 plans (`Foundation`, `Performance`, `Coaching`), comparison matrix, FAQs, and empty config-ready `contact` slots (`phone`, `email`, `whatsapp`, `address`, `hours`, `mapsUrl`).
- **Complete SEO & GitHub Pages Compatibility:** Verified canonical URL, absolute Open Graph & Twitter Card metadata, `robots.txt`, `sitemap.xml`, truthful `WebSite` JSON-LD, custom `404.html` (`noindex`), `viewport-fit=cover` safe-area support, and case-exact relative paths.

---

## Verified Cross-Browser & User Journey Audit

Executed in headless **Google Chrome** and **Microsoft Edge** via CDP ([`tests/qa-audit.mjs`](tests/qa-audit.mjs), full output in [`tests/qa-report.json`](tests/qa-report.json)):

- **16/16 exact viewports (`widthMatched: true`, `overflow: false`):** `320×640`, `360×740`, `375×812`, `390×844`, `414×896`, `430×932`, `768×1024`, `820×1180`, `1024×768`, `1280×640`, `1366×768`, `1440×900`, `1920×1080`, `2560×1440`, `3440×1440`, `844×390`.
- **Fonts & SEO:** `["Oswald", "Inter"]` loaded; `canonical`, `og:image`, `twitter:image` exact; `robots.txt` & `sitemap.xml` HTTP `200`.
- **User Journeys A–G:**
  - *A (Membership → Compare → Enquire):* All 4 billing cycles synced across cards, 7-row CSS Subgrid, comparison table, and `<dialog>` (`Coaching — Annual (₹39,999/year)`); empty validation & transparent demo confirmation verified.
  - *B (Mobile Drawer):* `6` items, all `>= 44×44`, zero duplicate `Explore Membership`, `body.nav-open` scroll-lock, `Tab` focus trap, `Escape` restores focus to `#nav-toggle`.
  - *C (Training):* Tag click switches image & `aria-selected`; redundant accordion triggers hidden on mobile.
  - *D (Facilities):* First card pixel-flush with `#facilities-heading` (`104px === 104px`), `aria-hidden` clone, `Pause`/`Play` toggle, native manual swipe on mobile.
  - *E (Hero Scene Switching):* Desktop 5 scenes + 4 `16vw` wipes + reverse scroll (`0.0004`); mobile single-row `>= 44px` pills + touch swipe.
  - *F (FAQ → Enquiry):* Accordion toggles cleanly; empty `contact` slots remain hidden.
  - *G (Reduced Motion & Offline `file://`):* `prefers-reduced-motion` disables pinning (`relative`, `820px`); `file://` fallback loads cleanly.
- **Zero errors:** `28/28` HTTP images loaded (`0` broken), `0` console errors, `0` failed requests.

### Remaining Limitations

- **Untested engines/devices:** Firefox, WebKit/Safari, and physical mobile hardware were not installed/available in this Windows environment, so no untested claims are made.
- **Local Lighthouse run:** Scores above were measured against a local gzip-enabled static server matching GitHub Pages compression; real-world mobile field CrUX data will vary by user network and device.
- **Illustrative concept media & demo form:** All photographs are illustrative (not real staff/venues), rates are demo INR values, and the enquiry dialog validates locally without transmitting data.

---

## Local Setup & Reproduction

```bash
# Serve locally with any static server
npx serve .

# Reproduce Chrome + Edge audit & GIF recordings (Node 22+)
node tests/qa-audit.mjs

# Reproduce Lighthouse Mobile + Desktop audits
node tests/run-lighthouse.mjs
```

---

## Technology Stack & Folder Structure

HTML5 · Modular CSS3 (`tokens`, `base`, `hero`, `sections`) · Vanilla JavaScript · JSON · Self-hosted WOFF2 (`Oswald` + `Inter`) · GitHub Pages

```text
├── index.html                  # Main semantic page (SEO, srcset, 5-scene hero)
├── 404.html                    # Custom branded 404 page (noindex)
├── robots.txt                  # Search crawler config + sitemap URL
├── sitemap.xml                 # Canonical sitemap for GitHub Pages URL
├── favicon.svg                 # Minimal typographic favicon
├── asset-manifest.json         # Source-of-truth media manifest
├── fonts/                      # Self-hosted SIL OFL Oswald & Inter WOFF2
├── data/content.json           # Editable copy, contact slots, 4 billing cycles, FAQs
├── css/                        # tokens.css, base.css, hero.css, sections.css
├── js/                         # data.js, hero.js, app.js
├── Assets/                     # Optimized WebP media (incl. -800.webp mobile variants)
├── docs/screenshots/           # Real Chrome captures + desktop & mobile GIFs
└── tests/                      # qa-audit.mjs, run-lighthouse.mjs, JSON reports
```
