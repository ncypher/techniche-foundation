# TECHNICHE FOUNDATION website

Static site for [technichefoundation.org](https://technichefoundation.org/), served by GitHub Pages from the `main` branch. No build step, no trackers, no third-party fonts or scripts.

| Path | Page |
| --- | --- |
| `index.html` | Home |
| `exit-strategy/index.html` | Exit Strategy program |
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

## Exit Strategy logo

The logo is a text placeholder (`.es-wordmark`) in `exit-strategy/index.html`. The comment above it shows the `<img>` to swap in.

## Run locally

```sh
python -m http.server 8000
# open http://localhost:8000
```
