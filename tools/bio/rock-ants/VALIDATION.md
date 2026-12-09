# Validation — rock-ants

- XML parsed: illustration and anatomy. IDs unique in each SVG; all url(#...) and local href references resolve.
- Required habitat/depth/grain/placard groups exist. Manifest animation hooks resolve; viewBox and button enums match.
- Illustration: 127,851 bytes (target <300,000 bytes: PASS). Anatomy: 3,536 bytes.
- Deterministic SHA-256 regeneration of all generated source files: PASS. Illustration SHA-256: `0b50589e651dbcb3c995f5f51c178a3f2ca174664d7ba95e30c0545620d8773f`.
- Node syntax check: PASS. Static accessibility contract: pressed state, focus, live explanation and exact disclaimer present.
- preview.png re-rendered with rsvg-convert on #12393A after the v0.2.1 larva redraw (Inkscape unavailable); main illustration and larvae visually inspected.
- Browser interactions, keyboard, mobile layouts, repeated instances and reduced-motion behavior remain untested in a real browser.
- Expert review outstanding: see README.md. No scientifically validated simulation.
