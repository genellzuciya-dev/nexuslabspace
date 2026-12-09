# Changelog: v0.2.1

- Rock ants: larvae redrawn in the shared generator as plump, curved (C-shaped) grubs with a tapered body, small head and faint segment lines, using a new ant-larva-fill gradient. Eggs and pupae unchanged. Larva placement uses the same random draws as before, so the rest of the scene is unchanged. Regenerated rock-ants illustration.svg, demo.html, organism.json and preview.png. The preview was rendered with rsvg-convert on #12393A (Inkscape was not available in this environment).
- All kits: organism.json now carries viewCss, the per-view CSS from the generator, so a website can apply the same view rules the demos use. No view meanings changed.
- Leymus-type and Stipa-type designations retained until the exact study taxa are confirmed.
- validate.py rerun: all four pass, with deterministic regeneration and unique IDs. Expert biological review remains outstanding.

# Changelog — v0.2

## Shared architecture
- Updated to case-study labels and visible conceptual-illustration disclaimer; retained independently selectable enum views, ARIA pressed controls, focus styles and live descriptions.
- Unified source into one root Python 3.9+ standard-library generator for the three non-coral kits and shared packaging; coral geometry generator retained. Removed three redundant copies (run root generator instead). Superseded old coral HTML template with shared demo generation; legacy staghorn.svg and coral-preview.png are retained as aliases.
- Added organism.json for every kit, enumerating scientific/common names, lens, exact views, references with roles, actual animation-hook IDs, viewBox, provenance, review status and tier.
- Named habitat, far/mid/specimen depth, grain and optional hidden label-card groups. Paper/teal palette, restrained lime annotation, upper-left-oriented shading and procedural grain; no rounded outer backgrounds and no external assets. Habitat can be independently hidden for transparent outer canvas. New previews rendered on #12393A.
- Compact SVG coordinates (one decimal for new procedural shapes); coral outline coordinate precision retained exactly to avoid geometry changes. All illustrations <300,000 bytes. Added reproducible validator and SHA-256 checks.
- Updated all integration briefs, README references, provenance and review limitations. Browser behavior still requires acceptance tests in the existing website.

## Grassland
- Corrected lens to Functional redundancy; primary Ecology (2016) removal experiment DOI 10.1002/ecy.1460. Retained drought / stability references as secondary.
- Differentiated Stipa-type basal tufts and feathery awns from Leymus-type blue-grey single shoots, thin spikes and nodal horizontal runners. Added steppe horizon, soil texture, separate fibrous-root and rhizome labels and anatomy inset.
- Named grass-bunch-* and grass-rhizomatous-* groups with local leaf, awn and root groups; separate rhizome network. Views normal/removal/roots; removal fades authored bunchgrass group and does not model compensation.
- Outstanding: exact taxa in 2016 paper/supplement; morphological and ecological review.

## Staghorn coral
- Correct species/lens retained and normal/loss/pale views unchanged in meaning. Original branch IDs, outline coordinates and painter order verified against previous version.
- Reused identical cup shapes via SVG definitions and branch outlines via references; converted decorative surface specks to compact round-cap paths and rounded their radii to one decimal. Surface texture overlap/compositing may differ subtly; branch and cup geometry retained.
- Added separate far-water haze, sand floor, water-only particles and light rays behind the colony; grain and placard. Skeleton remains stationary. Demo retains pauseable ambient particle motion; SVG itself contains no animation.
- Updated paper anatomy background. Retained alias filenames and existing integration contract; root generator builds the demo.
- Outstanding: specialist review of skeletal cups, tissue-loss and bleaching illustrations.

## Rock ants
- Corrected species to Temnothorax albipennis; lens Distributed responsibility. Primary Robinson et al. (2009) DOI 10.1098/rspb.2009.1244; reserve-worker and dynamic allocation studies labeled related-species T. rugatulus.
- Workers redrawn with clubbed antennae, two waist nodes, propodeal spines, six jointed legs and varied poses. Added eggs, larvae and pupae in a rock slab cavity; removed blue/water-like band. Named nurse, forager, inactive and brood groups; separate antenna and leg groups. Views normal/demand/reserve clarify foraging and brood care, task encounters and individual characteristics.
- Outstanding: specimen-level anatomical review and correspondence between authored roles and observed behavior.

## Cooperative fish
- Confirmed Neolamprologus pulcher (removed provisional label); case-study lens Adaptive role allocation. Primary 2005 and 2013 studies: DOI 10.1093/beheco/ari042 and 10.1016/j.anbehav.2013.03.045.
- Elongated pale beige body, filamented lyre tail, blue fin edges and dark post-eye line. Largest breeding pair and four graded helpers, rocky shelter, detailed substrate and distant soft ray pattern.
- Named breeder and helper roles, separate hover/tail/fin groups and brood. Views normal/care/territory/helper-absent; last view fades one helper and highlights pair/nearby helpers without illustrating a compensation amount.
- Outstanding: species-specific anatomy, facial markings, sex-role assignment, habitat and brood accuracy.

## Validation
XML, unique IDs, url and href resolution, viewBox/manifest checks, source size, deterministic regeneration, Node syntax and baseline coral geometry passed. All previews rendered; visual quality remains stylized rather than photorealistic. Expert review and real browser interaction/keyboard/mobile/reduced-motion/repeated-instance tests outstanding.
