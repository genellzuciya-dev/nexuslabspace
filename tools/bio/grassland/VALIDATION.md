# Validation — grassland

- XML parsed: illustration and anatomy. IDs unique in each SVG; all url(#...) and local href references resolve.
- Required habitat/depth/grain/placard groups exist. Manifest animation hooks resolve; viewBox and button enums match.
- Illustration: 138,662 bytes (target <300,000 bytes: PASS). Anatomy: 1,585 bytes.
- Deterministic SHA-256 regeneration of all generated source files: PASS. Illustration SHA-256: `16e63ef5c0a1e9cd31c9a1f3d07004fd59b19c538f2f173e5a0df8014255b958`.
- Node syntax check: PASS. Static accessibility contract: pressed state, focus, live explanation and exact disclaimer present.
- Both SVGs exported with Inkscape, main illustration visually inspected.
- Browser interactions, keyboard, mobile layouts, repeated instances and reduced-motion behavior remain untested in a real browser.
- Expert review outstanding: see README.md. No scientifically validated simulation.
