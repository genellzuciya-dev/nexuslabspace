# Tapestry of Care · a companion collection

The same twelve cards as `/cards/tapestry-of-care-vance/`, with the "In your life" copy written for anyone grieving a loved one. It names no relationship, gender, school or hobby. The edition written for one person is at that address.

## Route
`/cards/tapestry-of-care/` (public: search engines may list it, and it is in the sitemap).
Deep links: `#card-01` to `#card-12`; `#loss`, `#restoration`, `#receiving`.
The first address, `/cards/ecology-of-care-loved-ones/`, forwards here and keeps card links working.

## Sections
Living with Loss (small line: Death, Grief and Remembrance), Creating Conditions for Restoration (small line: Exhaustion, Overwhelm, Loneliness, Loss of Joy, Depression), Creating Conditions for Receiving (small line: Asking for Help, Accepting Care and Support). The small line is `support` in `cards.js`; the thread and filter labels are in `index.html`. Each thread in the opening artwork, and each "Jump to" link, scrolls to its section; the wrapped person scrolls to the first card. Sections are never hidden or dimmed.

## Check in with yourself
A second tab on this page only (`#check-in`). Its copy is in `index.html`, under `data-view="check-in"`. Nothing is collected or saved. The human card's sources are listed on the card.

Research notes:
- 20 seconds comes from the self-soothing touch trial (Dreisoerner et al. 2021). Cortisol was lower than in the control group; heart rate and self-reported stress did not differ.
- Do not promise that thirty seconds of breathing works. A systematic review of breathing practices (Bentley et al. 2023, PMC10741869) found that effective ones avoided sessions under five minutes.
- Art: `art/human-figure.webp` (human card) and `art/hands-holding-water.webp` (shower example), supplied by Genell.

## When Traditions Change
Section at the end of the cards view (`#traditions`), copy in `index.html`. The bird study is Chimento, Alarcón-Nieto & Aplin (2021), Current Biology 31: 2477-2483, on captive groups of wild-caught great tits and a feeding puzzle. It pairs with card 02 and makes no claim about human grief.

## Visit counts
Plausible, the same account as the main site. No cookies and no personal data. Custom events: `tapestry_tab` (tab), `tapestry_download` (file), `tapestry_copy` (what: help message or card message). Never send which boxes were checked, what a message says, which card was opened, or which outside link was followed (some are support lines). Plausible's automatic link, file and form tracking is switched off on this page for that reason. The part of the address after `#` is removed before anything is sent. The personal edition has no counts and stays unlisted.

## About
Fourth tab (`#about`), copy in `index.html` under `data-view="about"`. The portrait is `/img/genell-portrait-ivory.jpg`, shared with the main Nexus Lab Space About page, so replacing that file updates both. The museum photo is `/img/genell-civil-rights-museum.jpg`.

The contact form (`#contact`) sits below the story. It sends to the same Formspree inbox as `/contact/`, with the subject "New message from Tapestry of Care".

## Resources
Third tab (`#resources`), copy in `index.html` under `data-view="resources"`. `#holding-space` links straight to the guide for supporting a family after the death of a child. It has three parts, each with its own link: `#downloads`, `#offer-help` (choose, copy, paste) and `#tips`. The tab covers death, dying and grief; birth doula resources would need their own section. Keep it free of names, places and details of any real family. Directory links were checked December 2026: recheck now and then. Ticked items in the help list are never saved. PDFs are in `downloads/`: the fillable family help form and a one-page copy of the guide. If the guide copy changes on the page, update its PDF too.

## Header
Header logo: `art/wrapped-human.svg`, a person wrapped in the woven blanket. Ribbon with rope and leaves: `art/ribbon.svg`, repeated across the page. The woven square, `art/tapestry-mark.svg`, is still the browser tab icon and appears on the PDFs. In the opening artwork, the three section threads become the blanket.

## Edit
All card copy is in `cards.js`. After a change, bump `?v=` on its script tag in `index.html`. The folder has its own copy of the art, so either page can change or be removed without affecting the other.

Keep copy neutral: "your loved one" and "they/them", and "work or school" rather than exams.

## Science
Observations, biology, functions, design principles, research limits and citations match the original. Research checks, art status and layout notes are in `/cards/tapestry-of-care-vance/README.md`; a science correction in one `cards.js` needs making in the other.
