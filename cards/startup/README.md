# The Startup Ecosystem · Discovery Edition

Questions for Nature cards for startup founders. Separate from Justin's page (`/cards/justin/`) and The Ecology of Care (`/cards/ecology-of-care/`).

## Route
`/cards/startup/` (unlisted: `noindex, nofollow`, not in the sitemap). Deep links: `#card-01`, `#find-support`, `#test-small`, `#build-reserves`.

## Files
- `index.html`: page shell, styles and behavior. No build step.
- `cards.js`: all card copy, categories, translation types, references, limits and art paths. Edit text here only, then bump `?v=` on its script tag in `index.html`.
- `art/`: illustrations cropped from the supplied card images, with no baked-in text.

## Add a forthcoming card
Set its `status` to `"published"`, fill in the same fields as card 04 (or card 05 for a back with a labeled drawing), and add `art/<name>-front.jpg` and `art/<name>-back.jpg`. The Venn labels, section, research notes and closing list update themselves.

## Layout
Cards sit side by side, up to three across, in one section per circle (A, B, C). Section colors are in `categories` in `cards.js`. A pair takes the height of the side that is showing, and fronts in a section are leveled by `level()` in `index.html`.

## Research notes (internal)
- **01 kite:** NotebookLM evaluated a transcription of the findings, not the full publication. The nest counts and weeks were also matched to published excerpts of Bader & Bednarz 2011. At one of the nine nests, brooding ended in week three because the female was lost to a predator. Do not add the unverified 95% thermoregulation figure or specific yearling helper duties.
- **02 ant:** 19 of 74 is from Sasaki et al. 2020 (74 successful runs, five colonies). It is not in Richardson et al. 2018. Do not add the one-quarter speed ratio, the 201 versus 310 seconds comparison, or stop-and-go antennal signaling.
- **03 slime mold:** 26 hours is the last panel of Tero et al. 2010, Figure 1. Do not claim conscious planning, perfect optimization or removal of every redundant link, and do not equate flow only with revenue.
- **03 Fricker et al. 2009:** page range shown as 51–70 (Springer's chapter page). The brief said 51–66.
- **04 Texas stork's bill:** Angert et al. 2009 used 1982 to 2007 data on nine species, including *Erodium texanum*. Pake & Venable 1996 was reviewed at the abstract level. Do not give *E. texanum* a germination percentage, use the unverified "below 50% across eight species" claim, turn germination rates into launch percentages, or suggest that delayed ideas are failures.
- **05 Long-beaked stork's bill:** Abraham et al. 2012 was added because it studied *E. gruinum* itself (coiling, one-way hairs, daily humidity cycle). Ronzan et al. 2025 measured *E. gruinum* awns but did not test burial. Jung et al. 2014 took its force measurements from *Pelargonium carnosum*. Evangelista et al. 2011 is *E. cicutarium* (the crevice observation). That the hairs resist withdrawal in *E. gruinum* is an interpretation of their one-way direction, not a measured value. Do not use burial success rates from artificial seeds.
- **06 Common eastern bumblebee:** Sarro et al. 2021 tested lab nests of *B. impatiens* with unmated queens. It did not measure task specialization, so Fisher et al. 2022 was added as background for that sentence. Left out as asked: the day-seven egg counts, nectar pots before the first brood, any worker timeline, permanent specialization and multi-generation growth loops.
- **06 artwork to correct:** the front queen has extra yellow bands toward the tail (*B. impatiens* has yellow on the first abdominal segment only) and shows exposed larvae and eggs.
- **07 Clark's nutcracker:** Tomback 1982 seasonal totals are extrapolated (about 42 days of harvesting); the abstract also gives about 32,000 seeds for subalpine elevations. Lorenz et al. 2011 found most high-elevation caches above ground, so the front says "store" (the brief said "bury"). Do not combine energy multipliers across studies or give a savings target. The dashed arcs in the supplied landscape were removed so it does not suggest a fixed route.
