# 🧱 LEGO WeDo 2.0 Catalog

[![PWA Ready](https://img.shields.io/badge/PWA-Ready-success?style=for-the-badge&logo=pwa)](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JS-yellow?style=for-the-badge&logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![No Frameworks](https://img.shields.io/badge/No-Frameworks-red?style=for-the-badge)](https://en.wikipedia.org/wiki/Plain_Vanilla)

- **🌐 Live Web App:** [sivochka.com/lego-catalog/](https://sivochka.com/lego-catalog/) (`uk` at `/`, `en` at `/en/`, `ru` at `/ru/`, `pl` at `/pl/`, `ko` at `/ko/`)
- **👨‍🏫 Author:** [sivochka.com](https://sivochka.com/)

An offline-first PWA catalog of **582 LEGO WeDo 2.0 building instructions** across **26 categories** (BrickBot Study Archive) for robotics educators and parents. Features **549 verified WeDo 2.0 Scratch 3.0 programs** with one-click export to [pyScratch](https://sivochka.com/pyScratch/), gamified progress tracking, favorites, ratings, and a built-in "Instructions Roulette".

## Architecture & Build Pipeline

```mermaid
flowchart LR
  DATA["data_localized.js (582 models, 5 locales)"] --> GEN["scripts/generate-pages.mjs"]
  PROG["wedo-programs.js (549 programs)"] --> GEN
  I18N["translations.js (255 keys x 5 locales)"] --> GEN
  GEN --> SEO["3044 Static SEO Pages (c/, m/, 5 locales) + sitemap.xml (3046 URLs)"]
  PROG --> WB["wedo-blocks.js + vendor/scratchblocks/"]
  WB -->|"Open in pyScratch (?code=&name=)"| PYS["sivochka.com/pyScratch/"]
```

## Key Features

- **Progressive Web App (PWA):** Installable on Windows, Android, and iOS; offline-first shell caching via `sw.js` (excludes external Google Drive PDFs, static `/m/` & `/c/` pages, and `/m/*` analytics).
- **549 Verified WeDo 2.0 Scratch Programs:** Rendered with bundled `vendor/scratchblocks/` (`wedo-blocks.js`, `wedo-programs.js`) and bridged directly to **pyScratch** (`scratchblocksToPython()`):
  - 30 motion-sensor (`distance`) programs, 9 tilt-sensor (`tilted`) programs, 220 sound-enabled programs using verified names from the 353 official Scratch 3.0 sounds (`scripts/scratch-sounds.json`), and 290 motor/LED-only programs.
  - 33 models in «Моделі без смартхаба» (including 29 «Міні-моделі») have 0 WeDo programs by design (enforced by CI).
- **5-Language i18n (`uk`, `en`, `ru`, `pl`, `ko`):** Unified compact language dropdown, dynamic UI switching without reload, and loop-proof locale routing verified by `scripts/check-i18n.mjs`.
- **Instructions Roulette & WeDy Assistant:** Web Audio synthesized roulette (`roulette.js`) and interactive helper (`wedy-bot.js`).
- **Favorites, Build Timer & Data Healing:** Tracks favorites, ratings, built status, and build timers in `localStorage` with automatic path migration (`store.js` → `LegoStore.healData()`).
- **Smart Search & Faceted Filtering:** Instant search and facet filtering (`sensor`, `mech`, `diff`) via `getModelFacets()`, kept 100% identical between `app.js` and `scripts/generate-pages.mjs`.

## Tech Stack

- **HTML5 & CSS3:** Unified **Friendly Arcade** design system (`vendor/friendly-arcade/`, WCAG AAA contrast, `>= 44px` touch targets, `:focus-visible`, `prefers-reduced-motion`).
- **Vanilla ES6+ JavaScript:** Zero runtime dependencies (`app.js`, `store.js`, `roulette.js`, `translations.js`, `wedy-bot.js`, `wedo-blocks.js`, `wedo-programs.js`, `data_localized.js`, `sw.js`).
- **Node 18+ Static Generator & Gates:** Dependency-free `.mjs` scripts for SEO page generation, program/sound validation, i18n parity, and link checks.

## How to Add New Models

Models live in `data_localized.js` with localized titles across all 5 languages (`uk`, `en`, `ru`, `pl`, `ko`):

```javascript
{
  "t": {
    "uk": "Робот-павук",
    "en": "Spider Robot",
    "ru": "Робот-паук",
    "pl": "Robot-pająk",
    "ko": "거미 로봇"
  },
  "c": "Роботи", // Primary category
  "ac": ["Роботи", "Тварини"], // All categories for filtering
  "i": "https://path-to-image.jpg", // Thumbnail image
  "p": "https://drive.google.com/pdf-link" // Unique path (acts as ID)
}
```

If the model uses a SmartHub, add its unique Scratch program to `wedo-programs.js` (keyed by `slugifyUk(item.t.uk)`). Models in «Моделі без смартхаба» or «Міні-моделі» must not have a `wedo-programs.js` entry.

## Static SEO Pages, Sitemap & CI Gates

Crawlable category (`c/<slug>/`) and model (`m/<slug>/`) pages are generated across all 5 locales (`/`, `/en/`, `/ru/`, `/pl/`, `/ko/`) — **3044 generated pages** and **3046 sitemap URLs** with reciprocal `hreflang` and `x-default` → Ukrainian. Never edit generated directories (`c/`, `m/`, `{en,ru,pl,ko}/`) by hand.

After updating `data_localized.js`, `wedo-programs.js`, `translations.js`, or assets (remember to bump the `?v=` cache-busting token synchronously in `index.html`, `legal.html`, `ASSET_VER` in `scripts/generate-pages.mjs`, and `CACHE_NAME` in `sw.js`), run:

```bash
# 1. Syntax check all root *.js and scripts/*.mjs
for f in *.js scripts/*.mjs; do node --check "$f"; done

# 2. Regenerate static pages & sitemap (idempotent)
node scripts/generate-pages.mjs

# 3. Run all verification gates
node scripts/check-wedo-programs.mjs     # 549 programs, 0 no-hub leaks, 0 obsolete blocks, 353 Scratch sounds, getModelFacets parity
node scripts/check-i18n.mjs              # 255 keys x 5 locales, 26 categories, zero Cyrillic leakage in en/pl/ko
node scripts/generate-pages.mjs --check  # exit 1 if any generated page is out of date
node scripts/check-links.mjs             # verify external instruction links
```

## How to Add a New Language

1. Add the locale key across all 255 keys and 26 categories in `translations.js`.
2. Add localized model titles for the new locale in `data_localized.js`.
3. Add the language option to the compact language dropdown in `index.html`, `legal.html`, and `scripts/generate-pages.mjs`, plus scratchblocks dropdown mappings in `vendor/scratchblocks/`.
4. Run `node scripts/generate-pages.mjs` and verify with `node scripts/check-i18n.mjs` and `node scripts/check-wedo-programs.mjs`.

## Legal Disclaimer & LEGO® Fair Play Policy

This catalog is an **open non-commercial educational project** created for robotics teachers, schools, and STEM clubs.

- **Trademark Notice:** LEGO® is a trademark of the LEGO Group of companies which does not sponsor, authorize or endorse this site. / LEGO® є торговою маркою LEGO Group, яка не спонсорує, не авторизує та не підтримує цей сайт.
- **Copyright:** All building instructions, images, and materials belong to their legal owners and creators.
- **Fair Use:** This project is intended solely for non-commercial educational purposes under Fair Use principles.
- **Affiliation:** This site is not a product of the LEGO Group and is not officially endorsed or sponsored by them. No commercial sale of sets or official LEGO Education courses takes place here.

## Author (`Ihor Sivochka / Figarist`)

Created by **Ihor Sivochka (Ігор Сівочка / Figarist)**.

- **Hub:** [sivochka.com](https://sivochka.com/)
- **GitHub:** [Figarist/lego-catalog](https://github.com/Figarist/lego-catalog)
- **Friendly Arcade UI:** [Figarist/friendly-arcade](https://github.com/Figarist/friendly-arcade) — zero-dependency WCAG AAA design system powering this app
