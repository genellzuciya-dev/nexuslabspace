# Rock ants — Distributed responsibility

Scientific reference: *Temnothorax albipennis*.

Review worker morphology, nest and brood stages against species-specific specimens. Roles and poses are authored, not measured, fixed roles or walking tracks. The reserve-worker evidence is from a related species, not direct evidence for T. albipennis.

## Run
Open demo.html offline. From the library root run python generate.py (Python 3.9+, standard library only). Inline illustration.svg; preserve painter order. Anatomy is a separately authored schematic, not a measured zoom.

## Views
- **Observe colony** (normal): Workers respond to changing demands for foraging and brood care. Individual characteristics and encounters with tasks can influence how workers shift effort.
- **Changing task demands** (demand): Brood-care workers and foragers are highlighted as examples of tasks with changing demand. Individual characteristics and encounters with tasks influence allocation.
- **Explore less-active workers** (reserve): Less-active workers are highlighted. A related-species study of T. rugatulus investigated reserve workers; this is not a claim that every T. albipennis worker is interchangeable.

Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation.

## Design invitation
How might a team make capacity available when task demands change?

## Animation hooks
#ant-forager-*-antennae, #ant-forager-*-legs, #ant-nurse-*-antennae, #ant-nurse-*-legs, #ant-inactive-*-antennae, #ant-inactive-*-legs. Actual IDs are enumerated in organism.json. Animate only these local groups, with gentle decorative motions; no measured tracks, growth or time. Honor reduced motion, pause offscreen; no animation inside SVG. Do not infer views from animation progress. Keep specimen transforms scoped to groups; coral skeleton never moves.

## Layers
#bg-habitat contains #layer-far and #layer-mid; #layer-specimen contains organisms. Hide #layer-grain or #label-card independently (placard is hidden by default). Transparent outer SVG; no rounded baked background.

## References
- **primary** — Flexible task allocation and the organization of work in ants. Proceedings of the Royal Society B (2009). https://doi.org/10.1098/rspb.2009.1244
- **secondary** — Who needs “lazy” workers? Inactive workers act as a “reserve” labor force replacing active workers, but inactive workers are not replaced when they are removed (related species: T. rugatulus). PLOS ONE (2017). https://doi.org/10.1371/journal.pone.0184074
- **secondary** — Dynamic task allocation: how and why do social insect workers take on new tasks? (related species: T. rugatulus). Animal Behaviour (2020). https://www.sciencedirect.com/science/article/pii/S0003347219303136

## Provenance and commercial use
Original procedural Python/SVG artwork and HTML/CSS/JS; no third-party images, fonts or textures. References inform the illustrations but are not bundled or sublicensed. Verify commercial-use, attribution and derivative terms for any future external asset. AI-generated elements may not qualify for exclusive copyright; no legal clearance guarantee.

## Scientific review
Expert review outstanding. Review worker morphology, nest and brood stages against species-specific specimens. Roles and poses are authored, not measured, fixed roles or walking tracks. The reserve-worker evidence is from a related species, not direct evidence for T. albipennis.
