# INFINITY GYM — Master Implementation Prompt for Antigravity

## Objective

Build a complete, commercial-quality, responsive static fitness club website named **Infinity Gym**. Treat it as a portfolio demonstration of a real gym website, not a dashboard, template, or e-commerce application. Use the supplied asset ZIP. Prioritize an excellent first impression, clear information architecture, credible photography, and purposeful cinematic motion. Do not make a logo symbol: the visible name **INFINITY GYM** is the wordmark, rendered directly in HTML as selectable text.

Do not redesign the hero into a standard split-screen hero, slider, generic landing-page card, or autoplay video. The approved direction is a scroll-synchronized 360-degree rising camera movement around an athlete performing a deadlift, with synchronized typography.

## 1. Assets and brand system

1. Extract the asset pack outside the project root, then copy the supplied `Assets/` contents into the project. Preserve exact paths and case. Do not place the ZIP, duplicate project copies, temporary render files, Python scripts, or unreferenced assets inside the production repository.
2. Use the asset manifest as the single source of truth for the photographic paths. Use the separately named WebP training, facilities, and coach portraits. Do not substitute, repeat, or use generic stock images.
3. Brand colors: near-black #0C0D0E, charcoal #17191B, steel #282B2E, warm white #F3F1ED, primary crimson #C5172D, dark red #8E1122. Use crimson intentionally on CTA buttons, active states, small rules, and the environment lighting. Use restrained red accents rather than a red overlay on every photograph. Verify WCAG contrast; use sufficiently dark button backgrounds and lighter accessible red for small text on dark backgrounds.
4. Create a powerful, narrow display type system with a clean sans-serif for body text. Use commercially usable locally hosted WOFF2 fonts if available; otherwise use system fonts. Avoid exaggerated letter spacing, template-like eyebrow headings, filler badges, decorative numbering, huge unnecessary gaps, glass cards, excessive gradients, and repetitive marketing copy.
5. Make the header wordmark purely text: INFINITY in warm white, GYM in crimson (or warm white with a restrained crimson underline if contrast dictates). No IF icon, infinity symbol, monogram, or generated logo file. Use a simple typographic favicon only if needed.
6. No invented reviews, results, trainer certifications, actual addresses, telephone numbers, hours, or claims about a real business. Coach images are illustrative. If content is missing, mark the demo transparently in the relevant location and omit unsupported contact methods.

## 2. Hero — exact interaction and camera requirements

The asset `Assets/01_Hero/orbit-motion-reference.gif`, the 16 ordered WebP keyframes, and `orbit-preview.mp4` are a **motion reference**, not a high-resolution continuous production video. The generated camera progression visually visits front, both sides, rear, and front; it is not measured 3D footage. Use the high-resolution desktop/mobile poster for first paint and fallback.

The opening shot has the athlete exactly centered in the screen, crouching with the barbell at the bottom. As the visitor scrolls, the barbell rises with the athlete, and the **camera moves around the stationary athlete** in a continuous single-direction orbit while gradually increasing elevation. The camera starts at barbell/floor height and ends at head height. The subject must not simply rotate on the spot. The final face is centered and holds steadily.

| Scroll | Camera/action | Typography |
|---|---|---|
| 0–18% | Centered low front shot, athlete grips barbell and begins lifting | BUILT. |
| 18–40% | Pass first side, lifting toward lockout | FOR STRENGTH. |
| 40–60% | Rear view, camera at approximately waist/torso height | FOR POWER. |
| 60–82% | Continue around opposite side, rise toward chest and shoulders | FOR DISCIPLINE. |
| 82–100% | Gradually reach front and dolly toward head; head-level finish | BUILT FOR THE WORK. |

**Non-negotiable final transition:** the previous prototype had an abrupt cut from full body to face. Do not repeat it. Between 70% and 100%, move continuously from torso framing to chest, shoulders, then head. Keep the same person, location, color temperature, lighting direction, camera direction, and body position; do not change identity, pose suddenly, jump in camera angle, or insert a separate portrait. The head should grow progressively in the composition. Use matched exposure and focal-length progression. No last-frame freeze replacement with an unrelated still. Hold the final frame for a small amount of scroll, ease the text into place, and release the pinned hero naturally into the next section rather than snapping or cutting to black.

If the available generator or renderer can create a coherent high-resolution single-take 360-degree camera sequence, generate it before implementation. Target a silent 8–12-second master at 1920x1080 or higher, 24–30 fps; 120–240 evenly sampled frames are appropriate for scrub playback. Export optimized WebP/AVIF frames or an accurately seekable video. The original 16-frame reference is suitable for prototyping only. Optical-flow interpolation may introduce distorted limbs or equipment; inspect every segment and reject visible morphing. CSS easing alone cannot fix a cut baked into source material. If a suitable production sequence cannot be generated, explicitly state the limitation and keep the poster or mark the motion as a prototype instead of claiming production-quality true 3D or 360-degree footage.

### Scroll implementation

- Use a sticky full-viewport stage, with a finite scroll range (approximately 300–380vh on desktop, adjusted after testing). Use native scrolling; no trapping, forced wheel movement, autoplay, loop/reset, or invisible scrollbars. Keep a visible logical navigation and keyboard skip link.
- Map scroll progress [0,1] to the exact master frame/time. Use requestAnimationFrame, interpolation over small transitions and directional opacity/transform for HTML text. Avoid delayed easing that makes backward scroll feel wrong. Fully reversible.
- Text stays readable and shifts to available negative space opposite the subject composition, with approximately 180–350 ms of crossfade/position change. At opening and end, align centered in a clear safe zone and do not cover her face or the barbell. At quarter-turns place headline on right/left depending on actual composition. Do not make the physical camera orbit fake by shifting a square image across the screen or rotating the entire HTML canvas.
- Prefer a single full-bleed cinematic image with natural frame framing, not an enlarged duplicate background and visible square photo seam.
- Keep heading text as real semantic HTML (h1 includes brand/hero meaning), not embedded pixels. Use labels only where useful. Give the user a concise scroll cue, a normal cursor, and a visible "Explore training" or "Membership" link.
- Preload the poster; progressively load the frames around the current position, use a bounded decoded-frame cache, and display poster until enough frames are ready. Do not fetch hundreds of full images at initial paint. Cancel RAF/observers when hero leaves screen and pause on hidden tabs. No JS required to see the site's information.
- Use `prefers-reduced-motion` and reduced data/device fallbacks: no forced scrolling or full-screen pin, hero poster and all readable content, no continuous motion. On mobile use the supplied mobile poster or a deliberately optimized shorter animation if genuinely smooth, with normal swipe/scroll, readable text, and CTA. Never stretch or crop faces badly.
- Test at 0%, 10%, 25%, 50%, 75%, 82%, 88%, 94%, 100% and reverse. Capture actual screenshots and a real recording. In particular inspect frame-by-frame from 75% to the start of the training section for changes in scale, light, anatomy, face continuity, text overlap or jump cuts. Check back/forward navigation, resize and fast scroll.

## 3. Website sections and navigation

Create a complete one-page experience with meaningful sections:
- Sticky header: INFINITY GYM wordmark, Training, Facilities, Coaches, Membership, Visit. Responsive mobile nav with accessible open/close state and Escape support. Logo returns to top. No inactive links.
- Cinematic hero as specified.
- Training: four distinct editorial photos from `Assets/02_Training/`: Strength, Conditioning, Boxing, Mobility. Clear descriptions and optional accessible details expansion. Desktop restrained image reveal on scroll with contrasting typography; no crowded cards or moving text that interferes with reading.
- Facilities: use four separate images from `Assets/03_Facilities/` for a full-width editorial photographic gallery showing free weights, cardio, boxing studio and equipment. Allow clear swipe or pagination if actually needed; normal static grid on small screen/reduced motion.
- Coaches: use the four illustrative portraits from `Assets/04_Coaches/`. Identify roles rather than real names or qualifications unless provided. Keep imagery visually consistent and use balanced image crops.
- Membership: simple transparent plan comparison / introduction. If real prices or terms have not been supplied, do not fabricate them. Use information requests rather than fake payment or subscriptions. Make the demo status clear.
- Visit & FAQ: purposeful information about training enquiry and what to expect, expandable FAQ that works with keyboard. No fake map, address, phone, contact form success, reviews or schedule. If future real contact information is configured, make phone/email links clickable. For this static demo, any enquiry action must clearly indicate what it can and cannot do.
- Footer: useful sections, demo disclosure, appropriate dynamic copyright year. No dead links or placeholder social icons.

## 4. Animation and interaction quality

Desktop: use intentional scroll-linked visual transitions, layered parallax within safe bounds, photo reveals using clipping/masking and controlled scale, typographic movement, subtle red underline/hover response, restrained staggered entry, and natural sticky-to-normal transitions. Use one visual climax (the hero), not distracting effects in every section. Keep navigation, buttons and copy stable and readable. Do not use generic scroll-in animation on every block. No custom cursor, excessive glow, bouncing, floating cards, decorative progress bars or motion for motion's sake.

Touch/mobile: smooth ordinary touch scrolling, ≥44px touch targets, no hover-only controls, no fixed overlays covering content, no overflow, no hover-driven shifts. Design for all screens from mobile portrait to ultrawide and short laptops.

## 5. Engineering and deployment

Use semantic HTML5, CSS and modular vanilla JS (or preserve an existing lightweight compatible setup), static JSON for editable training/facilities/coach content, and local assets. The asset manifest contains actual file paths; use a single data source for repeatable content and safe text insertion. Do not introduce a backend, database, checkout, Python setup or unnecessary package tooling. Prefer a straightforward static deploy on GitHub Pages with relative asset paths, case-sensitive resolution, no runtime network dependency other than explicit external links. Use a safe direct fallback if JSON loading fails; explain that fetch requires HTTP serving rather than file://.

Use sensible project folders: index.html, css/, js/, data/, Assets/, docs/, README.md, 404.html. Keep third-party dependencies minimal and license-compliant. Add SEO title, description, semantic headings, meaningful alt text, OG preview, and truthful structured data for a fictional design demonstration; no fake LocalBusiness details. Add canonical URLs and sitemap only after the actual public URL is known. Provide a branded 404.

## 6. Verification and handover

Do not claim a 10/10 or production readiness without evidence. Verify the live implementation at 320, 360, 390, 430, 768, 1024, 1280, 1440, 1920, 2560px, short laptop and landscape phone viewports. Inspect actual screenshots, especially the ending animation. Check zero horizontal overflow, no broken links/images, no console errors, accurate file casing, contrast, keyboard interaction, focus states, reduced motion, an understandable mobile menu, and fast-scroll frame integrity. Run available Chromium, Firefox, and WebKit tests; explicitly disclose unavailable browsers/devices. Run Lighthouse when available and report **actual** scores and conditions, not predictions. Measure mobile first-paint/LCP with the hero poster; defer heavy frames and below-fold imagery.

Finally update README.md with actual desktop and mobile screenshots captured from the final site, plus a recording or contact sheet of hero key stages (0%, 25%, 50%, 75%, 100%) from the running implementation. Link screenshots under docs/screenshots/ using relative paths, include the stack, file structure, accurate animation implementation, how to run with a static server, GitHub Pages deploy notes, testing results, known limitations, and list any generated illustrative assets. Remove test scripts, generated duplicates, archives and temp files from the production root; keep purposeful QA scripts only under a clearly named test directory. Do not delete user content.

Proceed in this order: verify assets → establish design system → implement hero and validate continuity → implement remaining sections → responsive/accessibility/performance QA → actual screenshots and README → final honest summary. If the hero source is not production-quality, say so and do not conceal it with a cut.
