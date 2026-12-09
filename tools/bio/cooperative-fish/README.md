# Cooperative breeding cichlid — Adaptive role allocation

Scientific reference: *Neolamprologus pulcher*.

Review species-specific fin and facial morphology, grouping, shelter and brood. Roles and apparent sex are schematic; positions and relative sizes are not diagnostic. The studies do not establish universal compensation or interchangeability.

## Run
Open demo.html offline. From the library root run python generate.py (Python 3.9+, standard library only). Inline illustration.svg; preserve painter order. Anatomy is a separately authored schematic, not a measured zoom.

## Views
- **Observe group** (normal): A breeding pair and smaller helpers occupy a rocky habitat near a breeding shelter. Helpers contribute to care, defense and maintenance.
- **Brood care** (care): A helper near the breeding shelter is emphasized. Helpers contribute to care of eggs and larvae.
- **Territory tasks** (territory): Illustrative maintenance and defense participants are emphasized.
- **One helper absent** (helper-absent): One helper is faded and the breeding pair and remaining helpers near the brood are highlighted. Experiments found only partial compensation when help declined. No amount of compensation is shown or implied.

Conceptual educational illustration. These are selected visual states, not a time sequence or a scientifically validated simulation.

## Design invitation
How might responsibility for a shared outcome extend beyond primary role holders?

## Animation hooks
#fish-breeder-f-hover, #fish-breeder-m-hover, #fish-helper-*-hover, #fish-*-tail, #fish-*-fins. Actual IDs are enumerated in organism.json. Animate only these local groups, with gentle decorative motions; no measured tracks, growth or time. Honor reduced motion, pause offscreen; no animation inside SVG. Do not infer views from animation progress. Keep specimen transforms scoped to groups; coral skeleton never moves.

## Layers
#bg-habitat contains #layer-far and #layer-mid; #layer-specimen contains organisms. Hide #layer-grain or #label-card independently (placard is hidden by default). Transparent outer SVG; no rounded baked background.

## References
- **primary** — Experimental evidence for helper effects in a cooperatively breeding cichlid. Behavioral Ecology (2005). https://doi.org/10.1093/beheco/ari042
- **primary** — Partial brood care compensation by female breeders in response to experimental manipulation of alloparental care. Animal Behaviour (2013). https://doi.org/10.1016/j.anbehav.2013.03.045
- **secondary** — The early social environment affects social competence in a cooperative breeder. Proceedings of the Royal Society B (2012). https://pmc.ncbi.nlm.nih.gov/articles/PMC3328768/
- **secondary** — Divergence of developmental trajectories is triggered interactively by early social and ecological experience in a cooperative breeder. PNAS (2017). https://pmc.ncbi.nlm.nih.gov/articles/PMC5676887/

## Provenance and commercial use
Original procedural Python/SVG artwork and HTML/CSS/JS; no third-party images, fonts or textures. References inform the illustrations but are not bundled or sublicensed. Verify commercial-use, attribution and derivative terms for any future external asset. AI-generated elements may not qualify for exclusive copyright; no legal clearance guarantee.

## Scientific review
Expert review outstanding. Review species-specific fin and facial morphology, grouping, shelter and brood. Roles and apparent sex are schematic; positions and relative sizes are not diagnostic. The studies do not establish universal compensation or interchangeability.
