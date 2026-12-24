# Tapestry of Care · the edition written for one person

Formerly The Ecology of Care. The first address, `/cards/ecology-of-care/`, was already shared: keep the forwarding page there so that link and its card links keep working. `/cards/tapestry-of-care/` is the general version; its page shell is the same apart from the `cards.js` version number and its "Check in with yourself" tab, so make layout changes in both.

Twelve interactive Questions for Nature cards (Risograph 2), in three sections: Living with Loss (01–03), Creating Conditions for Restoration (04–07) and Creating Conditions for Receiving (08–12).

## Route
`/cards/tapestry-of-care-vance/` (unlisted: `noindex, nofollow`, not in the sitemap, no analytics).
Deep links: `#card-01` to `#card-12` open a card; `#loss`, `#restoration`, `#receiving` open a section.
Justin's page (`/cards/justin/`) is unchanged.

## Files
- `index.html`: page shell, styles and behavior. No build step.
- `cards.js`: all card copy, citations, research notes, alt text and art paths. Edit text here only.
- `art/card-01.jpg` to `card-12.jpg`: front illustrations (art only, no baked-in text).
- `art/deco/`: the other artwork from the original card designs, with the paper made transparent and the printed text removed: front bottom borders (`fbot`), back top corners (`btop`), back insets (`inset`) and back bottom scenes (`bbot`). Which card uses which is set in the `art` block at the end of `cards.js`.
- `art/icons/`: the back-of-card icons (microscope, target, leaf, book) and the field-observation eye, taken from the original designs.

## Change page colors
Edit the `:root` block at the top of `index.html`. The page uses the Nexus Lab Space look (graph paper, watercolor washes, deep teal, coral, lime): `--bg`, `--grid`, `--deep`, `--teal`, `--coral`, `--lime`. The section colors are `--c-loss`, `--c-restoration` and `--c-receiving`. The cards keep the Risograph 2 palette: `--paper`, `--ink`, `--ink-coral`, `--solar`, `--orchid`. Illustrations are unaffected. Keep text colors dark enough for small text (WCAG AA, 4.5:1).

## Card format
Long bookmark cards. Card text scales with the card's width, so the gallery tiles and the reading view share one layout.

## Translation classification
Each card has a `translation` field in `cards.js`: `"functional"` (Functional Translation, biomimicry) or `"reflective"` (Reflective Translation, bioinspiration). It shows as a written pill under the card's one-word theme in the gallery and above the card when it's open. Pill colors are `--fn-bg`/`--fn-text` and `--rf-bg`/`--rf-text` in `index.html`. The "How We Translate Nature" section explains both and sits between the threads and the cards.

## Change a card
After editing `cards.js`, bump the `?v=` number on its `<script>` tag in `index.html` (for example `?v=12` to `?v=13`) so browsers load the new version instead of a saved copy.

Open `cards.js` and edit that card's fields. In `examples`, writing `Lead: text` shows the lead in bold. Set `functionLabel: "Proposed"` to show the proposed badge.

## Art status
| Card | Status |
|---|---|
| 01–06, 08, 09 | Cropped from the reference mockups, art only |
| Bottom borders | Where printed text overlapped the art, the text was removed and the gap filled in. Small soft patches may show; replace with text-free originals if available. |
| 07 beetle | Revised illustration (Onymacris unguicularis: smooth grooved back, droplets along the grooves, head-down posture) |
| 10 fungus | Hold: mockup crop in place until the morphology revision (asymmetric belowground hyphae, no large cellular blocks, close-up rotated to follow the root axis) |

## Copy changes from the brief (research checks)
- 02: the quaking aspen card was replaced with the great tit (Aplin et al. 2015, Nature). "Nine months later" changed to "the next winter," and the mechanism now names conformity to the local majority, which is what the paper reports.
- 03 Lemon leaf: scientific name set to *Citrus limon* (the species in Katifori et al.). Removed "even reversing direction in nearby veins," which wasn't confirmed in the paper.
- 04 Penguin: 21% sourced to Gilbert et al. 2008 (free-ranging birds' metabolic rate is on average 21% lower than loosely grouped birds'). Wording adjusted to match.
- 05 Prairie vole: "prolonged social stress" changed to "long-term social isolation" (Grippo et al. 2007).
- 09 Vampire bat: "an average of nearly four donors" changed to "several donors" (figure not verified). The research note says bat sharing is reciprocal over time and that care without debt is a human extension.
- 10 Fungus: added that the plant also supplies fats the fungus can't make (Luginbuehl et al. 2017).
- Footer: added the 988 line next to the not-medical-advice statement.

- 06: the long-tailed macaque card was replaced with the European starling (Riters & Stevenson 2012; Stevenson et al. 2020). Theme changed from Restoring to Reengagement, as on the new card.

- 11: added the Matabele ant (Frank et al. 2018, 2023; Maisel & Gable 2009) to Creating Conditions for Receiving. Theme: Responsiveness. No wording changes were needed.

- 09: the common vampire bat card was replaced with the resident killer whale (Wright et al. 2016; Weiss et al. 2023; Clark & Mills 1979). Theme changed from Generosity to Provisioning, as on the new card.

- 07: added the western honeybee (Robinson et al. 1992; Herb et al. 2012) to Depression, after the starling. Theme: Flexibility. The cards after it were renumbered 08–12 (art files renamed to match). Removed "Role changes can also carry costs for individual workers" until its source is confirmed.

## Citations still to verify before adding
Hay et al. (2024), listed on the honeybee card design, and the source for role-change costs; Bolger & McFerran (2024), listed on the starling card design; Stroebe, Schut & Boerner (2010); Frey et al. (2003); Neimeyer (2001) and the Life Imprint source; Feeney & Collins (2015); "What is good grief support?" PLOS ONE (2021); Hostinar et al. (2014); Sicorello et al. (2020); Li et al. (2023); Zatorre (2007, 2015); Perkins et al. (2020); Ward (2023); Heck et al. (2025); Steinmacher & Wollner (2026); Chakrabarti et al. (2019); Quan, Kisailus & Meyers; Agduma & Sese (2016); Carter et al. (2020, 2024); Ripperger et al. (2019); Herd & Moynihan (administrative burden).
Only references with confirmed bibliographic details are shown on the page.

## Tested
Chromium at 1280, 390 and 320 px wide: no horizontal scrolling, keyboard opening and closing, focus returns to the card, arrow keys move between cards, deep links, section links from the buttons and the threads (sections are never hidden), reduced-motion styles. Fonts load from Google Fonts in production.
