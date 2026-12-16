# cys.ewi.tudelft.nl

Website of Cyber Security @ TU Delft. It is built with [Astro](https://astro.build) and deployed to GitHub Pages on every push to `main`.

## Common edits

Every change is one file. Open a pull request, or edit directly on GitHub.

| To do this | Edit |
|---|---|
| Add a person | Create `src/content/people/<first-last>.md` (copy an existing file) and put the photo in `src/assets/people/<first-last>.jpg`. |
| Remove a person | Delete their `.md` file and photo. |
| Change someone's title, topic or links | Their file in `src/content/people/`. |
| Change a research area text or topics | `src/content/areas/network.md`, `systems.md` or `cryptography.md`. |
| Add or change a course | `src/content/courses.yaml`. |
| Change the mission line, address or footer links | `src/data/site.ts`. |
| Give a new venue its own heading on Publications | `src/data/venues.mjs`. |

### Person file fields

```yaml
---
name: "Jane Doe"
role: phd                 # faculty | postdoc | phd | support
position: "PhD candidate" # shown under the name
areas: [network]          # network | systems | cryptography; empty = across all areas
topic: "One sentence on what you work on."
photo: ../../assets/people/jane-doe.jpg   # portrait, ideally 4:5, at least 600px wide
homepage: "https://..."   # the card links here; falls back to `profile`
profile: "https://www.tudelft.nl/..."
email: "J.Doe@tudelft.nl"
orcid: "0000-0000-0000-0000"  # faculty and postdocs: publications are fetched from this
dblp: "12/3456"           # optional; used when dblp.org answers
supervisors: [george-smaragdakis]  # file names of other people
order: 10                 # lower comes first within a role
---
```

The build checks every field. A typo in an area name, a broken URL, or a supervisor that does not exist stops the build with a clear error.

## Publications

`npm run pubs` reads the `orcid` (and `dblp`) field of every faculty member and postdoc, fetches their works from ORCID, fills in venue and authors from OpenAlex, and writes `src/data/publications.json`. GitHub Actions runs it before every deploy and every Monday morning. If the sources are down, the last committed list is kept and the build still succeeds.

To fix a paper that shows up wrong, correct it at the source (your ORCID record); the site follows on the next run.

## Local development

Requires Node 22 or newer.

```sh
npm install
npm run dev      # http://localhost:4321
npm run pubs     # refresh publications
npm run build    # production build in dist/
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages. One-time setup in the repository: Settings, Pages, Source: GitHub Actions. The custom domain comes from `public/CNAME`; point a CNAME record for `cys.ewi.tudelft.nl` to `<owner>.github.io`.

## Design

`PRODUCT.md` records who the site is for and what it must do. `DESIGN.md` records the visual system (TU Delft cyan panel, Roboto Slab and Roboto, numbered areas). Read both before changing the look.
