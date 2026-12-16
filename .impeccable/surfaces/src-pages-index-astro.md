---
version: 1
slug: "src-pages-index-astro"
primary_target: "src/pages/index.astro"
related_targets: ["src/layouts/Base.astro"]
---

# Home and site shell

Scope: whole site shell (masthead, nav, footer) and the home page; area, people, publications, teaching and contact pages inherit it.
Mode: read. Audience and facts: PRODUCT.md.
Job: in one screen a visitor understands the group's mission in one line and sees the three areas with their faculty; from there reaches a person, a paper or a course in one click.
Constraints: TU Delft visual family; no hacker cliches, startup marketing, generic CMS template, or art that slows scanning. Publications grouped by venue.

## Direction contract

THESIS: The site is a TU Delft slide made permanent: one solid TU Delft cyan field holds the group's name and claim, and everything else is a calm numbered list beside it. It refuses the photo-hero-plus-card-grid every lab site ships.

OWN-WORLD: TU Delft cyan #00A6D6 as a full field (never a thin accent), white ground, deep navy #0C2340 text. Roboto Slab bold for titles and the big area numerals, Roboto for reading text. Hairline navy rules between list rows. Cyan numerals 1, 2, 3 mark the three areas everywhere on the site.

STORY: The visitor reads the mission on cyan, scans the three numbered areas with their faculty, clicks an area or a name, and finds people, venues and courses through the top nav. They leave knowing what the group does and whom to email.

FIRST VIEWPORT: Desktop: left column ~38% wide, full-height cyan field with "TU Delft" wordmark top, group name in 68px slab and the mission sentence at the bottom, faculty/department line below. Right: nav top-right, then three rows (cyan numeral, area name, one sentence, faculty names) separated by hairlines. Mobile: cyan field becomes the top block, rows follow.

FORM: pick card "Delft house style", position 1 of the re-roll grounded list (TU Delft slide and poster templates); seed:4a1017a897b30f82

FINISH: "unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance"
