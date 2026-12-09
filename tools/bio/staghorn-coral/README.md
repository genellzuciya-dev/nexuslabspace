# Staghorn coral — Modular organization

Scientific reference: *Acropora cervicornis*.

Preserved branch geometry and painter order, with decorative surface-speck radius rounding only. Corallites are skeletal cups, not polyps. Expert review of axial and radial anatomy and illustrative tissue states is outstanding. No rates, survival or recovery claims.

## Run
Open demo.html offline. From the library root run python generate.py (Python 3.9+, standard library only). Inline illustration.svg; preserve painter order. Anatomy is a separately authored schematic, not a measured zoom.

## Views
- **Living colony** (normal): A colony contains many connected polyps. Repeated skeletal cups are represented along branches and at their growing tips.
- **Localized tissue loss** (loss): An authored patch represents exposed skeleton after localized tissue loss. The remaining colony is shown unchanged for comparison, not as a prediction of survival.
- **Bleaching illustration** (pale): Reduced pigmentation represents bleaching while living tissue may remain. Bleaching is distinct from tissue loss and can have different outcomes.

Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation.

## Design invitation
What might a system gain by organizing work into connected modules rather than relying on a single point of continuity?

## Animation hooks
#coral-particles, #coral-light-pattern. Actual IDs are enumerated in organism.json. Animate only these local groups, with gentle decorative motions; no measured tracks, growth or time. Honor reduced motion, pause offscreen; no animation inside SVG. Do not infer views from animation progress. Keep specimen transforms scoped to groups; coral skeleton never moves.

## Layers
#bg-habitat contains #layer-far and #layer-mid; #layer-specimen contains organisms. Hide #layer-grain or #label-card independently (placard is hidden by default). Transparent outer SVG; no rounded baked background.

## References
- **primary** — Staghorn Coral. NOAA Fisheries (undated). https://www.fisheries.noaa.gov/species/staghorn-coral
- **primary** — Acropora cervicornis species factsheet. Corals of the World (undated). https://www.coralsoftheworld.org/species_factsheets/species_factsheet_summary/acropora-cervicornis/
- **secondary** — Coral Species Framework. NOAA Fisheries (undated). https://media.fisheries.noaa.gov/2022-09/Coral-Species-Framework.pdf
- **secondary** — What is coral bleaching?. NOAA National Ocean Service (undated). https://oceanservice.noaa.gov/facts/coral_bleach.html
- **secondary** — Are corals animals or plants?. NOAA National Ocean Service (undated). https://oceanservice.noaa.gov/facts/coral.html

## Provenance and commercial use
Original procedural Python/SVG artwork and HTML/CSS/JS; no third-party images, fonts or textures. References inform the illustrations but are not bundled or sublicensed. Verify commercial-use, attribution and derivative terms for any future external asset. AI-generated elements may not qualify for exclusive copyright; no legal clearance guarantee.

## Scientific review
Expert review outstanding. Preserved branch geometry and painter order, with decorative surface-speck radius rounding only. Corallites are skeletal cups, not polyps. Expert review of axial and radial anatomy and illustrative tissue states is outstanding. No rates, survival or recovery claims.
