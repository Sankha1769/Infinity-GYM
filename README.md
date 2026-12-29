# Infinity Gym — Commercial Fitness Website Concept

> **Portfolio case study / fictional demonstration.** Infinity Gym is not an operating business. Illustrative INR monthly rates (`₹1,499`, `₹2,299`, `₹3,999`) are demo values selected for presentation only — no real payments, memberships, reviews, awards, certifications, statistics, addresses, phone numbers, hours, or staff credentials are fabricated or processed.

Infinity Gym is a responsive static fitness club website built to demonstrate commercial UI/UX judgment, welcoming conversion-focused storytelling, disciplined frontend engineering, and performance-conscious motion design — without frameworks, build steps, or backend lock-in.

---

## Business Problem & Target Audience

Many portfolio gym websites default to dark, aggressive bodybuilding aesthetics that alienate first-time members and make it hard to compare memberships. This project approaches the site the way a real gym owner would evaluate an investment:

- **Beginners & everyday adults** need clear, welcoming explanations of *who each programme is for*, unintimidating photography of real coaching and group energy, and transparent pricing tiers.
- **Experienced lifters & boxers** still see serious strength equipment, racks, heavy bags, and dedicated training zones.
- **Prospective gym-owner clients** can see a clear customer journey from discovery → trust → comparison → enquiry, plus a single editable `data/content.json` file that makes future updates (prices, FAQs, phone, WhatsApp, email, address, hours) straightforward.

### Customer Conversion Journey

1. **Discover** — Five-scene 2.5D walkthrough hero with persistent `Explore Membership`, `Membership` nav link, and `Skip Tour ↓` shortcuts.
2. **Understand** — Warm ivory editorial Training showcase with interactive discipline tags and explicit *"Best for:"* guidance.
3. **Explore** — Charcoal architectural Facilities gallery (5 zones, including an illustrative Reception & Lockers amenity concept).
4. **Trust** — Warm ivory Coaching team (role-based, zero invented names/credentials) + Warm neutral **Member Experience** human storytelling (day-one onboarding, small-group energy, calm recovery space — zero fabricated testimonials).
5. **Compare** — Warm ivory Membership section featuring a **Monthly / Quarterly (3 mo) / Half-Yearly (6 mo) / Annual (12 mo)** billing selector, high-contrast dark cards aligned via **7-row CSS Subgrid**, illustrative INR rates with monthly-equivalent cues, explicit *"Best for:"* lines, and a collapsible comparison table.
6. **Enquire** — Approachable light-neutral Enquiry & FAQ section + validated enquiry `<dialog>` pre-selecting the chosen plan and monthly rate.

---

## Design Philosophy & Colour Rhythm (~60 / 30 / 10)

Instead of making every section black, the layout alternates light neutral editorial grounds with focused dark contrast surfaces and restrained crimson accents:

| Surface Role | Colour | Applied Sections |
|---|---|---|
| **~60% Light & warm neutral** | `#F3F1ED` Warm Ivory · `#EAE6DF` Warm Neutral · `#D0CBC2` Border | Intro, Training, Coaches, Member Experience, Membership ground, Enquiry & FAQ |
| **~30% Dark contrast** | `#0C0D0E` Carbon · `#17191B` Charcoal · `#85888B` Brushed Steel | Header, Hero, Facilities, Membership cards, Closing banner, Footer |
| **~10% Crimson accent** | `#C5172D` Crimson · `#9E1224` Text on light · `#B01327` CTA fill | Wordmark accent, marquee strip, Performance emphasis, underlines, active indicators |

**Typography:** Condensed bold display (`Bahnschrift` / `DIN Condensed`) strictly for major editorial headlines and the typographic `INFINITY GYM` wordmark; clean system sans-serif and **sentence case** for supporting headings, body copy, captions, labels, and FAQs.

---

## Visual Previews (Real Browser Captures)

### Five-Scene 2.5D Hero Walkthrough (Forward → Reverse)

> **Honest framing:** This is a **2.5D scroll-controlled photographic walkthrough** linking five independent `1672×941` illustrative photographs with a coordinated `16vw` structural concrete/steel column and dual `clip-path` masking — not continuous live-action video or a true navigable 3D scene.

![Real forward and reverse browser recording of the five-scene 16vw coordinated column-mask walkthrough](docs/screenshots/hero-walkthrough-recording.gif)

| Scene 1 — Strength Floor (`1440×900`) | Scene 1 — Strength Floor (`1920×1080`) |
|---|---|
| ![Strength floor walkthrough scene at 1440x900](docs/screenshots/hero-strength.png) | ![Strength floor walkthrough scene at 1920x1080](docs/screenshots/hero-strength-1920.png) |

| Transition 1 — Strength → Boxing | Scene 2 — Boxing Studio |
|---|---|
| ![16vw structural column separating Strength and Boxing](docs/screenshots/hero-transition-1.png) | ![Boxing studio walkthrough scene](docs/screenshots/hero-boxing.png) |

| Transition 2 — Boxing → Conditioning | Scene 3 — Conditioning Floor |
|---|---|
| ![16vw structural column separating Boxing and Conditioning](docs/screenshots/hero-transition-2.png) | ![Conditioning floor walkthrough scene](docs/screenshots/hero-conditioning.png) |

| Transition 3 — Conditioning → Mobility | Scene 4 — Mobility & Recovery |
|---|---|
| ![16vw structural column separating Conditioning and Mobility](docs/screenshots/hero-transition-3.png) | ![Mobility and recovery walkthrough scene](docs/screenshots/hero-mobility.png) |

| Transition 4 — Mobility → Coaching | Scene 5 — Personal Coaching |
|---|---|
| ![16vw structural column separating Mobility and Coaching](docs/screenshots/hero-transition-4.png) | ![Personal coaching walkthrough scene](docs/screenshots/hero-coaching.png) |

| Short Laptop (`1280×640`) | Ultrawide (`2560×1440`) |
|---|---|
| ![Conditioning scene on 1280x640 short laptop](docs/screenshots/hero-conditioning-short-laptop.png) | ![Coaching scene on 2560x1440 ultrawide](docs/screenshots/hero-coaching-ultrawide.png) |

### Full-Page Captures & Commercial Sections

| Complete Desktop Homepage (`1440×900`) | Complete Mobile Homepage (`390×844`) |
|---|---|
| ![Full desktop website](docs/screenshots/desktop-full.png) | ![Full mobile website](docs/screenshots/mobile-full.png) |

> *Note on `desktop-full.png`:* Headless full-page screenshots freeze `position: sticky` inside the `420svh` pinned hero track, displaying empty canvas below the sticky hero until the marquee resumes. Live browser scrolling keeps the stage continuously pinned through all five scenes.

| Mobile Hero (Non-Pinned + 5 Zone Pills + Marquee) | Training Showcase (Warm Ivory + Filter Tags) |
|---|---|
| ![Mobile hero with 5 zone pills and wrapped crimson marquee](docs/screenshots/mobile-hero.png) | ![Warm ivory training showcase with discipline tags and Best For guidance](docs/screenshots/desktop-training.png) |

| Facilities Gallery (Charcoal, 5 Concept Zones) | Coaching Team (Warm Ivory, Role-Based) |
|---|---|
| ![Charcoal facilities gallery showing Equipment Area and Reception concept](docs/screenshots/desktop-facilities.png) | ![Warm ivory coaching team](docs/screenshots/desktop-coaches.png) |

| Member Experience (Human Storytelling) | Membership Options (Warm Ivory + Dark 7-Row Subgrid) |
|---|---|
| ![Day-one guidance, approachable group energy, and calm recovery space](docs/screenshots/desktop-experience.png) | ![Desktop membership cards with INR demo pricing](docs/screenshots/desktop-membership.png) |

| Mobile Membership | Enquiry & FAQ (Light Warm Neutral) |
|---|---|
| ![Mobile membership cards with INR demo pricing](docs/screenshots/mobile-membership.png) | ![Light warm neutral Enquiry and FAQ section](docs/screenshots/desktop-visit.png) |

| Validated Enquiry Dialog (`Coaching — ₹3,999/month`) | Closing CTA & Footer |
|---|---|
| ![Membership enquiry dialog showing selected plan and INR price](docs/screenshots/enquiry-dialog.png) | ![Cinematic closing banner and charcoal footer](docs/screenshots/desktop-closing.png) |

| Mobile Navigation Drawer | Custom 404 Page |
|---|---|
| ![Mobile navigation drawer](docs/screenshots/mobile-drawer.png) | ![Custom 404 page](docs/screenshots/404-desktop.png) |

---

## Architecture & JSON-Driven Management

- **Stack:** Semantic HTML5, modular CSS (`tokens.css`, `base.css`, `hero.css`, `sections.css`), vanilla ES5/ES6 deferred JavaScript (`data.js`, `hero.js`, `app.js`), and JSON (`data/content.json`, `asset-manifest.json`, `Assets/06_Walkthrough/scene-manifest.json`). Zero frameworks, build tools, or runtime dependencies.
- **Single Source of Truth:** Edit `data/content.json` once to update:
  - `marquee`, `intro`, `training` (including `suitableFor`), `facilities` (5 zones rendered as a seamless continuous architectural marquee with hover/focus/offscreen auto-pause, `Pause`/`Play` control, and reduced-motion/manual swipe fallback), `coaches`, `experience`, `membership` (including `billingCycles` & numeric INR `prices` formatted via `Intl.NumberFormat('en-IN')` across cards, comparison table, and enquiry dialog), `comparison`, and `faqs`.
  - **`contact` client configuration slots** (`phone`, `email`, `whatsapp`, `address`, `hours`, `mapsUrl`): left empty in this demo so zero fake contact details appear; populate them for a real launch and operational links render automatically inside `#contact-channels`.
- **Walkthrough Engine (`js/hero.js`):** Data-driven N-scene scroll controller (`420svh`, native scrolling, `requestAnimationFrame`, `smoothstep` easing, simultaneous `outClip`/`inClip` locked to the `clamp(140px, 16vw, 250px)` pillar center, `?scene=` direct URL support, `Save-Data` preload guard, non-pinned mobile 5-pill layout, and full `prefers-reduced-motion` fallback).

---

## Verified Cross-Browser & Responsive Audit

Executed in headless **Google Chrome** and **Microsoft Edge** via CDP (`tests/qa-audit.mjs`, full output in [`tests/qa-report.json`](tests/qa-report.json)), served from GitHub Pages subdirectory `/Infinity-Gym/`:

| Check | Google Chrome | Microsoft Edge |
|---|---|---|
| **5 scenes + 4 wipe midpoints** | All 4 `columnVisible: true`, `16%` (`230px`), dual `clip-path` | All 4 `columnVisible: true`, `16%` (`230px`), dual `clip-path` |
| **HUD fit (`1440px` & `1024px`)** | Single line, zero overlap, inside HUD | Single line, zero overlap, inside HUD |
| **Reverse scroll (`0.00`)** | Returned to `strength` (`0.0004`) | Returned to `strength` (`0.0004`) |
| **Direct URL (`?scene=mobility`)** | Jumped to `mobility` (`0.6822`) | Jumped to `mobility` (`0.6822`) |
| **Marquee / Training tags / Facilities** | `--mq-x: -109.2px`, `mobility` tag synced, `facilitiesMarquee` + `Pause`/`Play` + `5` tabs | `--mq-x: -109.2px`, `mobility` tag synced, `facilitiesMarquee` + `Pause`/`Play` + `5` tabs |
| **Member Experience & Contact Config** | `3` unique storytelling cards; empty contact slots hidden | `3` unique storytelling cards; empty contact slots hidden |
| **Membership billing cycles (4 terms)** | `Monthly` / `Quarterly` / `Half-Yearly` / `Annual` synced; all 5 subgrid rows aligned | `Monthly` / `Quarterly` / `Half-Yearly` / `Annual` synced; all 5 subgrid rows aligned |
| **Enquiry dialog preselection** | `Coaching — Annual (₹39,999/year)` + INR options | `Coaching — Annual (₹39,999/year)` + INR options |
| **Mobile hero (`390×844`)** | Non-pinned, `5` wrapped pills, `1` visible scene, switches to `mobility` | Non-pinned, `5` wrapped pills, `1` visible scene, switches to `mobility` |
| **FCP / LCP / CLS / Transfer (localhost)** | `824 ms` / `824 ms` / `0` / `1125 KB` | Measured OK (see `tests/qa-report.json`) |
| **15/15 viewports (`320`–`3440px` + `844×390`)** | **Pass** (exact `widthMatched`, `overflow: false`) | **Pass** (exact `widthMatched`, `overflow: false`) |
| **Images / Console / Network** | `28 / 28` loaded (incl. `5` marquee clones), `0` errors, `0` failed | `28 / 28` loaded (incl. `5` marquee clones), `0` errors, `0` failed |
| **Reduced motion / `file://` check** | `pinned: false` (`820px`) / `pinned: true` (`5` scenes) | `pinned: false` (`820px`) / `pinned: true` (`5` scenes) |

### Honest Limitations

- **Untested browsers/tools:** Firefox, WebKit/Safari, physical mobile hardware, and Lighthouse CLI are not installed in this Windows environment; localhost timings above are unthrottled CDP `PerformanceObserver` measurements, not Lighthouse scores or real-world mobile field data.
- **No live deployment URL yet:** `<link rel="canonical">`, absolute `og:image`, `robots.txt`, `sitemap.xml`, and `LocalBusiness` JSON-LD are intentionally deferred until a real domain and verified business details are supplied.
- **Illustrative media & demo form:** Photographs are illustrative concept imagery (not real staff or locations), and the enquiry form validates locally without transmitting data.

---

## Local Preview & GitHub Pages Deployment

```bash
npx serve .
# or
python -m http.server 8000

# Reproduce Chrome + Edge audit & GIF recording (Node 22+ & Python Pillow)
node tests/qa-audit.mjs
```

All asset paths are relative and case-exact for **GitHub Pages** (`/ (root)` or subdirectory `/Infinity-Gym/`).

---

## Folder Structure

```text
├── index.html                  # Semantic page (5-scene hero, light/dark editorial flow)
├── 404.html                    # Branded custom 404 page
├── favicon.svg                 # Minimal typographic favicon
├── asset-manifest.json         # Complete source-of-truth media manifest
├── .gitignore                  # Repo hygiene
├── data/content.json           # Editable copy, contact slots, programmes, INR plans, FAQs
├── css/                        # tokens.css, base.css, hero.css, sections.css
├── js/                         # data.js (INR formatter + fallback), hero.js, app.js
├── Assets/
│   ├── 01_Hero_Professional/   # Archived prior poster references
│   ├── 02_Training/            # 4 unique discipline photographs
│   ├── 03_Facilities/          # 5 unique zone/amenity concept photographs
│   ├── 04_Coaches/             # 4 illustrative role-only portraits
│   ├── 05_Closing/             # Distinct 1344×756 closing banner WebP
│   ├── 06_Walkthrough/         # Active 5-scene 1672×941 walkthrough + scene-manifest.json
│   └── 07_Experience/          # 3 unique beginner-friendly storytelling WebPs
├── docs/
│   ├── briefs/                 # Archived project briefs
│   └── screenshots/            # Real browser captures & compressed walkthrough GIF
└── tests/
    ├── qa-audit.mjs            # Chrome + Edge CDP audit & GIF recorder
    └── qa-report.json          # Latest verified audit output
```
