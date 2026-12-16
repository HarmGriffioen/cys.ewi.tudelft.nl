# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Astro (static output, content collections in Markdown/YAML), deployed to GitHub Pages via GitHub Actions on push to `main`. Domain: cys.ewi.tudelft.nl. Publications are pulled at build time from DBLP (per-person PID) or ORCID, never hand-maintained.

## Users

All four audiences matter; none may be served at the expense of another:

- **Prospective PhD students and postdocs** deciding whether to apply: who works here, on what, with whom, and how good the work is.
- **TU Delft MSc students** looking for thesis supervisors, courses, and a sense of which faculty member fits their interest.
- **Academic peers** (reviewers, collaborators, hiring committees) checking publications, people, and research focus.
- **Industry, government, and press** looking for expertise on a topic and a person to contact.

## Product Purpose

The public home of Cyber Security @ TU Delft, the cyber security research group at TU Delft (Faculty of EEMCS, Department of Intelligent Systems). It replaces the CMS pages on tudelft.nl with a site the group itself maintains in Git. Success: a visitor can find the right person for a topic within a minute, sees the group's publication record without anyone updating it by hand, and adding a new PhD student is one Markdown file and a photo.

## Positioning

- Three research areas: **Network Security**, **System Security**, **Cryptography** (privacy-preserving computation).
- Spans theory to systems: from encrypted cloud databases to OS hardening to Internet-scale measurement.
- Internet-scale measurement is a signature: network telescopes, honeypots, botnet monitoring, DNS/.nl operations.
- Consistent top-tier output across security, networking, cryptography and systems venues. Name fields, not a list of conferences: a list would need ten names to cover every field (user, Dec 2026).
- Organized ACM CCS 2026 in The Hague (15-19 Nov 2026): largest edition ever, 1,450+ participants, 486 papers.

## Operating Context

Content editors are group members (faculty, PhDs, support staff) comfortable with Git and Markdown. Updates happen via pull requests to the GitHub repo. Visitors arrive from Google, DBLP, conference pages, vacancy listings, and links in email signatures; many on laptops, a share on phones.

## Capabilities and Constraints

- English only.
- Sections at launch: Home, Research areas (Network / Systems / Cryptography), People, Publications, Teaching (courses, MSc thesis), Contact.
- No news section and no vacancy section at launch.
- People are shown as cards that link out to the personal homepage or TU Delft profile; no individual profile pages. No alumni list.
- Faculty (7): George Smaragdakis (Full Professor), Inald Lagendijk (Distinguished Professor, cross-area), Harm Griffioen, Giovane Moura (part-time, also SIDN Labs), Alexios Voulimeneas, Antreas Dionysiou, Lilika Markatou (Assistant Professors).
- Area mapping: Network = Smaragdakis, Griffioen, Moura. Systems = Voulimeneas, Dionysiou. Cryptography = Markatou. Lagendijk = cross-area (privacy, signal processing, human control over autonomous systems).
- Publications: build-time fetch from DBLP/ORCID with cached fallback; if fetch fails, build still succeeds.
- Undecided: DBLP PIDs / ORCID iDs per person (to be filled in), Zohar Cochavi and Dazhuang Liu topics/supervisors, Kris Oosthoek topic.

## Brand Commitments

- Name: "Cyber Security @ TU Delft". Part of TU Delft EEMCS; must read as an official TU Delft research group, with the TU Delft name present.
- Panel: TU Delft cyan #00A6D6 field with white text, exactly like tudelft.nl (user choice, Dec 2026, after trying navy-on-cyan and a navy field). The user accepted that white on this cyan is 2.8:1 and fails WCAG AA; keep panel type large and keep body-size text out of the panel where possible.
- Keep TU Delft style in mind (user steer, Dec 2026): the site should sit recognisably within the TU Delft visual family (TU Delft cyan, TU Delft typography conventions, the TU Delft name and flame logo where allowed) while being its own group site.
- Not wanted: hacker clichés (terminals, padlocks, hoodies, binary rain), startup marketing (gradients, CTA-heavy copy), a generic university CMS template, or anything too artsy to scan quickly.
- Voice: precise, plain, confident. Short factual sentences, no buzzwords, no hype. Let the research speak.

## Evidence on Hand

- Portrait photos for 20 current members in `src/assets/people/` (imported from TU Delft profile pages). Zohar Cochavi's photo was matched from the listing by position only: verify.
- Bios and research topics from TU Delft profile pages (December 2026).
- Education facts (TU Delft study guide 2024/25, MSc Computer Science): Cyber Security theme = CS4150 Systems Security (Q2), CS4380 Privacy Enhancing Technologies (Q3), CS4430 Network Security (Q4); core course CS4520 Security and Cryptography; research course CS4710 Research in Cyber Security: Hacking Lab. The 4TU specialization and the Executive Master Cyber Security no longer exist (user, Dec 2026).
- Contact: Mekelweg 4 / Van Mourik Broekmanweg 5-6, Delft.
- No testimonials, metrics, or partner logos: do not fabricate any.

## Product Principles

1. People first: every research claim leads to a person you can contact.
2. Zero-maintenance where possible: publications and listings derive from data, not hand-edited pages.
3. Facts over adjectives: real venues, real numbers, real names.
4. One file per change: adding or removing a member, course, or area is a single, obvious edit.

## Accessibility & Inclusion

WCAG 2.2 AA. Full keyboard navigation, visible focus, reduced-motion respected, meaningful alt text on portraits.
