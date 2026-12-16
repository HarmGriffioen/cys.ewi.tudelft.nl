---
name: Cyber Security @ TU Delft
description: A TU Delft slide made permanent; one cyan field with white type for the name and claim, a calm numbered list beside it.
colors:
  delft-cyan: "#00a6d6"
  cyan-ink: "#007ba3"
  cyan-wash: "#e5f6fb"
  delft-navy: "#0c2340"
  navy-soft: "#0c2340cc"
  navy-muted: "#3d4f66"
  hairline: "#0c234024"
  paper: "#ffffff"
  panel-link-rule: "#ffffffb3"
  panel-hairline: "#ffffff80"
typography:
  panel-numeral:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "clamp(5rem, 9vw, 8.5rem)"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "-0.03em"
  display:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "clamp(2.5rem, 4.4vw, 4.25rem)"
    fontWeight: 700
    lineHeight: 1.02
    letterSpacing: "-0.015em"
  numeral:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 0.95
  initials:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "2.5rem"
    fontWeight: 700
    lineHeight: 1
  numeral-compact:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "2rem"
    fontWeight: 700
    lineHeight: 0.95
  headline:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "clamp(1.5rem, 2.2vw, 1.875rem)"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  section:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "1.625rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  prose-heading:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "1.5rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.01em"
  brand:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "1.375rem"
    fontWeight: 700
    lineHeight: 1
  title-large:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "1.3125rem"
    fontWeight: 700
    lineHeight: 1.25
  title:
    fontFamily: "'Roboto Slab Variable', 'Roboto Slab', Georgia, serif"
    fontSize: "1.25rem"
    fontWeight: 700
    lineHeight: 1.12
  intro:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "clamp(1.125rem, 1.45vw, 1.3125rem)"
    fontWeight: 400
    lineHeight: 1.5
  lead:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  body-strong:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 500
    lineHeight: 1.4
  small:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 400
    lineHeight: 1.5
  label:
    fontFamily: "'Roboto Variable', Roboto, 'Helvetica Neue', Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.5
    fontFeature: "tnum"
rounded:
  none: "0px"
spacing:
  s1: "0.5rem"
  s2: "1rem"
  s3: "1.5rem"
  s4: "2rem"
  s5: "3rem"
  s6: "4rem"
  s7: "6rem"
components:
  panel:
    backgroundColor: "{colors.delft-cyan}"
    textColor: "{colors.paper}"
    typography: "{typography.display}"
    padding: "3rem clamp(2rem, 4vw, 4rem)"
    width: "minmax(22rem, 38%)"
    height: "100dvh"
  nav-link:
    textColor: "{colors.delft-navy}"
    typography: "{typography.body-strong}"
    padding: "0.25rem 0"
  nav-link-current:
    textColor: "{colors.delft-navy}"
    backgroundColor: "{colors.paper}"
  area-row:
    textColor: "{colors.delft-navy}"
    typography: "{typography.headline}"
    padding: "2rem 0"
  area-numeral:
    textColor: "{colors.cyan-ink}"
    typography: "{typography.numeral}"
    width: "4.5rem"
  filter-button:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.delft-navy}"
    rounded: "{rounded.none}"
    padding: "0.4rem 0.85rem"
  filter-button-hover:
    backgroundColor: "{colors.cyan-wash}"
  filter-button-pressed:
    backgroundColor: "{colors.delft-cyan}"
    textColor: "{colors.delft-navy}"
  select:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.delft-navy}"
    rounded: "{rounded.none}"
    padding: "0.45rem 2.5rem 0.45rem 0.75rem"
  topic-chip:
    backgroundColor: "{colors.cyan-wash}"
    textColor: "{colors.delft-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.none}"
    padding: "0.2rem 0.6rem"
  person-card:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.delft-navy}"
    rounded: "{rounded.none}"
  person-photo:
    backgroundColor: "{colors.cyan-wash}"
    rounded: "{rounded.none}"
  pub-entry:
    textColor: "{colors.delft-navy}"
    typography: "{typography.body-strong}"
    padding: "1rem 0"
---

# Design System: Cyber Security @ TU Delft

<!-- impeccable:design-map -->
Name: Cyber Security @ TU Delft
Colors: delft-cyan #00a6d6, cyan-ink #007ba3, cyan-wash #e5f6fb, delft-navy #0c2340, navy-soft #0c2340cc, navy-muted #3d4f66, hairline #0c234024, paper #ffffff, panel-link-rule #ffffffb3, panel-hairline #ffffff80
Fonts: Roboto Slab Variable (panel-numeral, display, numeral, initials, numeral-compact, headline, section, prose-heading, brand, title-large, title); Roboto Variable (intro, lead, body, body-strong, small, label)
Type sizes: panel-numeral clamp(5rem, 9vw, 8.5rem), display clamp(2.5rem, 4.4vw, 4.25rem), numeral 2.75rem, initials 2.5rem, numeral-compact 2rem, headline clamp(1.5rem, 2.2vw, 1.875rem) (+11 more in the frontmatter)
Spacing: s1 0.5rem, s2 1rem, s3 1.5rem, s4 2rem, s5 3rem, s6 4rem, s7 6rem
Radius: none 0px
North Star: "The Delft Slide, Made Permanent"
Rules:
- The Delft Field Rule. The panel is a full Delft Cyan field with all type in white, as on tudelft.nl.
- The Cyan On White Rule. On white, Delft Cyan only fills (a 3px underline, a pressed button, a 0.6rem square) and is never text.
- The Slab Names Rule. Roboto Slab bold is reserved for things with a name: page titles, area titles and numerals, section heads, venues, people in lists.
- The Numbered List Rule. Content on the white side is a list of rows separated by hairlines, not a grid of boxed cards.
- The Paper Slide Rule. No `box-shadow`, no blur, no gradient fills.
Don't:
- Don't use Delft Cyan (#00a6d6) as text on white; it fails at 2.8:1.
- Don't put running paragraphs in the cyan panel; white on cyan is 2.8:1, so the panel holds only the title, the claim and short lines (brand, proof line, venue index).
- Don't mix type colours in the panel (no navy or Cyan Ink text on the cyan field); it is white type on cyan.
- Don't add hacker clichés (terminals, padlocks, hoodies, binary rain), startup marketing (gradients, CTA-heavy copy), or decorative art that slows scanning.
- Don't ship a photo hero over a grid of boxed cards, or anything that reads as the generic university CMS template.
- Don't add shadows, blurs, gradients or rounded corners.
- Don't set paragraphs, buttons or metadata in Roboto Slab.
Do:
- Do set all panel text in white (#ffffff) on Delft Cyan (#00a6d6), as on tudelft.nl, and keep it large: Intro size or bigger, with only short lines at Small or Label.
- Do use Cyan Ink (#007ba3) for any cyan text, link or numeral on white.
- Do mark the three areas with their slab numerals 1, 2, 3 wherever an area is named: Cyan Ink on white (rows, cards, filters, tables, pagers), white on the cyan panel.
- (+4 more)
Components (10): Cyan Panel (signature), Navigation, Area Rows (signature), Section Head, Person Card, Filter Buttons, Select, Topic Chip, Publication Entry, Data Table
Full: .impeccable/design-full.md (read a section when you need its detail)
