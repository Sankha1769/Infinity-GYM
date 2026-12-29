# Infinity Gym — Approved cinematic walkthrough hero

## Mandate

You are working in the EXISTING Infinity Gym static HTML/CSS/JavaScript project. Replace only the previous athlete/deadlift hero with the approved cinematic gym walkthrough. Do not rebuild the rest of the site, alter its visual identity, or remove working features. This is an implementation task: inspect, implement, run, visually verify, and fix defects before reporting completion.

The approved visual reference is the separately supplied `reference-only/walkthrough-preview.mp4` (14.42s, 1600×900, 24fps). It is a motion design guide, NOT a runtime video, source of text, or a looping background. Recreate the experience using native scrolling and the three supplied photo assets. Do not confuse this with true 3D; no unverified video generation or frame interpolation is necessary.

## 1. Preserve and organize the project

- Locate the actual website root containing `index.html`. Inspect `css/hero.css`, `js/hero.js`, `js/app.js`, `js/data.js`, `data/content.json`, `asset-manifest.json`, and the current README before editing. Adapt to the real architecture; do not create a second app.
- Copy the supplied `Assets/06_Walkthrough/` directory into the existing `Assets/` directory. Respect exact filename case. Do not nest Assets/Assets.
- Keep the project static and GitHub Pages-compatible: relative paths, no Python runtime, no backend, no unrelated build tooling, no external library needed for the tour.
- Keep the existing functioning training, facilities, coaches, membership, visit/FAQ, enquiry dialog, accessibility, navigation and contact/demo disclosure unchanged unless an integration defect demands a minimal fix.
- Keep the selectable text wordmark INFINITY GYM, with GYM in crimson. Do not invent a logo or real business credentials.
- Merge the walkthrough media into the existing asset manifest. Use `scene-manifest.json` as a reference/default configuration or merge it into the existing JSON architecture. Do not maintain two conflicting sources of scene copy. If parsing/fetch fails, provide a sensible embedded fallback.
- Keep the reference video OUTSIDE production Assets, do not preload it and do not ship it as a hero dependency. Do not leave a ZIP file, extracted duplicate folder, temporary screenshots or obsolete generators inside the main project folder. Only remove old hero assets after proving no remaining references use them.

## 2. Exact approved desktop composition

Use the established carbon/ivory/red palette, existing quality condensed display type (prefer locally bundled existing fonts), and natural photographic contrast. Hero is full-bleed, begins below the fixed/sticky header, and occupies the available viewport without hiding faces or clipping copy.

- Brand: INFINITY GYM (real selectable HTML text).
- Navigation: Training, Facilities, Coaches, Membership, Visit; header CTA Explore Plans links to Membership.
- One bottom primary CTA: Explore Membership (real anchor or existing membership action).
- Small instruction: Scroll to tour the gym.
- Three restrained progress segments with their names, visually aligned at the bottom on desktop. Make indicators keyboard-accessible buttons only if they actually jump to positions in the tour, with proper labels and focus styles; otherwise use a noninteractive accessible progress indicator. Do not falsely underline Facilities as the active nav section while still in the hero.
- Limit copy to the content supplied below; no filler badges, duplicate headings, gradients on text, excessive taglines, floating equipment, fake stats, glowing cards, or random generic icons.

| Stage | Image | Composition | Heading | Supporting copy |
|---|---|---|---|---|
| Strength floor | Assets/06_Walkthrough/strength.webp | Coach on right; copy on left | BUILD / STRENGTH. | Free weights. Power racks. A dedicated floor for focused lifting. |
| Boxing studio | Assets/06_Walkthrough/boxing.webp | Coach on left; copy on right | FIND YOUR / POWER. | Heavy bags and a dedicated ring. Train technique, footwork and control. |
| Conditioning floor | Assets/06_Walkthrough/conditioning.webp | Coach and air bike on right; copy on left | MOVE WITH / PURPOSE. | Air bikes, rowers and functional equipment. Build the capacity for your next session. |

First heading line ivory #F3F1ED, second line clear saturated crimson #C5172D or a contrast-verified brighter red for text. Preserve legibility using directional scrims on the text side, not a dark overlay across the entire photograph. Do not crop the conditioning coach's head; keep the lens closer to the original framing in that scene. Control font sizes with clamp(); preserve a stable safe-area margin and avoid text touching faces.

## 3. Hero motion — desktop only, real native scroll progress

Use a responsible sticky viewport stage in a scroll section approximately 250–300svh tall (including the pinned stage). Calibrate travel so the tour finishes in roughly 2–3 purposeful scroll gestures, not a long scroll trap. The stage's visible height should account for the actual header and safe areas. The section must remain in normal document flow. Do not hijack wheel/touch events, auto-scroll, lock the body, or animate using elapsed time. Do not implement a slider, autoplay video or slideshow as a substitute.

Compute normalized progress from measured section bounds and sticky stage travel:

- travel = section height - sticky stage height (account for header/sticky top and actual layout).
- progress = clamp((stickyTop - section.getBoundingClientRect().top) / travel, 0, 1).
- On scroll, update through one requestAnimationFrame scheduler; if using smoothing, ease toward the latest scroll target with small bounded lag, time-based delta, and stop the animation loop upon convergence. On resize, recalculate bounds and preserve the appropriate progress.
- Every layer and headline is a deterministic function of the same progress. Reverse scrolling must return to the exact previous camera/transition state; refreshing mid-hero must show the correct state. No cumulative drift, timers, stuck states, or blank frames.

Use the scene-manifest timeline (approximately):
- 0–29%: strength zone push-in, tiny horizontal optical travel; headline already visible from the very start.
- 29–37.5%: physical column occlusion, reveal boxing from left to right. Outgoing text fades before the column reaches it; incoming text appears only when that side is revealed.
- 37.5–62.5%: boxing zone push-in and gentle camera pan; right-hand headline.
- 62.5–70.8%: reverse-direction structural column occlusion, reveal conditioning from right to left.
- 70.8–100%: conditioning zone gentle push-in; left-hand headline. Finish with the coach's head intact and a short stable composition before releasing the sticky stage naturally into Training.

For each stable stage use slow ease-in/ease-out perspective-like scaling and restrained directional translation. Use transforms on media layers independently of all text and navigation. Start with the manifest zoom ranges; adjust framing based on real viewport aspect ratio and head clearance. Anchor X near the composition focus and use a top-biased Y for conditioning.

### Occlusion transitions (mandatory)
The previous video prototype showed a structural column passing in the foreground. Reproduce that, NOT an ordinary image crossfade: two separately clipped background layers and a foreground column with a softly shaded near edge. The incoming image is visible on one side of the moving column, outgoing on the other. The column moves from outside one edge to outside the opposite edge, approximately 20–22% of the viewport wide at mid-travel, tapering toward 9–10% at the ends. Use smoothstep for travel. The column can use the leftmost 10% of conditioning.webp as a near-camera structural texture, clipped within a narrow rectangle, with subtle directional shadow; paint it using CSS background position/size or a small compositor layer. Ensure it reads as a physical foreground object, not a black swipe overlay. Avoid stretching the main gym photos, gaps, double faces, ghosting, harsh wipes, random blur and visible letterbox borders.

The foreground column must not cover the header, CTA, or progress track. Keep these as real HTML above the motion layers. Use CSS clipping/transforms (or a minimal performant compositor only if required), no per-scroll image regeneration. Preserve frame continuity in both directions, especially the release into the next section. Prefer genuine spatial composition over excessive motion.

## 4. Mobile, tablet, short screens, reduced motion

- Desktop walkthrough is opt-in by capabilities: wide fine-pointer screens that have enough viewport height, with `prefers-reduced-motion: no-preference`. Suggested >= 1024px wide, >= 540px tall. Adapt thresholds based on visual QA rather than device name.
- Portrait phone/tablet, coarse-pointer, reduced-motion and Save-Data users get a polished non-pinned hero: first strength photo in a 16:9/full-width editorial crop with the coach visible, heading and primary CTA on a charcoal panel below; optionally show the other two zones as concise static photo-led rows (avoid duplicating the whole Facilities section). Use the original landscape photos rather than zooming them into a poor narrow portrait crop. A custom matching mobile composition is preferable to squeezing desktop text onto a phone.
- Use one semantic H1 (static real HTML) and accessible stage copy; do not repeatedly announce text every frame. Implement the alternate view so inactive layers/content are not focusable or duplicated for screen readers. If adding a skip-tour control, it must lead directly to Training with logical focus. Keep normal cursor.
- Respect reduced-motion preference changes while the page is open. No sticky pin or animated layer in reduced mode. Maintain normal reading order, CTA and nav usability with or without JavaScript.
- Handle 320px phones, landscape phones, short laptops and ultrawides. No horizontal scroll, crop of any heading or coach head, obscured focus, or oversized vertical whitespace. Use the same warm/industrial brand styling throughout.

## 5. Performance and reliability

- All required scene assets already exist as 1672×941 optimized WebPs, about 530 KiB total. Do not generate replacements or inflate to fake 4K. On very large screens, tune the crop and zoom since original photo resolution is finite.
- First image must be rendered immediately as a real HTML image/picture (eager, fetchpriority=high, appropriate dimensions), not hidden pending JS. Load remaining two promptly after first paint/when idle with a safe readiness strategy; never blank the stage while an image loads. If an image cannot load, keep the available static hero and disable motion gracefully.
- Use passive scroll events, a single rAF scheduler, transforms/opacity/clip geometry, stable layout dimensions, and pause expensive work off-screen or when hidden. Avoid continuously running work at rest, layout thrashing, large repeated DOM mutations and dependency bloat.
- Remove obsolete deadlift frame/video loading, old hero listeners, stale classes and references only after verifying all consumers. Retain relevant poster fallback capability for users who cannot run the tour.
- No added loading screen, audio, external models, or payment/order features.
- Confirm normal HTTP serving and GitHub Pages project-subpath serving. No fake SEO rankings, fabricated schema or URLs; retain the existing truthful demo metadata.

## 6. Mandatory visual QA (do not stop after coding)

Use actual browser captures, not mocked images. Compare with the approved motion reference.

1. Run the site, test desktop 1440×900 and 1920×1080 first. Capture and inspect 0%, 15%, 29%, 33%, 37.5%, 50%, 62.5%, 66%, 70.8%, 85%, 100%, release into Training, then reverse to 0%. Include real screenshots of transition midpoints. Verify no abrupt cuts at boundaries, text stays synchronized, and every face remains correctly framed.
2. Capture a real short screen recording of the scroll sequence using browser automation if available. Validate visually rather than comparing only numeric progress. Avoid claiming success from still screenshots alone.
3. Test 320×640, 360×740, 375×812, 390×844, 430×932, 768×1024, 820×1180, 1024×768, 1280×640, 1366×768, 1440×900, 1920×1080, 2560×1440, 3440×1440 and 844×390. Verify actual innerWidth matches the emulated width; check scrollWidth, image decode, real clipping, header and nav behavior. Do not simply hide overflow to mask layout bugs.
4. Test keyboard navigation and mobile drawer, reduced motion and Save-Data/static fallback, image loading failure, click membership CTA from each stage, nav anchor jumps, mid-tour refresh, resize/orientation changes, forward/reverse scroll, and scrolling directly past the hero. Existing Training, facilities, membership comparison, FAQ and enquiry must pass smoke tests.
5. Check console and network for errors and missing assets. Run Lighthouse when available; record real scores and conditions. If tool/browser/device unavailable, label as not tested. Never fabricate passing scores.
6. Review all sections from the perspective of a prospective gym owner viewing the portfolio and a real visitor looking for membership details. Correct all newly introduced integration/visual defects.

## 7. Final documentation and handoff

Only after the implementation passes the above checks:
- Update README.md with accurate architecture, how to run, deployment path, asset manifest, motion approach, known limitations, and real tests.
- Refresh real desktop and mobile screenshots in docs/screenshots/ (hero-strength, hero-boxing, hero-conditioning, hero-column-transition, desktop-full, mobile-hero, mobile-full). Link them as embedded relative images in README, including both small and large screen captures, with concise alt text. Include real scroll capture/GIF only if available and optimized. Do not embed imagined mockups or the reference video as implementation evidence.
- Keep useful previous screenshots for unchanged sections; remove only superseded hero media and check every README link.
- Confirm root hygiene, no nested Assets, no duplicate project, no ZIP files and no unnecessary development artifacts committed. Keep legitimate tests.
- Report the implemented animation precisely: "scroll-synchronized 2.5D photographic walkthrough with foreground occlusion". Do not call it a genuine continuous 3D rendered tour, actual facility footage, or real gym photographs. Illustrative images are generated demo assets.
- Final report: changed files, scene timeline, responsive behavior, actual visual verification evidence, measured performance, failures/untested cases, remaining limitations, and proposed commit message.

Do not declare the hero done unless scrolling visibly drives all three stages. If the primary architecture is blocked, state why and implement a working deterministic alternative instead of silently returning to a static poster. Stop once the approved composition, synchronized native scroll, and responsive fallback are working cleanly.
