# Claude handoff — Nexus Lab Space / Coral modularity
Copy the following brief into Claude with the entire kit folder available.

## Prompt
Integrate the supplied staghorn coral proof of concept into the existing
Nexus Lab Space biological strategies component. Inspect the current project
first, find the coral component, and preserve its surrounding layout, typography,
copy, other organisms, and unrelated functionality. Do not publish without review.

Use the supplied original vector assets, not an emoji, generic tree, stock image
or a fresh generated coral. Use the existing site's deep-sea teal and paper
palette and match its design system. Retain the illustration's branch structure
and use the separate anatomy schematic as optional expandable detail. Keep the
scientific name italicized. Preserve the transparent SVG so the site can own
the background. The PNG is a fallback, not an interactive asset.

### Integration contract
- Inline staghorn.svg, whose viewBox is 0 0 940 650; use width:100%, height:auto.
- Group #nl-colony contains 20 .branch groups. Each has stable nl-{branch-name}
  ID, .tissue, .radial-corallites, .texture and .axial. Each branch owns a clip
  path; #nl-front-main contains one .loss-patch inside the clip.
- Keep painter order; globally sorting the groups by component type breaks
  occlusion. Prefix every ID and corresponding URL/ARIA reference per component
  instance if multiple colonies appear on one page.
- Reuse demo_template.html's three controls: Living colony, Localized tissue
  loss, Bleaching illustration. Implement an explicit enum normal/loss/pale.
  Preserve the state explanation and ARIA pressed semantics. Never infer state
  from animation progress. State changes can be instantaneous or short fades.
- Make ambient water particles subtle, finite in number, decorative and
  pauseable. Do not bend or bob the coral skeleton. Honor reduced-motion,
  preferably stop offscreen animation, and tear down effects on unmount.
- Desktop: illustration and concise explanatory copy. Mobile: stack with
  comfortable touch targets. Retain legibility at 320px width.
- Suggested heading: Many modules. One colony.
- Suggested design question: What might a system gain by organizing work into
  connected modules rather than relying on a single point of continuity?
- Show this visible note next to the controls, not hidden in a tooltip:
  "Conceptual educational illustration. These are selected visual states, not a
  time sequence or a scientifically validated simulation."
- Keep tissue loss distinct from bleaching. Do not add claims about resilience,
  recovery, survival, rates, environmental thresholds, or efficacy.
- Cite the biological references in README.md. No source images were bundled;
  do not add external imagery without documenting rights.
- Prefer the existing framework and dependencies; no new package is needed.
  Do not change other biological strategy examples.

### Acceptance tests
1. All three states select, explain and reset correctly; no navigation or
   layout jump. Pale living tips remain visible in the normal state.
2. Loss changes only the authored patch; pale changes tissue coloration
   without replacing geometry. No implied temporal progression.
3. All controls usable by keyboard and tap, selected state announced, visible
   focus and reduced-motion preference respected.
4. Two instances do not collide in SVG IDs. Unmount cleans up animation.
5. Desktop and 320px screenshots preserve aspect ratio and readable copy.
6. No external network requests for this component; no console errors.
7. Other website components remain unchanged. Report changed files, tests,
   screenshots and any unresolved scientific review items.

## v0.2 integration — Modular organization
Read README.md, organism.json, VALIDATION.md and demo.html. Use illustration.svg; scope every ID, URL and CSS per instance. Preserve named groups, painter order and anatomy.svg. Explicit view enum: normal, loss, pale. Preserve aria-pressed, visible focus, explanations and exact visible disclaimer: Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation.
Only fade/highlight authored groups. Use manifest animation hooks for decorative, pauseable local movement; no measured tracks, growth or time. Do not animate coral skeleton. Site may replace #bg-habitat, toggle #layer-grain and #label-card. Preserve existing layout and site styling. Test all views in any order, keyboard, reduced motion, 320px mobile, repeated instances, no console errors and no external requests. Do not publish without review.
