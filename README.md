# Cityreklam – Webflow → Lovable Migration

This project is a **Webflow export** of [cityreklam.se](https://www.cityreklam.se) prepared to run
locally with Vite and to be deployed/managed through **Lovable**.

---

## Project structure

```
/
├── index.html                          ← Homepage
├── nyheter.html                        ← News listing
├── om-oss.html                         ← About us
├── kontakt.html                        ← Contact
├── prislista.html                      ← Price list
├── tips-info.html                      ← Tips & Info
├── vart-erbjudande.html                ← Offering overview
├── vart-erbjudande-arlanda-express.html
├── vart-erbjudande-skistar.html
├── skistar-valjer-cityreklam.html      ← News article (case study)
├── fjordkraft-valde-arlanda-express…html ← News article (case study)
├── avtalsvillkor.html                  ← Terms of agreement
├── forsaljningsvillkor.html            ← Sales conditions
├── kvalitetspolicy.html                ← Quality policy
├── kvalitetsledningssystem.html        ← ISO 9001
├── miljopolicy.html                    ← Environmental policy
├── miljocertifiering.html              ← ISO 14001
├── detail_*.html                       ← CMS collection-item templates (empty shells)
├── css/
│   ├── normalize.css
│   ├── webflow.css
│   └── cityreklam-22da439bf643401fc13fcff41404.webflow.css  ← All site styles
├── js/
│   └── webflow.js                      ← Webflow runtime (interactions, slider, nav…)
├── fonts/                              ← GT Alpina + PP Radio Grotesk (local woff2/otf)
├── images/                             ← All site images
├── videos/                             ← Background videos
├── documents/                          ← PDFs
├── vite.config.js                      ← Vite config (all HTML pages auto-registered)
└── package.json
```

---

## Quick start (local preview)

> **Requires Node 18+** (project uses Node 24 – any recent LTS works)

```powershell
# 1. Install dependencies (first time only)
npm install

# 2. Start dev server → opens http://localhost:3000
npm run dev
```

Navigate between pages using the site's own navbar links – they all work as
relative `.html` links which Vite serves natively.

To stop the server, close the terminal or press `Ctrl + C`.

---

## Build for production / Lovable deploy

```powershell
npm run build
```

Output lands in `dist/`. Vite processes every `.html` file at the project root,
copies all assets (images, fonts, videos) and produces a fully self-contained
static build ready for any static host.

---

## How the site works

| Concern | Solution |
|---|---|
| **Styling** | Three CSS files in `css/` (normalize → Webflow base → site-specific). No pre-processor needed. |
| **Interactions / nav** | `js/webflow.js` (bundled Webflow runtime + jQuery). Loaded via `<script src>` in every page. |
| **Fonts** | All custom fonts (GT Alpina, PP Radio Grotesk, Radio Grotesk) served locally from `fonts/`. Google Fonts CDN is used only for PT Sans. |
| **Sliders** | Swiper.js loaded from jsDelivr CDN. Initialised with inline `<script>` blocks in each page. |
| **Cookie consent** | Finsweet `fs-cc` loaded from jsDelivr CDN. |
| **Analytics** | Google Analytics `G-3PJ3THXHD9` – loaded via GTM. Safe to remove for dev. |
| **Videos** | Local `.mp4`/`.webm` pairs in `videos/`. Background video elements use Webflow's `w-background-video` pattern. |

---

## CMS strategy (Lovable-native)

Because Webflow exports **do not include CMS collection items**, the `detail_*.html`
files are empty page shells. The plan is to **replace the Webflow CMS with
content managed directly through Lovable prompts**:

| Page type | Current state | Lovable plan |
|---|---|---|
| `nyheter.html` (news list) | Static HTML, 2 hardcoded articles | Add/edit news items via Lovable prompt |
| `detail_nyheter.html` (article template) | Empty shell | Fill with real article content per prompt |
| `detail_inspiration.html` | Empty shell | Populate inspiration/case content |
| `detail_prislista.html` | Empty shell | Populate pricing detail content |
| `detail_kontakt.html` | Empty shell | Populate contact page variant |
| `detail_bussytor.html` | Empty shell | Populate bus-surface details |
| `detail_distributionslista.html` | Empty shell | Populate distribution list |
| `detail_lediga-tjanster.html` | Empty shell | Populate job listings |

**Workflow**: Tell Lovable what content to add/change → it edits the HTML
directly → commit → deploy.

---

## Known notes

- The `old-site/` folder contains the previous website version. It is not linked
  from the live site and can be removed at any time.
- `style-guide.html` is a Webflow design-system reference page; not linked in
  the live nav.
- Webflow's `data-wf-page` / `data-wf-site` attributes on `<html>` are
  cosmetic remnants; they have no effect outside the Webflow platform.
- The Typekit script (`xpw3ege.js`) loads the **neue-haas-grotesk** font family
  used for body text. It requires a valid Typekit/Adobe Fonts plan tied to the
  domain.
