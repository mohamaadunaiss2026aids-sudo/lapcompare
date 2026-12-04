# LapCompare — Laptop Discovery & Comparison Platform

**Team CODE SYNDICATE** · **ShadowCode 2026 Web Application Design Contest** · Sri Eshwar College of Engineering

LapCompare is a 100% offline-capable web application built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, backend services, databases, external APIs, or build tools). It features a Professional Neo-Brutalist design system (`#E8EEF2` cool blue-grey canvas, `#D5E2E8` subtle surface bands, `#174A52` deep teal accents, `#F5C842` primary CTAs, `#171A20` primary ink, `#2563EB` light-surface focus accent), a subtle CSS blueprint grid, restrained cursor-reactive interactions, and transparent side-by-side hardware comparisons.

---

## Team Members

**Team Name:** Code Syndicate

| Name | Register Number |
| --- | --- |
| Mohammad Unais S | 722826243123 |
| Jeeva B | 26AD086 |
| Kavin Adithya E.P | 26AD099 |
| Mohan K | 26AD126 |

---

## Technology Stack

- **HTML5:** Semantic four-page architecture (`index.html`, `categories.html`, `details.html`, `compare.html`) with ARIA live regions and keyboard-accessible controls.
- **CSS3:** Custom property design tokens, responsive CSS Grid/Flexbox layouts (`390px`, `768px`, `1200px+`), Neo-Brutalist hard shadows and borders, subtle blueprint grid background, and `prefers-reduced-motion` / touch-first guards.
- **Vanilla JavaScript:** Classic `<script defer>` module chain (`js/data.js` → `js/compare.js` → `js/render.js` → `js/app.js`) with URL query routing (`?id=`, `?category=`, `?a=&b=`), safe DOM rendering, and `requestAnimationFrame` cursor-reactive LERP.
- **Offline Local Assets:** Self-hosted `.woff2` fonts (`Space Grotesk`, `Inter`, `JetBrains Mono`), local hardware and category photography, and SVG schematic fallbacks for `file://` execution with zero external dependencies.

---

## Four-Page Structure

1. **`index.html` — Home + Explore**: Editorial split hero, live multi-criteria Laptop Discovery (search, brand, max price, hardware spec, sort), Featured Laptops, 6 Explore Categories, and 4 Popular Comparisons.
2. **`categories.html` — Six Laptop Categories**: Workload category selector (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`) paired with brand, max-price, and sort filters over the shared dataset.
3. **`details.html` — Individual Laptop Details**: Breadcrumb navigation, product media preview, price and key hardware highlights, 10-row complete specification table, and Similar Laptops with one-click comparison links.
4. **`compare.html` — Two-Laptop Comparison**: Dual Slot A / Slot B selector cards with Swap and Reset controls, validation banners, dynamic comparable-spec tally bar, `Show Differences Only` toggle, and horizontally scrollable comparison table with sticky specification labels on mobile.

---

## How to Run Locally & Offline Compatibility (`file://`)

1. Open the project folder (`lapcompare/`).
2. Double-click `index.html` (or open `file:///.../lapcompare/index.html` directly in Chrome, Edge, or Firefox).
3. All four pages, self-hosted `.woff2` fonts, local images, SVGs, filters, URL query routing (`?id=`, `?category=`, `?a=&b=`), and side-by-side comparisons run completely offline over `file://` without a local server or network connection.
   - *Note on `file://` history updates:* When browsers restrict `history.replaceState` on `file://` origins, `updateQueryParamsSafely()` catches the exception gracefully so dropdown changes, category toggles, Swap, and Reset continue functioning normally without console errors.

---

## Architecture & File Structure

Classic `<script defer>` loading order preserved across all four HTML pages (`js/data.js → js/compare.js → js/render.js → js/app.js`):

```text
lapcompare/
├── index.html                   # Page 1: Home + Explore
├── categories.html              # Page 2: Six Laptop Categories & Filtered Listings
├── details.html                 # Page 3: Laptop Details, Full Specs & Similar Laptops
├── compare.html                 # Page 4: Two-Laptop Selection & Dynamic DOM Comparison Table
├── DESIGN.md                    # Design, spatial background, cursor-reactive & motion specification
├── README.md                    # Project overview, offline guide & attribution ledger
├── css/
│   └── styles.css               # Design tokens, blueprint grid, responsive grids, cursor & reduced-motion CSS
├── js/
│   ├── data.js                  # Shared LAPTOPS (11), CATEGORIES (6), SPEC_CONFIG (10), POPULAR_COMPARISONS (4)
│   ├── compare.js               # Pure filtering, sorting, and conditional comparison engine
│   ├── render.js                # Safe DOM rendering (DocumentFragment, textContent, inline Lucide SVGs)
│   └── app.js                   # Page controllers, URL query routing, mobile drawer, cursor-reactive rAF system
└── assets/
    ├── fonts/                   # Self-hosted Space Grotesk, Inter, JetBrains Mono (.woff2)
    ├── icons/                   # favicon.svg
    └── images/
        ├── hero/                # hero-workspace.jpg
        ├── laptops/             # 5 verified exact-model laptop photographs
        ├── categories/          # 6 editorial category photographs + 6 SVG fallbacks
        └── laptop-placeholder.svg
```

---

## Visual System & Cursor-Reactive Behaviour

- **Background & Surface Hierarchy**: `#E8EEF2` main canvas overlaid with a CSS-only `32px × 32px` hairline blueprint grid (`body::before`), alternating with `#D5E2E8` subtle bands, `#FFFFFF` elevated cards, and selective `#174A52` deep-teal bands/headers.
- **Media Framing**: Product containers (`.product-card`, `.details-hero`, `.preview-box`) use `#FFFFFF` backgrounds and `object-fit: contain` inside `16:10` frames so hardware photos (including portrait shots) are never cropped. Category cards use `object-fit: cover` for editorial photography (`object-fit: contain` for `.is-svg` fallbacks).
- **Cursor-Reactive System**: On fine-pointer desktop devices (`(hover: hover) and (pointer: fine)`), `js/app.js` updates CSS custom properties (`--pointer-x/y`, `--grid-shift-x/y`, `--btn-pull-x/y`, `--card-img-x/y`, `--hero-shift-x/y`) with an idle-stopping `requestAnimationFrame` LERP loop (`< 0.35px` threshold) for a restrained ambient spotlight, subtle blueprint-grid shift (`±5px`), card lift, inner image micro-parallax, and primary-button magnetic lean + mechanical press squash.
- **Accessibility & Guards**: Suppressed automatically on touch-first devices (`@media (hover: none), (pointer: coarse)` + `pointerType !== "touch"`) and under `@media (prefers-reduced-motion: reduce)`; `:focus-visible` uses `#2563EB` (`5.17:1`) on white surfaces and overrides to `#F5C842` (`6.19:1`) inside `#174A52` teal regions.

---

## Comparison Rules Implemented

- **Eligible Hardware Specs**: `RAM` (higher), `Storage` (higher), `Battery` (higher *only when units match*, e.g., `Wh` vs `Wh`), `Weight` (lower).
- **Price Rule**: Lower price is labeled **`Cost Advantage`** separately from hardware specification leads.
- **Informational Specs**: `Processor`, `GPU Model`, `GPU Memory` (VRAM capacity alone never determines GPU superiority), `Display Size`, and `Display Resolution` display side-by-side without winner badges.
- **No Weighted Overall Score**: Displays a dynamic tally of comparable spec leads, `Cost Advantage`, and `Ties` rather than a synthetic overall winner score.
- **Missing / Non-Comparable Data**: Displayed cleanly (`N/A` or unit mismatch note such as `Not directly comparable (Wh vs hrs)`) with no winner awarded and excluded from dynamic comparable counts.

---

## Component, Font & Image Attribution Ledger

### UI Patterns, Icons & Fonts

- **Uiverse.io CSS Snippets (MIT License)**:
  - Button press mechanics adapted from `0xnihilism/fast-cat-82` (`https://uiverse.io/0xnihilism/fast-cat-82`)
  - Window card frame adapted from `vaibhavchandranv/swift-ladybug-51` (`https://uiverse.io/vaibhavchandranv/swift-ladybug-51`)
  - Input label/shadow styling adapted from `0xnihilism/calm-baboon-55` (`https://uiverse.io/0xnihilism/calm-baboon-55`)
  - Toggle switch adapted from `andrew-demchenk0/empty-penguin-100` (`https://uiverse.io/andrew-demchenk0/empty-penguin-100`)
- **NeoBrutalismCSS (MIT License)**: Table, navigation, and alert structural references (`https://github.com/matifandy8/NeoBrutalismCSS`).
- **Lucide Icons (ISC / MIT License)**: Inline SVG path icons (`https://lucide.dev/`).
- **Typography (SIL Open Font License 1.1)**: Self-hosted `.woff2` files (`Space Grotesk`, `Inter`, `JetBrains Mono`).

### Local Image Attribution Ledger

| Filename | Used For | Source URL | Creator | Licence | Attribution Requirements | Modifications Made |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `assets/images/hero/hero-workspace.jpg` | Editorial Hero | `https://commons.wikimedia.org/wiki/File:Laptop_and_small_plant_on_a_desk_in_a_modern_workspace_during_daylight_hours.jpg` | `Shixart1985` | **CC BY 2.0** | Credit creator (`Shixart1985`), source URL, and CC BY 2.0 (`https://creativecommons.org/licenses/by/2.0/`) | Downloaded 1280px Commons thumbnail (`1280×854`) |
| `assets/images/laptops/macbook-pro-16-m4pro.jpg` | Apple MacBook Pro 16" (M4 Pro) | `https://commons.wikimedia.org/wiki/File:MacBook_Pro_(16-inch,_M4_Pro,_Silver).jpg` | `AzureSaturn` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×720`) |
| `assets/images/laptops/asus-tuf-gaming.jpg` | ASUS TUF Gaming Pro (RTX 4060) | `https://commons.wikimedia.org/wiki/File:ASUS_TUF_Gaming_5_Pro_Laptop.jpg` | `HuangWending18072009` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×1280`) |
| `assets/images/laptops/thinkpad-t14.jpg` | Lenovo ThinkPad T14 | `https://commons.wikimedia.org/wiki/File:ThinkPad_T14.jpg` | `Edvard10` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×720`) |
| `assets/images/laptops/dell-xps-13-2018.jpg` | Dell XPS 13 (9370) | `https://commons.wikimedia.org/wiki/File:Dell_XPS_13_(2018)_(41250716281).jpg` | `Tinh tế Photo` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×640`) |
| `assets/images/laptops/acer-aspire-vero.jpg` | Acer Aspire Vero (AV14-51) | `https://commons.wikimedia.org/wiki/File:Acer_Aspire_Vero_(05-01-2023).jpg` | `PaulGorduiz106` | **CC BY-SA 4.0** | Credit creator (`PaulGorduiz106`), source URL, and CC BY-SA 4.0 (`https://creativecommons.org/licenses/by-sa/4.0/`); share adaptations under ShareAlike | Downloaded 960px Commons thumbnail (`960×731`) |
| `assets/images/categories/cat-gaming.jpg` | Gaming Category Card | `https://commons.wikimedia.org/wiki/File:Asus_ROG_Laptop_Keyboard.jpg` | `Aditya Oberai` | **CC BY-SA 4.0** | Credit creator (`Aditya Oberai`), source URL, and CC BY-SA 4.0 (`https://creativecommons.org/licenses/by-sa/4.0/`); share adaptations under ShareAlike | Downloaded 960px Commons thumbnail (`960×720`) |
| `assets/images/categories/cat-ultrabooks.jpg` | Ultrabooks Category Card | `https://commons.wikimedia.org/wiki/File:MacBook_from_the_side_(Unsplash).jpg` | `Thomas Wong (ragart)` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×640`) |
| `assets/images/categories/cat-creator.jpg` | Creator & Workstation Category Card | `https://commons.wikimedia.org/wiki/File:Apple-desk-laptop-macbook-pro_(23699397893).jpg` | `www.Pixel.la Free Stock Photos` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×592`) |
| `assets/images/categories/cat-business.jpg` | Business Category Card | `https://commons.wikimedia.org/wiki/File:Laptop_on_a_neat_desk_(Unsplash).jpg` | `Norbert Levajsics (levajsics)` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×640`) |
| `assets/images/categories/cat-everyday.jpg` | Everyday Category Card | `https://commons.wikimedia.org/wiki/File:White_cup_and_MacBook_(Unsplash).jpg` | `Alex Knight (agkdesign)` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×598`) |
| `assets/images/categories/cat-student.jpg` | Student Category Card | `https://commons.wikimedia.org/wiki/File:Laptop_on_desk_book_stacks_(Unsplash).jpg` | `freddie marriage (fredmarriage)` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail (`960×640`) |
| `assets/images/laptop-placeholder.svg` | Placeholder for 6 unphotographed laptop models | Project-authored | LapCompare Team | **Project** | None | Palette-aligned Neo-Brutalist SVG (`800×500`) |
| `assets/images/categories/cat-*.svg` | Offline fallback illustrations for all 6 category cards | Project-authored | LapCompare Team | **Project** | None | Palette-aligned Neo-Brutalist SVGs (`800×500`) |
| `assets/icons/favicon.svg` | Site icon | Project-authored | LapCompare Team | **Project** | None | Palette-aligned Neo-Brutalist SVG (`32×32`) |

### Laptop Models Retaining SVG Placeholder (`laptop-placeholder.svg`)

Per the exact-model photography and licensing policy, official manufacturer sources (Lenovo StoryHub / `lenovo.com`, ASUS Pressroom / `asus.com`, `msi.com`, and HP Press Center / `hp.com`) as well as Wikimedia Commons, Openverse, Flickr Creative Commons, and Wikipedia were audited for all six remaining models:

- **Manufacturer Terms Restriction**: Lenovo, ASUS, MSI, and HP websites and newsrooms restrict press/marketing photography to newsroom editorial reporting or personal on-site viewing and prohibit copying, republishing, or redistributing product images on third-party web applications without explicit written consent.
- **Open-Repository Visual Audit**: Wikimedia Commons and Openverse hold only brand wordmarks, non-matching generations/form factors (such as `HP EliteBook 840 G8` with PointStick, `HP Pavilion 15 cs3095nr` Intel 10th-Gen, `ASUS ZenBook` UM425 AMD / `Zenbook S 14`, `MSI Prestige P100` desktop tower, and 10th-Gen non-Slim `IdeaPad 3`), or `.webm` teardown videos of different SKUs (`LOQ 15IPH11`, `IdeaPad Slim 3 16" Gen 9`).

Because no photograph could be obtained for these exact configurations under acceptable redistribution terms without misrepresenting a model or licence, all six intentionally retain `assets/images/laptop-placeholder.svg`:

- **Lenovo LOQ 15 (RTX 4050)** (`lenovo-loq-15-rtx4050`)
- **ASUS Zenbook 14 OLED (UX3405)** (`asus-zenbook-14-oled`)
- **MSI Prestige 16 AI Studio** (`msi-prestige-16-studio`)
- **HP EliteBook 840 G10** (`hp-elitebook-840-g10`)
- **HP Pavilion 15 (Ryzen 5)** (`hp-pavilion-15-everyday`)
- **Lenovo IdeaPad Slim 3 (Core i3)** (`lenovo-ideapad-slim-3-student`)

---

## Known Limitations

- **Catalogue Scope**: Specifications are static client-side entries in `js/data.js` (`11` representative laptop models across `6` categories) rather than a live retail feed.
- **Partial Exact-Model Photography**: `5` of `11` laptop models carry verified exact-model CC0/CC-BY-SA photographs; the remaining `6` models display `laptop-placeholder.svg` with an explicit schematic notice on `details.html` rather than substituting lookalike models.
- **One Image per Product**: Each photographed laptop model includes a single verified angle (`images.length <= 1`), so the multi-angle thumbnail strip on `details.html` remains hidden unless additional verified photos are added to `js/data.js`.
- **Standalone Offline `file://` URL Persistence**: Query parameter reading (`?id=`, `?category=`, `?a=&b=`) works uniformly across all browsers on `file://`, while live URL updates on interactive filter/dropdown changes via `history.replaceState` depend on browser `file://` security rules.
