# Nexus Lab Space biological illustration library (website copy)

This folder holds the web-ready copies of the organism illustrations and the shared exhibit component. **Edit artwork in `tools/bio/`, not here.**

```
tools/bio/                 source library: generate.py, validate.py, kit docs, demos, PNG previews
  sync_to_site.py          copies generated assets into assets/bio/organisms/
assets/bio/
  bio-exhibit.js / .css    shared component
  organisms/<id>/          illustration.svg, anatomy.svg, organism.json, preview.jpg
```

## Workflow
1. Edit `tools/bio/generate.py` (or `tools/bio/staghorn-coral/generate.py` for coral geometry).
2. From `tools/bio/`: `python generate.py`, then `python validate.py`.
3. `python sync_to_site.py` to refresh `assets/bio/organisms/`.
4. Record the change in `tools/bio/CHANGELOG.md`.

## Placing an exhibit
```html
<link rel="stylesheet" href="/assets/bio/bio-exhibit.css">
<figure class="bio-exhibit" data-organism="staghorn-coral" data-mode="full" data-fig="Fig. 02"></figure>
<script src="/assets/bio/bio-exhibit.js" defer></script>
```
- `data-mode="full"`: illustration, placard, explicit view buttons, live explanation, visible disclosure, anatomy and sources.
- `data-mode="ambient"`: illustration only, normal view (heroes, cards). Add `data-placard="off"` or `data-motion="external"` when the page captions or pauses it.

## Rules every organism follows
- Tier: **conceptual illustration**. Views highlight authored groups; they do not simulate, measure or predict outcomes, and they are never driven by a timer.
- Visible disclosure on every full exhibit: "Scientifically informed, conceptual illustrations. Interactive states illustrate biological strategies rather than simulate or predict biological outcomes. Specialist review is forthcoming."
- Each instance prefixes its SVG IDs, so exhibits can repeat on a page.
- Decorative motion uses only the `animatableGroups` in organism.json, pauses off screen, has a pause button and is off for reduced motion.
- No third-party images, fonts or textures. Provenance and references live in each organism.json and kit README in `tools/bio/`.

## Labels for visuals on the site
- **Conceptual illustration**: this library.
- **Simplified model**: computed from published values (for example the Insights hummingbird, whale shark and Highland cattle pieces).
- **Validated simulation**: reserved; none on the site yet.

## Open items
- Expert biological review of all four organisms.
- Grassland: confirm the exact study taxa in Pan et al. (2016) and its supplement. Keep the "Leymus-type" and "Stipa-type" labels until confirmed.

## Image rights log
| Asset | Author | License | Notes |
|---|---|---|---|
| All organism SVGs and previews | Nexus Lab Space LLC (procedural, generated) | Studio original | No third-party material bundled |
