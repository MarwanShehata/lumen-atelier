# Lumen Atelier — website

Static marketing site for **Lumen Atelier** (Люмен Ателье), a hand-built light-art and
kaleidoscope studio in Saint Petersburg. Two product lines: infinity-mirror cubes and
author's kaleidoscopes.

Plain HTML, one stylesheet, one small script. No framework, no build step, no package
manager, no webfonts. Everything here deploys to GitHub Pages exactly as it sits in the
repository.

---

## Page list

Russian is the primary language; every page has an English twin.

| Russian | English | What it covers |
| --- | --- | --- |
| `index.html` | `en.html` | Home: the two lines, the price ladder, what is hand-made, what is certified and what is not |
| `cube.html` | `en-cube.html` | Line 1: the infinity cube — what it is, how the effect works, materials, sizes, honest limits |
| `kaleidoscope.html` | `en-kaleidoscope.html` | Line 2: the kaleidoscope — front-surface optics, the three tiers, materials, honest limits |
| `making.html` | `en-making.html` | The workshop, make-or-buy, materials, firmware, why there is no injection mould |
| `buy.html` | `en-buy.html` | Ordering, delivery, payment, lead time, the cube pre-order, the state of certification |
| `care.html` | `en-care.html` | Care, safety, what voids the warranty |
| `faq.html` | `en-faq.html` | Ten questions, answered plainly |
| `corporate.html` | `en-corporate.html` | Installations, corporate gifts, custom work, technical pack for designers |
| `about.html` | `en-about.html` | The studio and its founder |
| `404.html` | — | Not-found page (Russian) |

The language switch is a plain link between the twins, so it works with JavaScript off.
`<link rel="alternate" hreflang>` pairs the two versions for search engines.

---

## Structure

```
.
├── index.html            ← Russian pages
├── cube.html
├── kaleidoscope.html
├── making.html
├── buy.html
├── care.html
├── faq.html
├── corporate.html
├── about.html
├── en.html               ← English pages (same order)
├── en-cube.html
├── en-kaleidoscope.html
├── en-making.html
├── en-buy.html
├── en-care.html
├── en-faq.html
├── en-corporate.html
├── en-about.html
├── 404.html
├── style.css             ← the only stylesheet
├── main.js               ← the only script
├── favicon.svg
├── .nojekyll             ← stops GitHub Pages running Jekyll over the files
└── README.md
```

Files are flat on purpose: every internal link is a sibling filename, so the site works
identically at a domain root, under a `/<repo>/` project path, and when opened straight
from disk.

---

## Run it locally

Any static file server. No dependencies.

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```

`file://` also works for reading, but a server is better because it matches how the
pages are served.

---

## Deploy

The repository is already configured for GitHub Pages from the `main` branch, root
folder. To move it somewhere else:

1. Push the files to a public repository.
2. **Settings → Pages → Build and deployment → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`.
3. The site appears at `https://<user>.github.io/<repo>/` within a minute or two.

For a custom domain, add a `CNAME` file containing the bare domain and point a `CNAME`
DNS record at `<user>.github.io`.

No Actions workflow, no Jekyll, no build. Pushing a file is publishing it.

---

## Design and engineering notes

- **Dark, product-led.** The object is the hero: the hero art is a CSS infinity mirror and
  an SVG kaleidoscope mandala, both built from the effect itself rather than from a picture
  of it.
- **One stylesheet, one script.** `style.css` holds the whole design system in sectioned
  blocks. `main.js` is about 90 lines and only adds polish.
- **JavaScript off.** Everything readable and navigable without JS: the mobile header is a
  wrapping row of links (no hamburger), the language switch is a link, the FAQ is
  `<details>`, and scroll-reveal animations start from a visible state — the script adds
  the hidden state, never removes it.
- **Responsive from 360 px.** Layout is `clamp()` plus `auto-fit` grids; nothing is fixed
  width, nothing scrolls sideways.
- **Accessible.** Landmarks (`header`/`nav`/`main`/`footer`), a skip link, one `h1` per
  page, `aria-current="page"` on the active nav item, visible `:focus-visible` rings,
  text contrast above 4.5:1 throughout, decorative art marked `aria-hidden`, and every
  illustration has either a role and a label or is hidden.
- **Fast.** No webfonts, no libraries, no images. The whole site is roughly 250 KB of text
  and one 21 KB stylesheet. The only animation is CSS and respects
  `prefers-reduced-motion`.
- **Print.** A small print stylesheet drops the header, footer and animations.

### Illustrations

There is no product photography yet. Every image slot is a **designed plate**: a dark
panel with a fine grid, a drawing of the actual object (CSS infinity mirror, SVG mandala,
SVG brass tube, SVG optics diagram, SVG cut sheet, SVG assembly bench) and a caption that
describes the photograph that will replace it. The plates are captioned as shot lists on
purpose — they read as a deliberate art direction, not as a broken image.

Each plate is marked `Эскиз` / `Sketch` in the corner. When real photographs exist, replace
the `.plate` block with an `<img>`; the CSS class set is already there (`.plate--tall`,
`.plate--wide`).

---

## What is placeholder

These need real values before the site is announced. All of them are marked with a comment
in the source.

| Item | Where | Note |
| --- | --- | --- |
| Telegram handle `@lumenatelier` | every page (header CTA, footer, contact blocks) | Not in the business plan. Replace with the real channel. |
| E-mail `hello@lumenatelier.ru` | every page | Not in the business plan. Needs a real mailbox and the domain. |
| Domain | `hreflang`, canonical | No canonical tags are emitted until the domain is known. |
| `og:image` | `<head>` | Deliberately absent: it needs a real photograph. |
| Delivery carrier and exact rate | `buy.html` | 450 ₽ comes from the plan's channel cost; the carrier and the tariff by city are not decided. |
| Payment provider | `buy.html` | The site says "card by link / invoice". No checkout is integrated, by design: orders happen by conversation. |
| Product photography | every gallery | Replaced by designed plates, each captioned with the shot it needs. |
| Russian form of the brand name | footer, `<title>` | «Люмен Ателье» is a transliteration. The plan's risk section requires a Russian form on websites; confirm the exact wording with a trademark attorney before filing. |
| Trademark status | `buy.html` | The page says the application has **not** been filed. Update only when it actually is. |

---

## Content rules

The copy is taken from the business plan dated 18 December 2026 and does not invent
figures. Three things are stated as they are, and they should stay that way:

1. **The cube is not certified yet.** TR CU 004/2011 and TR CU 020/2011 documents are not
   obtained, Chestny Znak marking is not registered, so the cube is sold as a pre-order
   with a refundable deposit and a written delivery date. Never let the site imply
   otherwise.
2. **Firmware version 1 runs on the open WLED core** with the studio's own presets and
   build. The custom scene editor is future work. The site says so on the product page and
   in the FAQ.
3. **K1 uses ordinary mirrors** and is described as a compromise, not as an equivalent to
   the front-surface tiers.

Prices: cubes 14,900 / 24,900 ₽; kaleidoscopes 3,990 / 9,900 / 24,900 ₽; custom from
35,000 ₽; workshops 2,500 ₽ per person.
