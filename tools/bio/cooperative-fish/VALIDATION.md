# Validation — cooperative-fish

- XML parsed: illustration and anatomy. IDs unique in each SVG; all url(#...) and local href references resolve.
- Required habitat/depth/grain/placard groups exist. Manifest animation hooks resolve; viewBox and button enums match.
- Illustration: 124,942 bytes (target <300,000 bytes: PASS). Anatomy: 7,854 bytes.
- Deterministic SHA-256 regeneration of all generated source files: PASS. Illustration SHA-256: `3923e73c214e144d113ef440ea6eb7842a4a55885a0f1275c8b43e2c40a9e655`.
- Node syntax check: PASS. Static accessibility contract: pressed state, focus, live explanation and exact disclaimer present.
- Both SVGs exported with Inkscape, main illustration visually inspected.
- Browser interactions, keyboard, mobile layouts, repeated instances and reduced-motion behavior remain untested in a real browser.
- Expert review outstanding: see README.md. No scientifically validated simulation.
