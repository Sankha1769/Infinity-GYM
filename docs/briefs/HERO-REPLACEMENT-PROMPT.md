# Infinity Gym — professional hero replacement

Keep the current Infinity Gym website and red/charcoal identity. Do not redesign the remaining sections in this pass.

Replace the old hero, including its poster and mobile fallback. The user selected the professional female athlete direction. Use the new full-coverage crew-neck black T-shirt, full-length athletic pants, black footwear and securely tied hair. Focus on strength, equipment, commitment and technique; avoid body-focused/glamour framing. No new symbol or logo; INFINITY GYM remains typographic.

The new asset folder is `Assets/01_Hero_Professional/`. Copy it into the existing Assets directory and update asset-manifest.json and the code referencing hero poster and mobile poster. Use relative case-sensitive paths. Do not copy this ZIP into the project.

## New assets and creative staging

- `hero-desktop.webp` — opening landscape poster, centered low-angle athlete and barbell.
- `hero-mobile.webp` — portrait crop of the opening photo.
- `storyboard/025-first-side.webp` — first side profile, lifting; text on right.
- `storyboard/050-rear.webp` — rear view; place text away from body/weights.
- `storyboard/075-opposite-side.webp` — opposite profile, completed lift; text on left.
- `storyboard/085-front-wide.webp` — return to front wide view.
- `storyboard/090-front-medium.webp` — approaching upper body.
- `storyboard/100-head-level.webp` — centered head-and-shoulders portrait with clear negative space.

The seven landscape images are separately generated visual references at 1672×941. They are not synchronized 3D render frames; environment geometry, scale and anatomy are not guaranteed to match between them. **Do not simply crossfade them into each other or use them as the final scrub sequence.** Do not upscale the old 312×312 sequence or pretend these stills solve continuity.

## Required production motion source

Create or obtain a coherent rendered/filmed 16:9 single-take camera master based on these references: 1920×1080 minimum, 24–30 fps, 8–12 seconds, silent. Must preserve the same athlete, apparel, barbell, lighting and actual gym geometry throughout. A genuinely continuous 360° camera orbit cameras around the athlete while rising from barbell/floor height to head height; the stationary athlete lifts once. Follow the first side, rear, opposite side and centered front. At 70–100%, smoothly take the camera from wide to medium and portrait; avoid abrupt cuts and aggressive zoom. Do not alter the pose or direction so that the athlete appears to rotate in place. Keep subject and equipment anatomically plausible. If no capable continuous renderer/video-generation tool or actual footage is available, pause and clearly report the blocker. Use the new professional poster as a functional fallback; do not reintroduce low-quality crossfades or claim that seven reference photos constitute smooth 360° footage.

## Implementation

1. Match the first paint to the first frame of the new continuous master. The initial hero and motion sequence must use the same environment and composition. No sharp poster dissolving into a blurry circular mask.
2. Use a full-bleed 16:9 cinematic frame visibly extending to the full stage edges throughout. Do not use a circular or radial vignette, blurred duplicate body background, or significant masking around the athlete. Dynamic image composition should result from camera movement, not from translating a square picture.
3. Native scroll drives the camera master progress, reversible in both directions. Use accurately seekable video or frame sequence (120–240 suitable sampled frames after verifying the source). Design the sticky stage around the header height; head and bun must never be covered by the header, including at short laptop and ultrawide sizes.
4. At 0%: BUILT. centered in a safe area. At 25%: FOR STRENGTH. on the right. At 50%: FOR POWER. offset to the open area. At 75%: FOR DISCIPLINE. left. At 85–100%: BUILT FOR THE WORK. in a safe lower or side region that never covers face or barbell. Keep an appropriate readable typographic hierarchy; move headlines using scroll-linked timing with restrained transitions. Maintain a clear navigation CTA and avoid overlaying duplicate buttons everywhere.
5. Use the supplied mobile poster, accessible reduced-motion and reduced-data poster fallback. Do not lock scroll; keep semantic content. Preload poster, defer later motion frames, bound decode cache, pause work outside the hero. Maintain stable layout, responsive safe margins, accessibility and offline/static compatibility.

## Acceptance and validation

- At 0%, 25%, 50%, 75%, 85%, 90%, and 100%, the hero is visually sharp and reads as one scene; both sides, rear, and front are visible.
- No ghosted/doubled faces, contradictory barbell or body geometry, change of clothing, sudden light change, radial vignette or shrunken square photograph.
- No jump from full-body to head crop, no head hidden under the header, no pop or abrupt transition into the following crimson section.
- Native smooth scroll forward and backward; normal fallback for mobile, reduced-motion and low-data. Inspect 320px–2560px, especially 1440×900, 1920×1080, short laptop and ultrawide.
- Test the actual site in supported browsers; verify console, asset loading, accessibility, overflow and performance. If high-resolution continuous motion is unavailable, report this truthfully, use static fallback, and don't present a score or invented success.
- Update README with actual desktop/mobile captures, the actual hero recording and limitations. Remove obsolete hero images only after confirming no remaining references; retain the rest of the existing site and design.
