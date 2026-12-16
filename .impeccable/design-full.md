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

## Overview

**Creative North Star: "The Delft Slide, Made Permanent"**

Every page is a TU Delft presentation slide held still. One solid field of TU Delft cyan carries the site name, the page title and the claim in white type, exactly as tudelft.nl does; beside it, on white, everything else is a calm list: numbered areas, people, papers, courses, separated by navy hairlines. The cyan field is a material, not an accent: it fills a third of the desktop viewport top to bottom and becomes the top block on phones. The page title in that field changes like a slide when you navigate; nothing else moves much.

The system refuses the photo hero over a card grid that every lab site ships, and it refuses the three things this audience reads as unserious: hacker clichés (terminals, padlocks, binary rain), startup marketing (gradients, CTA-heavy copy), and art that slows scanning. It must also never collapse into the generic university CMS template; the full-height cyan field and the numerals 1, 2, 3 are what keep it recognisably its own while staying inside the TU Delft family.

Reading is the job. Type is Roboto Slab bold for anything that names something (titles, area numerals, person names in lists) and Roboto for everything you read. Density is moderate, rhythm is an 8px module, corners are square.

**Key Characteristics:**
- One full-height TU Delft cyan field per page with white type; white reading column beside it.
- Numerals 1, 2, 3 (white on the cyan field, Cyan Ink on white) identify Network Security, System Security and Cryptography everywhere on the site.
- Lists over cards: hairline-ruled rows for areas, papers, courses and contacts.
- Roboto Slab bold names things; Roboto reads.
- Square corners, no shadows, no gradients.

## Colors

Two TU Delft colours do all the work: cyan as the field (with white type, as on tudelft.nl), navy as the ink on white; every other value is a derived tint, a white alpha on cyan, or a contrast-safe shade of those two.

### Primary
- **Delft Cyan** (#00a6d6): The field colour. Fills the side panel (with white type). On white it only fills: the active-nav underline, pressed filter buttons, the hover underline that grows under area titles, the small square before each venue heading, and text selection. Never text on white (2.8:1).
- **Cyan Ink** (#007ba3): Cyan made legible on white (4.8:1). Area numerals, links in prose, footer and section-head links, email addresses, the initials placeholder.
- **Cyan Wash** (#e5f6fb): The quietest tint. Photo placeholders behind portraits, topic chips, filter-button hover, inline code background.

### Neutral
- **Delft Navy** (#0c2340): All text on white, and the focus ring inside the cyan panel (where white would be too faint). Also the full-strength rule above section heads, the footer and the pager, and the focus outline.
- **Navy Soft** (#0c2340cc): Secondary reading text: area summaries, author lists, topic descriptions.
- **Navy Muted** (#3d4f66): Metadata and labels (`.meta`), table headers, list separators.
- **Hairline** (#0c234024): The divider between list rows and the resting underline colour of quiet links.
- **Paper** (#ffffff): The reading ground, never tinted; also every word on the cyan panel, including "@ TU Delft", the area numeral and the venue tier labels.

### Panel (white on cyan)
- **Panel Link Rule** (#ffffffb3): Resting underline of links on the panel; turns solid white on hover.
- **Panel Hairline** (#ffffff80): Divider on the panel (above the home proof line).
- Venue counts on the panel are white at 0.85 opacity.

White on Delft Cyan measures 2.8:1 and does not meet WCAG AA for text. This is a brand commitment the group chose knowingly (PRODUCT.md, "Panel"), matching tudelft.nl; the system compensates by keeping panel type large and keeping body-size text out of the panel where possible.

### Named Rules

**The Delft Field Rule.** The panel is a full Delft Cyan field with all type in white, as on tudelft.nl. No second colour of type on it; the only non-white mark in the panel is the navy focus ring.

**The Cyan On White Rule.** On white, Delft Cyan only fills (a 3px underline, a pressed button, a 0.6rem square) and is never text. Cyan that must be read on white is Cyan Ink.

## Typography

**Display Font:** Roboto Slab (variable; fallback Georgia, serif), always weight 700. TU Delft's slab: sturdy, academic, unmistakably the house.
**Body Font:** Roboto (variable; fallback Helvetica Neue, Arial, sans-serif), weights 400, 500 and 600. Plain and fast to scan.

Slab names things; sans reads. Headings use balanced wrapping and slight negative tracking; paragraphs use pretty wrapping and a 68ch measure.

### Hierarchy
- **Panel Numeral** (Slab 700, clamp(5rem, 9vw, 8.5rem), line-height 0.85, -0.03em): The area number above the title in the cyan panel on research area pages. White on cyan.
- **Display** (Slab 700, clamp(2.5rem, 4.4vw, 4.25rem), line-height 1.02, -0.015em): The page title inside the cyan panel, white. One per page.
- **Numeral** (Slab 700, 2.75rem, line-height 0.95): The area numerals 1, 2, 3 in Cyan Ink, in a 4.5rem column. **Numeral Compact** (2rem) replaces it under 40rem.
- **Initials** (Slab 700, 2.5rem): Cyan Ink initials in a portrait placeholder when no photo exists.
- **Headline** (Slab 700, clamp(1.5rem, 2.2vw, 1.875rem), line-height 1.12): Area titles in the numbered rows.
- **Section** (Slab 700, 1.625rem): Section heads and publication tier titles, each with a full navy rule above.
- **Prose Heading** (Slab 700, 1.5rem): h2 inside running prose; prose h3 uses Title.
- **Brand** (Slab 700, 1.375rem, line-height 1.15): The top line of the panel: "Delft University of Technology" on the home page, "Cyber Security @ TU Delft" on inner pages; white.
- **Title Large** (Slab 700, 1.3125rem): Faculty card names.
- **Title** (Slab 700, 1.25rem): Venue headings, pager titles, contact names, prose h3.
- **Intro** (Roboto 400, clamp(1.125rem, 1.45vw, 1.3125rem), line-height 1.5, max 34ch): The claim under the panel title.
- **Lead** (Roboto 400, 1.125rem, line-height 1.65): Area-page prose and the contact address. Student card names use this size in Slab.
- **Body** (Roboto 400, 1.0625rem, line-height 1.6, max 68ch): Running text and area summaries.
- **Body Strong** (Roboto 500, 1rem): Navigation links and table cells.
- **Small** (Roboto 400 or 500, 0.9375rem, line-height 1.5): Secondary text: author lists, positions, topics, faculty name lines, brand group name, filter buttons, section-head links, footer, table-of-contents.
- **Label** (Roboto 400, 0.875rem, line-height 1.5, tabular numerals, Navy Muted): Metadata, years, venues, area tags, chips, the panel unit line, table headers.

### Named Rules

**The Slab Names Rule.** Roboto Slab bold is reserved for things with a name: page titles, area titles and numerals, section heads, venues, people in lists. Never set a paragraph or a button label in slab.

## Layout

A two-column frame on desktop: the cyan panel takes `minmax(22rem, 38%)` on the left, sticky and full viewport height (100dvh); the right column stacks navigation (right-aligned), main content (max 66rem) and footer (max 58rem). Horizontal gutters are `clamp(2rem, 5vw, 4rem)`.

Spacing follows an 8px module (s1 0.5rem through s7 6rem). Rows inside a list are separated by s2 to s4 of padding and a hairline; sections are separated by s7 (6rem) and open with a full navy rule and a slab head. Grids for portraits use `auto-fill` with 9rem (students) and 11.5rem (faculty) minimums and gaps of s5 by s4.

Breakpoints: at 60rem the frame becomes a single column ordered nav, panel, main, footer; the panel loses its sticky height and the unit line. At 40rem card grids fix at two columns and numerals shrink to a 3rem column.

### Named Rules

**The Numbered List Rule.** Content on the white side is a list of rows separated by hairlines, not a grid of boxed cards. Portrait grids are the only grid, and their cards carry no border or background.

## Elevation & Depth

Flat. There are no shadows anywhere in the system; depth comes only from the cyan field against white and from rule weight (1px navy for section boundaries, 1px hairline for rows). The only layering is the sticky panel, which does not cast anything.

### Named Rules

**The Paper Slide Rule.** No `box-shadow`, no blur, no gradient fills. If something needs to stand apart, give it a rule or a cyan field.

## Shapes

Square. Corners are 0 on everything (the only radius token is `none`, 0px): buttons, selects, chips, photos and placeholders. Portraits crop to 4:5 with the face held at 50% 22%; the home-page face strip crops to 1:1. Rules are 1px; the active nav and hover underlines are 3px; link underlines are 1px at 0.2em offset and thicken to 2px on hover.

## Components

### Cyan Panel (signature)
The slide. Delft Cyan background, white text, sticky full height on desktop. Top: the Brand line, "Delft University of Technology" on the home page (links to tudelft.nl) and "Cyber Security @ TU Delft" on inner pages (links home; hover adds a 2px white underline). Bottom-aligned: on research area pages a large white slab area numeral (clamp 5rem to 8.5rem, the same 1/2/3 system as the Area Rows), the Display page title ("Cyber Security @ TU Delft" on the home page), the Intro claim, then a panel slot: on the home page a short proof line (ACM CCS 2026, top venues) above a Panel Hairline, on the publications page a two-column venue index with white slab tier labels and counts at 0.85 opacity. The home page ends with the faculty/department line at 0.875rem. Panel links rest on a Panel Link Rule underline that turns solid white on hover; focus rings in the panel are 3px Delft Navy. On page navigation the title leaves upward (180ms) and the new one rises in (420ms, ease-out) via view transitions.

### Navigation
Text links, Roboto 500 1rem, no background. A transparent 3px bottom border turns Hairline on hover and Delft Cyan for the current page (`aria-current`). Right-aligned on desktop, left-aligned and wrapping on mobile.

### Area Rows (signature)
An ordered list: a 4.5rem column with the Cyan Ink numeral, then the Headline area title (link), a one-sentence Navy Soft summary, optional topic chips, and a Body Strong line of faculty names separated by muted middots. Hovering or focusing the title grows a 3px Delft Cyan underline from left (0.35s ease-out). Rows are divided by hairlines; the first has none.

### Section Head
A full 1px navy rule, then a flex row: slab Section heading left, a Cyan Ink "see all" link right. s4 below.

### Person Card
No box: a 4:5 portrait on Cyan Wash (initials in slab Cyan Ink when no photo), slab name, position at 0.9375rem / 500, optional Navy Soft topic, and a Label line of area tags (slab Cyan Ink numeral plus area name) and supervisors. The whole card is the link via a stretched pseudo-element; hover underlines the name in cyan at 2px; keyboard focus draws a 3px navy outline 6px out around the card. Filtered-out cards dim to 0.28 opacity in grayscale.

### Filter Buttons
Square toggle buttons: Paper background, 1px navy border, Roboto 500 0.9375rem, padding 0.4rem 0.85rem, an area numeral in slab Cyan Ink. Hover: Cyan Wash. Pressed (`aria-pressed="true"`): Delft Cyan fill and border, numeral turns navy. A live status line in Label style sits below.

### Select
Native select restyled square (`appearance: none`): Paper with an inline navy chevron, 1px navy border, radius 0, padding 0.45rem 2.5rem 0.45rem 0.75rem, min-width 16rem. Hover: Cyan Wash.

### Topic Chip
Label-size text on Cyan Wash, padding 0.2rem 0.6rem, square, not interactive.

### Publication Entry
A hairline-separated row: paper title in Roboto 500 (link with a Hairline underline that turns cyan on hover), authors in Navy Soft 0.9375rem with group members in 600 Delft Navy, then a Label line with venue (500, navy) and year. Grouped on the publications page under venue headings marked by a 0.6rem Delft Cyan square, within tiers headed by Section type.

### Data Table
Teaching table with columns Code, Course, Quarter, Taught by and Area: full width, tabular numerals, 0.8125rem Navy Muted headers over a 1px navy rule, rows divided by hairlines, course codes in 500 nowrap, lecturer names in Small Navy Soft ("See study guide" in Label when none are listed), course links and area numerals in Cyan Ink (slab for numerals).

## Do's and Don'ts

### Do:
- **Do** set all panel text in white (#ffffff) on Delft Cyan (#00a6d6), as on tudelft.nl, and keep it large: Intro size or bigger, with only short lines at Small or Label.
- **Do** use Cyan Ink (#007ba3) for any cyan text, link or numeral on white.
- **Do** mark the three areas with their slab numerals 1, 2, 3 wherever an area is named: Cyan Ink on white (rows, cards, filters, tables, pagers), white on the cyan panel.
- **Do** separate list rows with 1px Hairline (#0c234024) and open sections with a 1px Delft Navy rule.
- **Do** keep corners square (0px) and surfaces flat.
- **Do** keep reading text to a 68ch measure and the panel claim to 34ch.
- **Do** keep focus visible: 3px Delft Navy outline, 3px offset on white (6px around person cards); 3px Delft Navy in the cyan panel too.

### Don't:
- **Don't** use Delft Cyan (#00a6d6) as text on white; it fails at 2.8:1.
- **Don't** put running paragraphs in the cyan panel; white on cyan is 2.8:1, so the panel holds only the title, the claim and short lines (brand, proof line, venue index).
- **Don't** mix type colours in the panel (no navy or Cyan Ink text on the cyan field); it is white type on cyan.
- **Don't** add hacker clichés (terminals, padlocks, hoodies, binary rain), startup marketing (gradients, CTA-heavy copy), or decorative art that slows scanning.
- **Don't** ship a photo hero over a grid of boxed cards, or anything that reads as the generic university CMS template.
- **Don't** add shadows, blurs, gradients or rounded corners.
- **Don't** set paragraphs, buttons or metadata in Roboto Slab.
