# Nexus Lab Space — Biological Illustration Library v0.2
Four coordinated conceptual museum-diorama illustration toolkits for the Santa Fe TradFest case study.

| Folder | Case-study lens | Reference organism |
|---|---|---|
| grassland | Functional redundancy | Leymus chinensis type / Stipa type (study taxa to confirm) |
| staghorn-coral | Modular organization | Acropora cervicornis |
| rock-ants | Distributed responsibility | Temnothorax albipennis |
| cooperative-fish | Adaptive role allocation | Neolamprologus pulcher |

Open each demo.html offline. Each folder includes layered illustration.svg, anatomy.svg, PNG previews, organism.json, README, integration brief and validation report. The root shared generate.py (Python 3.9+ standard library) generates all four, invoking coral's preserved geometry generator. Run python generate.py from the root. Run python validate.py (Node required for JS check). Previews are rendered on #12393A. No third-party images, fonts or textures.

## Handoff
Download and unzip the single package on your Mac; place it on your Desktop and grant Claude access or upload the ZIP. Paste CLAUDE-HANDOFF.md into your existing website conversation. You do not need to create a website project folder. Review the CHANGELOG.md and outstanding scientific and browser tests prior to publishing.
