# TECHNICHE FOUNDATION website

Static site for [technichefoundation.org](https://technichefoundation.org/), served by GitHub Pages from the `main` branch. No build step, no trackers, no third-party fonts or scripts.

| Path | Page |
| --- | --- |
| `index.html` | Home |
| `exit-strategy/index.html` | Exit Strategy landing page (its own design, see below) |
| `small-business/index.html` | Small Business Technology On-Ramp (in development) |
| `about/index.html` | Mission, legal status, location |
| `give/index.html` | Giving holding page. **This URL is permanent: printed QR codes point to `/give/`.** |
| `contact/index.html` | Contact |
| `404.html` | Not found |
| `assets/site.css` | Shared styles |

Header and footer are repeated in every page; change all of them together.

## Required wording

The status line must appear verbatim in the footer of every page and in the body of `/about/` and `/give/`:

> TECHNICHE FOUNDATION is a Michigan nonprofit corporation. It has not yet been recognized as tax-exempt by the IRS, and contributions are not currently tax-deductible.

Do not add payment links or donation forms, a street address, phone numbers, the EIN, or anything that identifies people or camp locations.

## Exit Strategy page

`exit-strategy/index.html` is the Exit Strategy "Landing page" design converted to static HTML. It does not use the shared header, footer or `assets/site.css`. Its layout is inline, as exported from the design. Page basics and fonts are in `assets/exit-strategy/es.css`.

- Art: `assets/exit-strategy/hero.jpg` (wordmark) and `assets/exit-strategy/mark.jpg` (round mark). To change the art, replace those two files and keep the names.
- Fonts: self-hosted in `assets/exit-strategy/fonts/` under the SIL Open Font License. No external requests.
- The status line appears once, in the page footer.

### App screens on the Exit Strategy page

The "Inside the app" section (`#app`) shows real Trailmap screens. The images are in `assets/exit-strategy/app/`: a full capture and a `-thumb` crop for each screen. `assets/exit-strategy/viewer.js` opens the full capture in a viewer; without it each tile is a plain link to its image.

- Where they came from: a local copy of the Trailmap (`ncypher/exit-strategy-trailmap`, commit `84cf63f`) run against sample data. Nothing was read from the live database. The pictures inside the screens are the app's own seed drawings, marked "Demo placeholder image".
- `field-map.webp` is page 1 of `docs/samples/field-map-river-point-portrait.pdf` from that repo.
- On the two coordinator screens the time and location line is blurred.
- To replace a screen, keep the file names and sizes. Phone captures are 780 px wide and their thumbs are 520 x 747. The field map is 935 x 1210 and its thumb is 760 x 727.

Anything added to this section follows the page rules below: sample data only, no people, no report or camp locations.

Rules for this page, on top of the ones above:

- No photos of people, ever. No photos of camps, tents or belongings.
- No maps or locations of camps or reports. Public numbers are totals only: bags, pounds, cleanups.
- Paid crews and funding are plans until they are real. Do not state wages, dates or sponsors as facts.
- Do not invent statistics.

## Run locally

```sh
python -m http.server 8000
# open http://localhost:8000
```
