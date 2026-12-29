# Infinity Gym — five-scene hero, membership pricing and editorial marquees

Act as a senior commercial UI/UX designer, creative motion developer and frontend QA engineer. Work on the EXISTING Infinity Gym static website. This is a targeted refinement, not a replacement of its design or architecture. Retain the recently fixed coordinated 16vw structural-column transition, opaque header, stable membership CTA, photography, mobile fallback and every working interaction.

## 1. Install supplied assets

Copy only the contents of the supplied Assets/06_Walkthrough folder to the existing folder of the same name. Do not replace the whole directory. Preserve existing boxing.webp and conditioning.webp.
- strength-close.webp: new opening composition with a more prominent coach.
- mobility.webp: new dedicated mobility and recovery studio.
- coaching.webp: new personal coaching scene.

Keep exact case-sensitive relative paths. Merge the supplied scene and pricing examples into the project's existing JSON files and asset-manifest.json. Do not maintain conflicting duplicate configurations, hardcode the prices in multiple places, add ZIPs to the repo, or generate substitutes. These are illustrative demo photographs, not real facility or staff photography.

## 2. Fix the first scene and expand the hero to five stages

The current opening shot makes the strength coach too small compared with the other trainers. Use strength-close.webp. At 1440×900 and 1920×1080 the coach should be immediately noticeable on the right, realistically proportioned and occupy roughly 65–80% of the visible scene height, with a complete head and generous top clearance. Preserve recognizable strength equipment and the quiet left area for type. Do not just use a large CSS zoom on the original distant shot, which crops the gym and lowers quality.

Use this five-scene order:

1. Strength — BUILD / STRENGTH.
   Left heading; prominent coach right. Free weights, power racks and space for focused lifting.
2. Boxing — FIND YOUR / POWER.
   Right heading; boxing coach left. Heavy bags, a dedicated ring, and technique work.
3. Conditioning — MOVE WITH / PURPOSE.
   Left heading; conditioning coach and cardio equipment right. Air bikes, rowers and functional equipment.
4. Mobility & Recovery — MOVE / BETTER.
   Right heading; coach left demonstrating mobility. A dedicated space for movement preparation, mobility work and recovery.
5. Personal Coaching — TRAIN WITH / GUIDANCE.
   Left heading; trainer and member right. Individual guidance and structured training support.

Use the existing visual system: condensed ivory headings with crimson second line, directional scrims only where required, charcoal/steel surfaces and consistent safe margins.

## 3. Scroll motion

Generalize the existing scroll engine instead of duplicating hardcoded three-scene conditionals. Use the five-scene data array to calculate state and render four transitions. Keep the existing 16vw pillar limit (clamp(140px,16vw,250px)), realistic texture, simultaneous incoming/outgoing clipping and smoothstep travel. The incoming and outgoing visible regions must meet beneath the column with no seams. Match column movement and clip direction across all four transitions; verify reverse scrolling.

A suggested normalized scroll schedule is:
- Strength: 0–15.5%; transition to Boxing 15.5–21%.
- Boxing: 21–35.5%; transition to Conditioning 35.5–41%.
- Conditioning: 41–55.5%; transition to Mobility 55.5–61%.
- Mobility: 61–75.5%; transition to Coaching 75.5–81%.
- Coaching: 81–100%, ending with a short stable frame before natural release.

Tune total scroll travel proportionally to five scenes, approximately 360–430svh total section height including stage; avoid a long scroll trap. Native scrolling only. Test both slow and fast wheel movement; smooth brief camera follow-through is acceptable, but never lose synchronization or delay the next section.

Each image's zoom, focal point and position must be configured individually. Use modest camera push-in and subtle lateral travel, with real headroom for every person, no blank frames, no over-darkening or smeared column. Keep the persistent Explore Membership CTA, scroll instruction and Skip Tour action in a stable HUD (not per-scene buttons). The five-stage progress should show the five descriptive labels or a compact numbered indicator with accessible stage names, fit without clipping and let keyboard users jump to a valid stage. Support direct stage links, resize, refresh mid-tour and reverse scrolling.

On mobile/coarse pointer/reduced motion, avoid five fullscreen pinned panels. Use the strong first image and a compact accessible zone strip or native swipeable preview, with readable copy and easy access to Training and Membership. No hidden interactive duplication. If an image or JS fails, show a working static hero. Do not add an autoplay background video.

## 4. Add premium fitness marquee and useful tags

Add ONE bold, editorial, full-width crimson strip immediately after the hero pin releases and before the Training section, with compact ivory typography, diagonal separators or a slim steel rule. Suggested copy:

STRENGTH TRAINING  /  BOXING  /  CONDITIONING  /  MOBILITY  /  PERSONAL COACHING

Make the belt move horizontally as the visitor scrolls through its viewport, at a calm rate; optionally allow native manual swipe. Movement is decorative, not essential navigation. A static wrap or native horizontal strip must be available on small screens and reduced-motion mode. If using continuous autoplay instead of scroll-linked motion, provide an accessible pause mechanism, stop while focused/hovered and when offscreen, and stop for reduced motion. Do not make visually duplicated content repeat to screen readers. No distracting animation across the hero headline.

Add compact, functional training tags underneath the Training introduction for Strength, Conditioning, Boxing and Mobility & Recovery. Selecting a tag must activate the corresponding existing programme and imagery without a page reload. Tags are navigation, not decorative pills; use thin borders, readable text, clear focus and active states, correct ARIA semantics, and clean horizontal wrapping/swipe on mobile.

Do not add multiple unnecessary ticker strips or generic slogans, fake awards, or random icons. Keep the crimson accent restrained elsewhere; do not create a fully red website.

## 5. Membership — sample pricing

The website is a fictional portfolio demo. Add editable illustrative INR monthly rates to the existing membership JSON source of truth:
- Foundation: ₹1,499/month — strength, cardio and mobility access for independent training.
- Performance: ₹2,299/month — Foundation plus conditioning and boxing access and structured training support.
- Coaching: ₹3,999/month — complete club access with individual coaching and guided training support.

These prices are DEMO values selected for presentation purposes, not actual business quotes. Add a single clear disclosure near the plans: "Illustrative demo prices. No payments or memberships are processed." Keep footer disclosure consistent (no longer claim prices are omitted). Do not invent taxes, joining fees, discounts, durations, cancellation terms or availability. Do not add checkout, payment, or booking. The existing enquiry dialog stays a transparent non-transmitting demo, and should show the selected membership name and monthly price from JSON.

Design the plan price as prominent ivory condensed typography, with a smaller /month label, aligned baselines, equal card heights, aligned features and CTAs, a restrained crimson Performance emphasis, good contrast, and no fake popularity labels. Include corresponding prices in the comparison table, responsive cards and enquiry preselection from the same data. Use Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:0}) or equivalent consistent formatting. Must not break the existing comparison toggle.

## 6. Website cohesion

Preserve the successful existing Training, Facilities, Coaching, FAQ and closing sections. Cross-check that the new Mobility & Recovery and Personal Coaching scene labels correspond to real content and link destinations on the existing website. Keep facilities cards visually distinct rather than reusing the hero photographs. Refine excessive negative space, paragraph readability, alignment, CTA hierarchy and card heights where needed. No AI-slop visual elements: no gradient text, unnecessary decorative labels, fake reviews, giant shadows, fabricated statistics, unnecessary glassmorphism, or endless motion. Make the wordmark selectable and retain the normal mouse cursor.

## 7. Performance and verification

Retain HTML, CSS and vanilla JS, JSON-driven content, and GitHub Pages subdirectory compatibility. No Python runtime or new frameworks required. Load the first photo eagerly with dimensions and fetchpriority=high; load/decode the remaining four before showing them, without delaying first meaningful paint or causing blank transitions. Optimize WebP, lazy-load below-fold imagery, use one passive/rAF scroll scheduler, and stop work offscreen or when settled; avoid unnecessary layout recalculation. No unrelated files in root. Avoid removing original assets without checking references.

Capture ACTUAL browser images at all five stable scenes and all four transition midpoints. Record the five-stage scroll sequence in forward and reverse. Test 320, 360, 375, 390, 430, 768, 820, 1024, 1280×640, 1366, 1440, 1920, 2560, 3440, and landscape 844×390. Check real viewport width, no overflow, full head framing, visible prices, tags matching programmes, correct enquiry plan, reduced motion, keyboard navigation, mobile menu, missing-image fallback, no console/HTTP errors and SEO consistency. Verify Firefox/Safari if available; label untested cases honestly. Run Lighthouse when actually available, not invented scores.

Refresh README.md with genuine desktop and mobile full-page and hero screenshots, all five stages, transition, and membership. Use relative paths and verified links. Record a compressed motion clip or GIF for docs only, not a production dependency. Keep docs concise and actual results accurate. Delete stale captures only after verifying no references remain. Report modified files, actual test results, limitations and proposed commit message.

Do not mark completion before all five hero scenes actually appear under scrolling, all four transition masks work both directions, prices are visible and sourced from JSON, and the new tags work. No claim of true 3D or real gym facilities: this remains a photographic 2.5D portfolio showcase.
