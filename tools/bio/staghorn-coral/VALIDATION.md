# Validation — staghorn-coral

- XML parsed: illustration and anatomy. IDs unique in each SVG; all url(#...) and local href references resolve.
- Required habitat/depth/grain/placard groups exist. Manifest animation hooks resolve; viewBox and button enums match.
- Illustration: 298,263 bytes (target <300,000 bytes: PASS). Anatomy: 1,776 bytes.
- Deterministic SHA-256 regeneration of all generated source files: PASS. Illustration SHA-256: `9d0440de6241589764d4be440d80e0b5219f859220455e84501df67c95ea9c2b`.
- Node syntax check: PASS. Static accessibility contract: pressed state, focus, live explanation and exact disclaimer present.
- Both SVGs exported with Inkscape, main illustration visually inspected.
- Browser interactions, keyboard, mobile layouts, repeated instances and reduced-motion behavior remain untested in a real browser.
- Expert review outstanding: see README.md. No scientifically validated simulation.
- Baseline comparison against previous version: all old IDs preserved, exact outline coordinate sequences preserved, branch painter order unchanged. Cup shapes reused without geometric change; only decorative speck radii rounded. Surface texture overlap/compositing may differ subtly.
