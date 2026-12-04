# LapCompare — Design & Implementation Reference (`DESIGN.md`)

> **Instruction for Agents & Developers:** Read this `DESIGN.md` before writing or modifying any HTML, CSS, or UI-rendering JavaScript. Follow these exact tokens, rules, four-page boundaries, and component specifications so every screen stays consistent, offline-capable (`file://`), and aligned with the GSD Ultra Plan (`data.js → compare.js → render.js → app.js`).

---

## 1. Design Philosophy

**Direction:** Professional Neo-Brutalism — a structured, high-contrast hardware comparison tool built for clarity and scannability rather than decorative flash.

### Core Principles
- **Clarity Over Decoration:** Every border, shadow, and color block separates functional zones (selection vs. controls vs. comparison table).
- **Honest Comparisons:** Never fabricate ratings, weighted overall scores, or misleading hardware claims (such as declaring GPU superiority by VRAM capacity alone).
- **Zero Framework Overhead:** Pure HTML5, CSS3, and Vanilla JavaScript operating completely offline over `file://`.
- **First-Year Understandability:** Keep CSS rules and DOM class hooks readable, modular, and easy to demonstrate.

### Patterns to Avoid (Strict)
- No excessive neon palettes or rainbow color mixes.
- No random gradients, blur-heavy glassmorphism, or soft diffused drop shadows.
- No excessively rounded pill cards (`border-radius > 4px` on containers).
- No decorative floating badges, emoji icons, or gratuitous motion.
- No generic AI dashboard layouts, fake star ratings, or fabricated review quotes.
- No React, Tailwind CSS, Radix UI, Web Components (`<script type="module">` CORS risk on `file://`), backend APIs, or build steps.

---

## 2. Colour Palette

All colors are defined once in `:root` inside `css/styles.css`. Do not invent ad-hoc hex values per page.

| Role | CSS Token | HEX | Intended Usage |
| :--- | :--- | :--- | :--- |
| **Page Canvas** | `--bg-canvas` | `#E8EEF2` | Cool pale blue-grey page ground behind the `32px` blueprint grid |
| **Primary Surface** | `--bg-surface` | `#FFFFFF` | Cards, navbar, footer, dropdowns, product media frames, table cells |
| **Subtle Surface** | `--bg-subtle` | `#D5E2E8` | Selected section bands (`.band-subtle`), card header bars, table `<thead>`, sticky spec column |
| **Deep Teal Accent** | `--accent-teal` | `#174A52` | Hero kicker, `.band-teal`, `.section-band-head`, `.window-head`, `.compare-table caption`, section left rules |
| **Primary Ink / Border / Shadow** | `--ink` | `#171A20` | Cool-slate charcoal text (`14.87:1` on `#E8EEF2`, `17.43:1` on `#FFFFFF`), `3px`/`2px` borders, hard `0px`-blur shadows |
| **Muted Ink** | `--ink-muted` | `#43505C` | Cool-harmonized slate for units, captions, labels, secondary hints (`6.25:1` on `#D5E2E8`, `7.09:1` on `#E8EEF2`, `8.27:1` on `#FFFFFF`) |
| **Primary Accent** | `--accent-primary` | `#F5C842` | Primary CTAs, active nav highlight, central `VS` badge, populated slot badge, `:focus-visible` inside `#174A52` bands |
| **Primary Accent Hover** | `--accent-primary-hover` | `#E8B828` | Hover fill for `.btn-primary` |
| **Secondary Accent** | `--accent-secondary` | `#2563EB` | Keyboard `:focus-visible` outlines on light surfaces (`5.17:1` on `#FFFFFF`), active filter/toggle highlight |
| **Spec Advantage Fill** | `--winner-bg` | `#D1FAE5` | Winning hardware spec cell background & `WIN` badge fill |
| **Spec Advantage Ink** | `--winner-ink` | `#065F46` | Winning spec text & `WIN` badge text/border accent (`>7:1` on `#D1FAE5`) |
| **Cost Advantage Fill** | `--cost-bg` | `#FEF3C7` | Lower-price `Cost Advantage` cell/badge fill (visually distinct from hardware wins) |
| **Cost Advantage Ink** | `--cost-ink` | `#92400E` | Lower-price `Cost Advantage` text/icon ink (`>7:1` on `#FEF3C7`) |
| **Tie Surface** | `--tie-bg` | `#E5E7EB` | Neutral slate fill for equal comparable values (`TIE` badge) |
| **Alert / Validation Fill** | `--alert-bg` | `#FEE2E2` | Identical-selection, invalid-ID, or empty-state warning banner |
| **Alert / Validation Ink** | `--alert-ink` | `#991B1B` | Validation banner text & icon ink (`>7:1` on `#FEE2E2`) |

### 2.1 Colour Theory Rationale & Contrast Rules
- **Split-Complementary Harmony**: Deep petrol-teal (`#174A52`) and cobalt (`#2563EB`) anchor cool technical authority while amber-gold (`#F5C842`) supplies high-visibility warm focal contrast for primary actions and state emphasis without introducing competing saturated hues.
- **Cool-Harmonized Ground & Ink**: `#E8EEF2` canvas, `#D5E2E8` subtle surface, `#171A20` primary ink, and `#43505C` muted ink eliminate warm-beige/cool-blue clash and keep every light surface above WCAG 2.1 AA (`>= 4.5:1`).
- **Strict Teal Contrast Rule**: Never place `#171A20` text (`1.77:1`) or `#2563EB` outlines (`1.90:1`) directly on `#174A52`. Inside `.band-teal`, `.section-band-head`, and `.window-head`, use `#FFFFFF` (`9.82:1`), `#D5E2E8` (`7.42:1`), or `#F5C842` (`6.19:1`), and restore `#171A20` ink and `#2563EB` `:focus-visible` outlines inside nested white cards (`.pair-card`, `.product-card`, `.category-card`).

---

## 3. Typography

Self-host `.woff2` files locally under `assets/fonts/` (`SIL Open Font License 1.1`) so typography works identically offline without Google Fonts CDN requests.

| Role | Font Family Stack | Weights | Size / Line-Height | Usage |
| :--- | :--- | :--- | :--- | :--- |
| **Display / Hero H1** | `'Space Grotesk', system-ui, sans-serif` | `700` | `2.25rem` (`36px`) desktop / `1.75rem` (`28px`) mobile; `lh 1.1` | Page hero headline, `VS` badge |
| **Section Heading (H2)** | `'Space Grotesk', system-ui, sans-serif` | `700` | `1.5rem` (`24px`); `lh 1.2` | Section titles, Laptop Details model heading |
| **Card Title (H3)** | `'Space Grotesk', system-ui, sans-serif` | `600`, `700` | `1.125rem` (`18px`); `lh 1.3` | Laptop card titles, category card titles |
| **Body Copy** | `'Inter', system-ui, sans-serif` | `400`, `500` | `1rem` (`16px`); `lh 1.5` | Descriptions, table prose values, navigation links |
| **UI Labels / Buttons** | `'Inter', system-ui, sans-serif` | `600` | `0.875rem` (`14px`); `lh 1.2` | Form labels, button text, uppercase tags (`letter-spacing: 0.03em`) |
| **Specs, Prices & Numbers** | `'JetBrains Mono', ui-monospace, monospace` | `500`, `700` | `0.9375rem` (`15px`); `lh 1.4` | Prices, RAM, storage, battery, weight (`font-variant-numeric: tabular-nums`) |
| **Small / Badge / Caption** | `'Inter', system-ui, sans-serif` | `600` | `0.75rem` (`12px`); `lh 1.2` | `WIN`, `Cost Advantage`, `TIE`, `INFO` tags, image credits |

---

## 4. Layout System

| Property | Specification |
| :--- | :--- |
| **Max Container Width** | `1200px` centered (`margin-inline: auto`) |
| **Horizontal Page Gutter** | `16px` (`< 768px`) · `24px` (`>= 768px`) |
| **Spacing Scale (`4px` base)** | `4px`, `8px`, `12px`, `16px`, `24px`, `32px`, `48px` |
| **Outer Border Width** | `3px solid var(--ink)` (cards, buttons, selects, navbar bottom, table outer box) |
| **Inner Border Width** | `2px solid var(--ink)` (table cells, image frames, badges, card title dividers) |
| **Hard Shadows (Zero Blur)** | `--shadow-lg: 6px 6px 0 var(--ink)` (cards, hero media) · `--shadow-md: 4px 4px 0 var(--ink)` (buttons, selects, search) · `--shadow-sm: 2px 2px 0 var(--ink)` (badges, pressed buttons) |
| **Corner Radii** | `0px` default rectangular geometry; `4px` max only on micro-tags and toggle track |
| **Product Media Frames** | `16:10` container on `#FFFFFF` (`var(--bg-surface)`) with `object-fit: contain` (`padding: 6px` on photos, `0` on `.is-svg`) so hardware is never cropped |
| **Category Media Frames** | `16:10` container with `object-fit: cover` for editorial category photography (`object-fit: contain` retained when `.is-svg`) |
| **Responsive Breakpoints** | Mobile: `< 768px` (verified at `390px`) · Tablet: `768px–1023px` · Desktop: `>= 1024px` (verified at `1440px`) |

### 4.1 Spatial Background & Section Alternation System (R2)
- **Blueprint Grid & Stacking Context**: `body` establishes `position: relative; isolation: isolate;` on `#E8EEF2`. A fixed `body::before` layer (`inset: -16px; z-index: 0; pointer-events: none;`) renders the CSS-only `32px × 32px` hairline blueprint grid (`--grid-line-color: rgba(23, 74, 82, 0.055)`), and `body::after` renders the ambient cursor spotlight (`z-index: 0`), while `main` and `.site-footer` sit above them at `position: relative; z-index: 1;` (`.site-header` at `z-index: 100`).
- **Home Section Rhythm**: White `.site-header` (`#FFFFFF`) → Hero `.hero-section.band-subtle` (`#D5E2E8`, `border-top: 0`, `border-bottom: 3px`, `#174A52` kicker) → Laptop Discovery `#discovery` (`#E8EEF2` open blueprint grid + `.section-accent`) → Featured Laptops `.band-subtle` (`#D5E2E8` + `.section-band-head`) → Explore Categories (`#E8EEF2` open blueprint grid + `.section-accent`) → Popular Comparisons `.band-teal` (`#174A52` + white `.pair-card`s) → `.site-footer` (`#FFFFFF`, `margin-top: 0`).
- **Secondary Page Rhythm**: `categories.html` alternates open `#E8EEF2` category selector (`section-accent`) with a `.band-subtle` filtered catalogue (`section-band-head`); `details.html` and `compare.html` sit on the open `#E8EEF2` blueprint grid using `#174A52` left accent bars, `.window-head` / `.compare-table caption` strips, and crisp white elevated cards without card-in-card wrapping.

### Grid Patterns
- **Product Catalogue Grid**: `1 column` (`< 768px`) → `2 columns` (`768px–1023px`) → `3 columns` (`>= 1024px`), `gap: 20px–24px`.
- **6-Category Grid**: `1 column` (`< 480px`) → `2 columns` (`480px–899px`) → `3 columns` (`>= 900px`), `gap: 16px–20px`.
- **Hero Split**: Stacked `1 column` (`< 1024px`) → `1.15fr 0.85fr` (`>= 1024px`), `gap: 24px–32px`.
- **Compare Selection Panel**: Stacked `1 column` (`< 1024px`, with horizontal `260px 1fr` `.preview-box` layout at `640px–1023px`) → `1fr auto 1fr` (`>= 1024px`), `gap: 18px`.

---

## 5. Navigation & Footer

### Shared Navigation (`<header>` + `<nav>`)
- **Structure**: Sticky or static top bar (`background: var(--bg-surface)`, `border-bottom: 3px solid var(--ink)`).
- **Items (Exact)**:
  - Brand Link: **LapCompare** (wordmark + crisp geometric laptop SVG mark) → `index.html`.
  - Primary Links: `Home` (`index.html`), `Categories` (`categories.html`), `Compare` (`compare.html`).
- **Active State**: Current page link has `background: var(--accent-primary)`, `border: 2px solid var(--ink)`, `box-shadow: var(--shadow-sm)`, and `aria-current="page"`.
- **Mobile Menu (`< 768px`)**: Hamburger/Menu button (`min-width: 44px; min-height: 44px`, `border: 2px solid var(--ink)`, `aria-expanded="false"`, `aria-controls="mobile-nav"`) toggles a vertical bordered link stack below the header.

### Shared Footer (`<footer>`)
- Replaces any separate About page. Top border `3px solid var(--ink)`, `background: var(--bg-surface)`, 3 columns desktop / 1 column mobile:
  1. **Pages**: `Home + Explore` (`index.html`), `Categories` (`categories.html`), `Compare` (`compare.html`).
  2. **Project Info**: *LapCompare — ShadowCode 2026 Web Application Design Contest, Sri Eshwar College of Engineering. Offline HTML5/CSS3/Vanilla JS build.*
  3. **Credits & Licenses**: Concise notice referencing MIT/ISC/SIL OFL/CC0/CC BY/CC BY-SA Wikimedia Commons attributions documented in `README.md`.

---

## 6. Page Designs (Exactly Four Pages)

> **Boundary Rule:** Do not create a separate Explore page, an About page, or any page beyond these four.

### Page 1: Home + Explore (`index.html`)
1. **Navigation**: Shared header with `Home` active.
2. **Editorial Hero**: Compact split banner (max ~380px desktop height so discovery remains visible near the fold). Headline, 2-sentence intro, Primary CTA (`Start Comparing` → `compare.html`), Secondary CTA (`Browse Laptops` → `#discovery`), and framed local editorial workspace photograph.
3. **Laptop Discovery (`#discovery`)**:
   - Search input (`Search model, CPU, or GPU...`), Brand `<select>`, Price Tier `<select>`, Spec filter `<select>` (e.g., RAM >= 16 GB, Dedicated GPU), Sort `<select>`, and `Clear Filters` button.
   - Live result count (`aria-live="polite"`): e.g., `"Showing 11 of 11 laptops"`.
   - Responsive product card grid rendered dynamically from `LAPTOPS`.
4. **Featured / Popular Laptops**: 3 curated cards reusing the exact product card component (derived from `LAPTOPS` flags, zero fake ratings).
5. **Explore Categories**: 6 category cards (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`) linking to `categories.html?category=<slug>`.
6. **Popular Comparisons**: 3–4 curated comparison pairing cards (`Laptop X vs Laptop Y`) linking directly to `compare.html?a=<id1>&b=<id2>`.
7. **Footer**: Shared global footer.

### Page 2: Categories (`categories.html`)
1. **Navigation**: Shared header with `Categories` active.
2. **6-Category Selector Grid**: Displays all 6 categories (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`) + `"Show All Categories"` button (`#show-all-categories-btn`). Each card shows its `16:10` category image, title, 1-sentence description, and live model count from `LAPTOPS`. Clicking a card updates `?category=<slug>` / filters in place.
3. **Category Filter & Sort Toolbar**: Brand filter, max-price filter, and sort selector applied on top of the active category.
4. **Filtered Laptop Grid**: Renders matching cards from the **single shared `LAPTOPS` array** (no duplicated data). Empty filter combinations display an alert card with a `Reset Filters` button.
5. **Footer**: Shared global footer.

### Page 3: Laptop Details (`details.html`)
1. **Navigation**: Shared header + Breadcrumb (`Home / <Category> / <Model Name>`).
2. **Product Overview Hero**:
   - Left: Main `16:10` image frame (verified model photo or local `laptop-placeholder.svg` — never a wrong-model photo). Render thumbnail gallery strip **only if `images.length > 1`** in `data.js`.
   - Right: Category tag, Brand label, Full Model Name, formatted Price (or `"Price unavailable"`), factual 4-spec quick summary, **Add to Compare** primary button (`compare.html?a=<id>` or pairs with active comparison slot), and **Back to Catalogue** link (`index.html#discovery`).
3. **Key Hardware Features**: 3–4 factual bullet points generated from actual dataset attributes (no fabricated claims or reviews).
4. **Complete Specifications Table**: Full 2-column table displaying Processor, GPU Model, GPU Memory, RAM, Storage, Display Size, Display Resolution, Battery, Weight, and Price (plus `"N/A"` for any missing field).
5. **Similar / Related Laptops**: 2–3 cards from the same category or closest price range in `LAPTOPS`, each with `View Details` (`details.html?id=...`) and `Compare Pair` (`compare.html?a=<current>&b=<related>`).
6. **Invalid ID Fallback**: If `?id=` is missing or unmatched, render a bordered alert banner with a button back to `index.html#discovery`.
7. **Footer**: Shared global footer.

### Page 4: Compare (`compare.html`)
1. **Navigation**: Shared header with `Compare` active.
2. **Dual Selection Panel**:
   - **Laptop A Window Card**: Header strip (`LAPTOP A`), `<label>` + `<select id="laptop-a">`, `16:10` preview image, brand & price readout, `View Details` link.
   - **Center VS Controls**: Bold `VS` badge (`--accent-primary`), **Swap** button (`A ↔ B`), **Reset** button.
   - **Laptop B Window Card**: Header strip (`LAPTOP B`), `<label>` + `<select id="laptop-b">`, `16:10` preview image, brand & price readout, `View Details` link.
3. **Validation Banner (`aria-live="polite"`)**:
   - Unselected state: Neutral guidance prompt (*"Select two laptops above to generate a specification comparison."*).
   - Identical selection (`idA === idB`): Alert banner (*"Please select two different laptop models to compare."*); clears table output.
4. **Summary & Controls Bar** *(visible only when two different valid laptops are selected)*:
   - **Transparent Dynamic Summary**: Dynamically tallies eligible comparable specs (never hardcoded!). Separates hardware/spec leads from `Cost Advantage` and counts ties separately.
   - **Show Differences Only Toggle**: Hides rows where comparable specs tie or informational specs have identical text.
5. **Dynamic Side-by-Side Comparison Table**:
   - Built entirely via DOM manipulation (`document.createElement` + `DocumentFragment`), wrapped in a horizontally scrollable region with sticky left spec column on mobile.
6. **Footer**: Shared global footer.

---

## 7. Component Library

| Component | Visual Recipe & States | Reference / Origin |
| :--- | :--- | :--- |
| **Primary / Secondary / Action Buttons** | `min-height: 44px`, `padding: 10px 20px`, `border: 3px solid #171A20`, `box-shadow: 4px 4px 0 #171A20`. Primary fill `#F5C842` (hover `#E8B828`); Secondary fill `#FFFFFF`; Destructive/Reset `#FEE2E2`. Hover lifts `-1px, -1px` (plus subtle magnetic pull on `.btn-primary`); `:active` compresses `(2px, 2px) scale(0.985, 0.965)` (`2px 2px 0`); `:disabled` uses `#E5E7EB` + `opacity: 0.75`. | Adapted from **Uiverse Fast Cat** (`uiverse.io/0xnihilism/fast-cat-82`, MIT) — Microsoft logo/text stripped |
| **Laptop Selection Cards (Slot A / B)** | `.window-head` bar (`#174A52` deep teal, `#FFFFFF` text, `border-bottom: 3px solid #171A20`, subtle `#D5E2E8` slot pill that activates to `#F5C842` with `#171A20` text when `.is-populated`), `#FFFFFF` body, `3px solid #171A20` outer border, `6px 6px 0 #171A20` shadow (`#174A52` shadow when populated/focused). | Adapted from **Uiverse Window Card** (`uiverse.io/vaibhavchandranv/swift-ladybug-51`, MIT) |
| **Product Discovery Cards** | `#FFFFFF` surface, `3px solid #171A20`, `6px 6px 0 #171A20`, `16:10` `#FFFFFF` `object-fit: contain` image box, category tag, model `H3`, Mono price, 4-line key spec list, 2-button footer (`Details` + `Compare`). | Built from scratch using Window Card border/shadow tokens |
| **Category Cards** | `16:10` category frame (`object-fit: cover` for editorial photos, `contain` when `.is-svg`), `3px solid #171A20`, `4px 4px 0 #171A20`, `#D5E2E8` header with `#174A52` hover inset bar, title + 1-line description + count pill; active category receives `#F5C842` header highlight. | Built from scratch |
| **Search & Text Inputs** | `min-height: 44px`, `border: 3px solid #171A20`, `box-shadow: 4px 4px 0 #171A20` (layered `#171A20` + `#2563EB` accent shadow on focus), `#FFFFFF` fill, bold `#171A20` label tag. | Adapted from **Uiverse Smooth Brutalist Input** (`uiverse.io/0xnihilism/calm-baboon-55`, MIT) |
| **Dropdown Selectors (`<select>`)** | Native `<select>` inside `.select-wrapper` (`border: 3px solid #171A20`, `box-shadow: 4px 4px 0 #171A20`, `min-height: 44px`, `appearance: none`, right-aligned Lucide `chevron-down` SVG). | Built from scratch (native `<select>` + Neo-Brutalist CSS) |
| **Show Differences Only Toggle** | `<label>` wrapping `<input type="checkbox">` + `<span class="slider">`: `border: 2px solid #171A20`, `box-shadow: 3px 3px 0 #171A20`, `border-radius: 4px`, checked `#2563EB`, unchecked `#E5E7EB`, square sliding knob. | Adapted from **Uiverse Empty Penguin Toggle** (`uiverse.io/andrew-demchenk0/empty-penguin-100`, MIT) |
| **Comparison Table** | `border: 3px solid #171A20` frame, `2px solid #171A20` cell borders, `#174A52` caption strip, `#D5E2E8` header row, `JetBrains Mono` data cells, hover row tint `#F2F6F8`. | Built from scratch referencing **NeoBrutalismCSS** (`github.com/matifandy8/NeoBrutalismCSS`, MIT) & **Versus** column alignment |
| **Badges (`WIN`, `Cost Advantage`, `TIE`, `INFO`)** | Rectangular `2px solid #171A20`, `2px 2px 0 #171A20`, `12px` bold uppercase + Lucide SVG (`check` for `WIN`, `tag`/`check` for `Cost Advantage`, `minus` for `TIE`). | Built from scratch |
| **Validation / Alert Banners** | `border: 3px solid #171A20`, `box-shadow: 4px 4px 0 #171A20`, `#FEE2E2` (error/identical) or `#FFFFFF` (empty/prompt) with Lucide `alert-triangle` / `info` SVG. | Adapted from **NeoBrutalismCSS** alert pattern |

---

## 8. Comparison Design Rules (Strict Specification)

Implement these exact rules inside `js/compare.js` and `js/render.js`:

1. **Eligible Comparable Specifications**:
   - **RAM** (`ramGB`): Higher numerical value wins (`WIN`).
   - **Storage** (`storageGB`): Higher numerical value wins (`WIN`).
   - **Battery** (`batteryComparableValue` + `batteryUnit`): Higher value wins (`WIN`) **only when both laptops share a directly comparable measurement unit** (e.g., both measured in `Wh`, or both standardized test hours). If units differ (e.g., `Wh` vs. `hrs`) or either is missing, mark as **non-comparable** and award **no winner**.
   - **Weight** (`weightKg`): Lower numerical value wins (`WIN`).
   - **Price** (`price`): Lower numerical value wins, labeled **`Cost Advantage`** (using `--cost-bg` / `--cost-ink`), kept **separate** from hardware/specification advantages.
2. **Informational-Only Specifications (Never Scored)**:
   - `Processor`, `GPU Model`, `GPU Memory`, `Display Size`, and `Display Resolution` remain **`info`** by default.
   - **GPU Rule**: Never determine GPU superiority from VRAM capacity (`gpuMemoryGB`) alone. Both `GPU Model` and `GPU Memory` render side-by-side without winner badges.
3. **No Overall Score or Automatic Overall Winner**:
   - Never compute a weighted `/100` score or proclaim one laptop the "Overall Winner."
4. **Dynamic Count Calculation (Never Hardcode)**:
   - Compute `comparableCount`, `hardwareWinsA`, `hardwareWinsB`, `ties`, `costAdvantage` (`"A" | "B" | "tie" | null`), and `nonComparableCount` dynamically at runtime by iterating over the evaluated comparison rows (since battery or missing specs may change the eligible count per pair).
5. **Ties & Missing Data**:
   - Equal eligible values count separately as **Ties** (`TIE`).
   - Missing (`null` / `undefined`) or non-comparable values display `"N/A"` (or `"Not directly comparable"`) and receive **no winner** and are excluded from win/tie tallies.

---

## 9. Photography and Assets

- **Exact-Model Accuracy**: Never display a photograph of another laptop model as a substitute. If a verified photo for the exact model is unavailable, render `assets/images/laptop-placeholder.svg` (a clean Neo-Brutalist line-art laptop vector displaying the model's category).
- **Preferred Sources**:
  1. **Wikimedia Commons** (per-file verified `CC0`, `CC BY 4.0`, or `CC BY-SA 4.0` for specific hardware models).
  2. **Unsplash** (editorial hero & category workspace photography).
  3. **Pexels** (category/lifestyle workspace photography).
  4. **Original Team Photographs** (own hardware photos).
  - *Never* assume manufacturer product/press images can be redistributed simply with attribution.
- **Dimensions & Paths**: Store all assets locally using relative paths (`assets/images/laptops/`, `assets/images/categories/`, `assets/images/hero/`, `assets/images/laptop-placeholder.svg`). Local Wikimedia Commons thumbnails are stored at `960px` width for product/category photography (`1280px` for `hero-workspace.jpg`) with `.svg` fallbacks.
- **Attribution Ledger Requirement**: Every downloaded image must be logged in `README.md` with: `Filename`, `Source URL`, `Creator`, `Licence`, `Attribution Requirements`, and `Modifications Made`.

---

## 10. Category Image Inventory (All Six Categories)

| Category | Implemented Local Filename | Image Subject | Verified Source | Fallback File |
| :--- | :--- | :--- | :--- | :--- |
| **Gaming** | `assets/images/categories/cat-gaming.jpg` | Dark ASUS ROG laptop keyboard with cyan backlit keys and cooling vents (`960×720`) | Wikimedia Commons (`CC BY-SA 4.0`) | `assets/images/categories/cat-gaming.svg` |
| **Ultrabooks** | `assets/images/categories/cat-ultrabooks.jpg` | Side profile of a slim aluminum ultrabook on minimalist wooden desk (`960×640`) | Wikimedia Commons (`CC0 1.0`) | `assets/images/categories/cat-ultrabooks.svg` |
| **Creator & Workstation** | `assets/images/categories/cat-creator.jpg` | Overhead flatlay of silver workstation laptop beside wooden ruler, pencil, and sketchbook (`960×592`) | Wikimedia Commons (`CC0 1.0`) | `assets/images/categories/cat-creator.svg` |
| **Business** | `assets/images/categories/cat-business.jpg` | Laptop on tidy bright office desk alongside lamp and external display (`960×640`) | Wikimedia Commons (`CC0 1.0`) | `assets/images/categories/cat-business.svg` |
| **Everyday** | `assets/images/categories/cat-everyday.jpg` | Silver laptop beside white coffee cup on sunlit wooden counter (`960×598`) | Wikimedia Commons (`CC0 1.0`) | `assets/images/categories/cat-everyday.svg` |
| **Student** | `assets/images/categories/cat-student.jpg` | Compact laptop on study desk beside stacked textbooks, lamp, and spiral notebook (`960×640`) | Wikimedia Commons (`CC0 1.0`) | `assets/images/categories/cat-student.svg` |

*(Note: Individual laptop model photos in `assets/images/laptops/` remain strictly model-specific per Section 9; editorial category images are used only for the 6 category cards. The six models without verified exact-model CC/public-domain photography retain `assets/images/laptop-placeholder.svg`.)*

---

## 11. Responsive Design

| Viewport | Layout Rules |
| :--- | :--- |
| **Desktop (`1440px`)** | `1200px` centered container; single-row navbar; split hero; 3-col discovery & featured grids; 3×2 category grid; 3-col `1fr auto 1fr` compare selector; full-width comparison table without horizontal overflow. |
| **Tablet (`768px–1023px`)** | 2-col discovery grid; 2-col category grid (`480px–899px`, shifting to 3-col at `>= 900px`); stacked hero; compare selector switches to stacked Slot A → VS bar → Slot B below `1024px` with horizontal `260px 1fr` `.preview-box` layout (`640px–1023px`). |
| **Mobile (`390px`)** | Hamburger menu drawer; 1-col stacked hero, search/filter inputs, product cards, and category cards (`< 480px`); full-width `>= 44px` touch buttons/selects; comparison table inside `.table-scroll` (`overflow-x: auto`) with sticky left `<th scope="row">` column (`min-width: 138px`, `background: var(--bg-subtle)`, `3px solid var(--ink)` right divider) so both laptop columns remain swipe-comparable. |

---

## 12. Accessibility

- **Semantic Landmarks**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` on every page; single `<h1>` per page.
- **Accessible Forms**: Explicit `<label for="...">` (visible, never placeholder-only) on search box, brand/price/RAM/sort filters, and `#laptop-a` / `#laptop-b` dropdowns.
- **Touch Targets**: `min-width: 44px; min-height: 44px` on all interactive buttons, `<select>` controls, nav links, mobile menu button, and toggle switch label.
- **Keyboard & Focus**: Native controls (`<button>`, `<select>`, `<a href>`, `<input type="checkbox">`) use `outline: 3px solid var(--accent-secondary); outline-offset: 2px;` (`#2563EB`, `5.17:1` on `#FFFFFF`) on light surfaces, automatically switching to `var(--accent-primary)` (`#F5C842`, `6.19:1`) inside `#174A52` teal regions (`.band-teal`, `.section-band-head`, `.window-head`) while restoring `#2563EB` inside nested white cards (`.pair-card`, `.product-card`, `.category-card`).
- **Accessible Tables**: `<caption>`, `<thead>`, `<th scope="col">`, `<th scope="row">`, plus `role="region" aria-label="Side-by-side laptop specification comparison" tabindex="0"` on `.table-scroll`.
- **Alt Text**: Meaningful `alt` descriptions for real model photos (e.g., `"Lenovo ThinkPad T14 laptop"`) and `alt=""` / `aria-hidden="true"` on decorative icons alongside visible text.
- **Non-Color Indicators**: Every advantage/tie state combines background fill with explicit text (`WIN`, `Cost Advantage`, `TIE`, `INFO`) and Lucide SVG icons (`check`, `tag`, `minus`).

---

## 13. Motion Design, Animation Principles & UX Psychology

> **Design Intent:** Preserve **Professional Neo-Brutalism**. Motion in LapCompare must feel **confident, tactile, responsive, and precise**—like mechanical switches and printed index cards snapping cleanly into place. Never turn LapCompare into a cartoon interface or a motion-heavy showcase; motion exists strictly to communicate state changes, physical affordance, and hierarchy.

### 13.1 Core Functional Interaction Flows (Preserved)
- **Live Filtering (`index.html`, `categories.html`):** Typing in search or changing Brand/Price/Spec/Sort filters updates the card grid immediately via `render.js`, updating the `aria-live="polite"` result counter.
- **Cross-Page Compare Flow:** Clicking **Compare / Add to Compare** on Home, Categories, or Details routes to `compare.html?a=<id>`, while **Compare Pair** on Similar Laptops and **Compare This Pair** on Popular Comparisons route directly to `compare.html?a=<id1>&b=<id2>` via deterministic URL parameters.
- **Compare Controls (`compare.html`):**
  - Dropdown `change` updates live immediately and validates `idA && idB && idA !== idB` before rendering.
  - **Swap** exchanges Slot A and Slot B values and re-renders.
  - **Reset** clears both dropdowns, resets **Show Differences Only**, and restores the neutral prompt.
  - **Show Differences Only** hides rows where comparable specs tie or informational text matches identically.

---

### 13.2 Animation Principles Applied to LapCompare

Each classic animation principle is adapted specifically to Neo-Brutalist geometry (`3px` borders, hard `0px`-blur shadows) without introducing rubbery or cartoonish bounce:

| Principle | Purpose in LapCompare | Where Applied | Recommended Behaviour |
| :--- | :--- | :--- | :--- |
| **Exaggeration** | Reinforces tactile hierarchy without clutter | **Buttons** (`Compare`, `Swap`, CTAs), **Winner & Cost Advantage badges** | Use crisp, decisive contrast shifts (e.g., full background/shadow step on `:active`, bold border contrast on `WIN` / `Cost Advantage`) rather than oversized scaling. Avoid bouncing or oversized zoom. |
| **Origin Awareness** | Anchors motion to the control or edge that triggered it | **Mobile navigation drawer**, **Dropdown focus**, **Category active underline/pill** | Mobile drawer expands from `top` (`transform-origin: top center`); toggle knob slides cleanly along its track axis; card hover lifts away from its bottom-right shadow anchor (`-2px, -2px`). |
| **Staggering** | Guides the eye sequentially across newly rendered groups | **Initial / reset product grids** (`index.html`, `categories.html`, `details.html`) | `40ms` step delay (`--motion-stagger`), capped at 6 items (`200ms` max delay) with `animation-fill-mode: backwards` so hover never locks; skipped entirely when typing in search or changing filters. |
| **Squash and Stretch** | Signals physical weight and impact on press | **Buttons** (`fast-cat-82` adaptation), **Toggle knob** | Simulated cleanly through **shadow compression** rather than distorting shape: button translates `(+2px, +2px)` into its `4px 4px 0` shadow (`box-shadow` shrinks to `2px 2px 0`) so it feels mechanically depressed without warping text. |
| **Rubber Banding** | Prevents harsh dead-ends at scroll or toggle limits | **Toggle switch** (`empty-penguin-100` adaptation), **Mobile horizontal table scroll** | Toggle knob uses a tiny, controlled deceleration curve on slide; mobile `.table-scroll` relies on native browser overscroll behavior rather than artificial JS bounce. |
| **Anticipation** | Prepares the user right before a state commitment | **Product & Category card hover**, **Button hover** | On pointer hover, cards and primary buttons lift slightly (`translate(-1px, -1px)`) and deepen shadow (`4px → 5px` or `6px → 7px`), signaling click readiness before press compression. |
| **Slow In and Slow Out** | Replaces robotic linear motion with crisp responsiveness | **Mobile drawer**, **Selection card updates**, **Comparison row reveal** | Use fast-start, smooth-settle easing (`cubic-bezier(0.2, 0, 0, 1)`) so responses feel instantaneous on trigger and settled on arrival. |
| **Follow-through** | Lets secondary elements settle fractionally after the main action | **Laptop selection cards** (image + price strip update), **Summary tally bar** | When a laptop is selected, the card preview updates immediately while `WIN` / `Cost Advantage` badges settle `~40ms` after row insertion so wins read clearly. |
| **Arcs** | Keeps directional transitions natural | **Swap button icon** (`arrow-left-right`), **Mobile menu icon** | Minimal directional rotation or diagonal shadow-axis movement (`-1px, -1px` to `+2px, +2px` along the `45°` shadow diagonal) preserves mechanical alignment. |
| **Timing** | Matches speed to element size and importance | **All UI elements** | Press squash: `75ms`; micro-interactions: `120ms`; standard hover/card transitions: `180ms`; drawer/table/hero settle: `250ms`. Never exceed `250ms`. |
| **Interruptible Motion** | Prevents input lag when users click or type rapidly | **Search & filter inputs**, **Dropdown switching**, **Mobile menu toggle** | Rely on CSS `transition` properties (not locked multi-step `@keyframes`) and immediate DOM replacement so rapid filter/dropdown changes cancel in-flight transitions seamlessly. |
| **Secondary Action** | Reinforces primary state change with a subtle supporting cue | **Winner & Cost Advantage cells**, **Nav active indicator**, **Search focus** | While a table row updates (primary), the `WIN` / `Cost Advantage` badge performs a subtle opacity/scale settle (`0.96 → 1`) and Smooth Brutalist search shifts its layered shadow accent to `#2563EB`. |
| **Solid Drawing** | Preserves crisp 2D/3D plane consistency of borders and hard shadows | **Product cards**, **Category cards**, **Selection cards**, **Buttons** | Maintain rigid `0px`-blur shadows at a fixed `45°` (`+X, +Y`) light angle; when a surface lifts `-2px, -2px`, its shadow grows `+2px, +2px` so the shadow appears anchored to the page canvas. |

---

### 13.3 UX Psychology & Usability Principles

| Principle | Application in LapCompare |
| :--- | :--- |
| **Doherty Threshold** (`< 400ms` perceived response) | Every search keystroke, filter selection, category switch, Swap, and comparison render runs locally in memory with zero network latency (`< 50ms` DOM update). Button `:active` press squash feedback occurs within `75ms` so no interaction ever feels unresponsive. |
| **Fitts's Law** (Target size & reachability) | Preserve `min-width: 44px; min-height: 44px` on all buttons, `<select>` dropdowns, nav links, toggle labels, and mobile menu triggers. On `compare.html`, place `Swap` and `Reset` directly between Slot A and Slot B; on `390px` mobile, make primary card CTAs (`Details`, `Compare`) full-width or generous side-by-side tap blocks. |
| **Hick's Law** (Minimize simultaneous decision overload) | Limit top navigation to 3 links (`Home`, `Categories`, `Compare`). Group Laptop Discovery controls into one compact bar (Search, Brand, Price, Spec, Sort). Provide 6 clear Categories and a **Show Differences Only** toggle on `compare.html` to hide tied noise when scanning long spec tables. |
| **Von Restorff Effect** (Selective visual distinction) | Reserve `#F5C842` (Amber Gold) exclusively for the primary CTA (`Start Comparing`, `Add to Compare`, `Compare`), active nav state, populated compare slot pills, and `VS` badge. Reserve `#174A52` (Deep Teal) for structural header bands, kickers, and the Popular Comparisons band. Reserve `#D1FAE5` (`WIN`) and `#FEF3C7` (`Cost Advantage`) strictly for winning table cells—never highlight informational rows or secondary links with competing bright fills. |
| **Frequency of Use** (Optimize high-frequency paths) | Keep Search, Brand/Price filters, `View Details`, and `Compare` immediately accessible near the top of **Home + Explore** without hiding filters inside accordions or secondary modals. Keep `Swap` and `Show Differences Only` one click away on **Compare**. |
| **Peak-End Rule** (Memorable completion & clarity) | Make the completion of a comparison (the "peak") rewarding and unambiguous: instant rendering of the dynamic **Comparable-Spec Summary Bar** (showing Hardware Leads, Cost Advantage, and Ties) paired with crisp `WIN` (Lucide `check` icon) / `Cost Advantage` (Lucide `tag` icon) badges, plus clear next-step links to **Related Laptops** or **Popular Comparisons** at the end of the flow. |

---

### 13.4 Motion Design & Cursor-Reactive Tokens

Define these CSS custom properties inside `:root` in `css/styles.css` alongside colour and spacing tokens:

| Category | CSS Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Duration — Micro** | `--motion-fast` | `120ms` | Button magnetic pull return, toggle knob slide, badge settle (`75ms` on `:active` squash) |
| **Duration — Standard** | `--motion-base` | `180ms` | Card hover lift, inner image shift, input focus shadow shift, nav link hover |
| **Duration — Larger** | `--motion-slow` | `250ms` | Hero parallax, ambient spotlight fade, mobile nav drawer, comparison table/row reveal |
| **Stagger Interval** | `--motion-stagger` | `40ms` | Initial card entrance delay (`max 6 items`, `animation-fill-mode: backwards` so hover never locks) |
| **Easing — Standard** | `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Snappy start, clean settle for reveals, parallax, spotlight fade, and magnetic return |
| **Easing — Mechanical** | `--ease-press` | `cubic-bezier(0.3, 0, 0.2, 1)` | Crisp tactile button/card hover and press transitions |
| **Easing — Elastic** | `--ease-elastic` | `cubic-bezier(0.22, 1.12, 0.36, 1)` | Restrained slider knob settle on the Show Differences Only toggle |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` | `--motion-*: 0ms`, disable transforms & cursor layers | State changes remain instant and unambiguous without movement |

#### Cursor-Reactive CSS Custom Properties

| Scope | CSS Token | Default / Range | Purpose |
| :--- | :--- | :--- | :--- |
| **`body` (JS LERP)** | `--pointer-x`, `--pointer-y` | `50vw`, `35vh` → live pointer `px` | Drives `body::after` ambient spotlight `radial-gradient` |
| **`body` (JS LERP)** | `--grid-shift-x`, `--grid-shift-y` | `0px` → `±5px` | Subtle counter-parallax `translate3d` on `body::before` |
| **`:root` (Grid)** | `--grid-size`, `--grid-line-color` | `32px`, `rgba(23, 74, 82, 0.055)` | Low-contrast architectural blueprint grid |
| **`:root` (Spotlight)** | `--cursor-glow-radius`, `--cursor-glow-inner`, `--cursor-glow-outer` | `clamp(360px, 34vw, 520px)`, `rgba(23, 74, 82, 0.055)`, `rgba(213, 226, 232, 0.22)` | Restrained teal/blue-grey radial ambient highlight |
| **`.btn-primary`** | `--btn-pull-x`, `--btn-pull-y` | `0px` → `±3.5px` / `±2.5px` | Small magnetic pull toward pointer on hover |
| **`.product-card`, `.category-card`** | `--card-img-x`, `--card-img-y` | `0px` → `±4px` / `±3px` | Subtle inner `.media-frame img` pointer shift |
| **`.hero-frame`** | `--hero-shift-x`, `--hero-shift-y` | `0px` → `±6px` / `±4px` | Restrained counter-parallax on `.hero-media img` (`scale(1.03)` bleed) |

---

### 13.5 Interaction-to-Animation Mapping

| # | User Action | Visual Response | Animation Principle(s) | Duration & Easing | Accessibility / Usability Consideration |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Hovering over a product card** | Card lifts `-3px, -3px`; hard shadow expands `6px 6px 0 → 9px 9px 0`; inner image shifts `±4px/±3px`. | Anticipation, Secondary Action, Solid Drawing | `180ms` `--ease-press` / `--ease-out` | Hover-only lift (`@media (hover: hover) and (pointer: fine)`); `backwards` stagger fill avoids locking `:hover`. |
| **2** | **Pressing a button** | Button compresses `translate3d(2px, 2px, 0) scale(0.985, 0.965)` into its shadow (`4px 4px 0 → 2px 2px 0`). | Squash & Stretch, Timing, Solid Drawing | `75ms` `--ease-press` | Immediate Doherty feedback; `:focus-visible` outline remains unobstructed. |
| **3** | **Selecting a laptop** (Slot A / B dropdown) | Preview card updates photo, brand, and price; `.window-card.is-populated` applies `#174A52` shadow & activates `#F5C842` slot pill; card remains stationary. | Doherty Threshold, Follow-through, Secondary Action | `180ms` `--ease-out` | Native `<select>` picker works on keyboard/mobile without custom JS traps or shifting controls; `aria-live` announces state. |
| **4** | **Opening mobile navigation** | Drawer expands cleanly downward from header edge (`opacity 0 → 1`, `translateY(-8px) → 0`); menu button toggles `aria-expanded`. | Origin Awareness, Slow In & Slow Out, Interruptible Motion | `250ms` `--ease-out` | Tapping again mid-transition reverses immediately; `44px` tap targets on every link. |
| **5** | **Applying a search / filter** | Matching cards update immediately; `"Showing X of Y"` counter updates in place without stagger delay so typing never lags. | Doherty Threshold, Interruptible Motion | `0ms`–`120ms` (instant DOM swap) | Avoid stagger on keystroke filtering so rapid typing feels instant; empty state offers 1-click Reset. |
| **6** | **Switching categories** | Selected category card shifts to `#F5C842` header + pressed shadow; hovered cards show `#174A52` `4px` inset head bar. | Von Restorff Effect, Secondary Action, Timing | `180ms` `--ease-out` | Updates URL query (`?category=...`) or live state cleanly; focus stays on selected category control. |
| **7** | **Loading comparison results** | Summary bar and dynamic `<table>` appear with subtle `8px` vertical settle + opacity fade (`0 → 1`). | Follow-through, Slow In & Slow Out | `250ms` `--ease-out` | Never blocks table interaction; `<table>` remains immediately scrollable and keyboard-focusable. |
| **8** | **Switching Show Differences Only** | Toggle knob slides smoothly across track (`#E5E7EB → #2563EB`); tied/identical rows collapse cleanly out of the table. | Rubber Banding (restrained), Interruptible Motion | `180ms` `--ease-elastic` | Checkbox state + `aria-checked` updates synchronously; row hiding updates visible table cleanly. |
| **9** | **Displaying WIN & Cost Advantage indicators** | Winning cells show `#D1FAE5` (`WIN` with Lucide `check` icon) or `#FEF3C7` (`Cost Advantage` with Lucide `tag` icon) with a crisp badge settle (`scale 0.95 → 1`). | Secondary Action, Exaggeration (restrained), Von Restorff Effect | `120ms`–`180ms` `--ease-out` | Always pairs fill color with explicit badge text + Lucide icon for screen-reader & color-blind clarity. |
| **10** | **Resetting a comparison** | Button compresses on click; table and summary clear immediately; `.window-card.is-populated` clears; neutral prompt banner fades in. | Squash & Stretch, Interruptible Motion | `75ms` press / `180ms` banner | Moves or preserves logical keyboard focus without trapping; resets `Show Differences Only` cleanly. |

---

### 13.6 Performance & Accessibility Guardrails

- **GPU-Composited Properties First:** Prefer `transform` (`translate3d`, `scale`) and `opacity` for transitions. Allow restrained Neo-Brutalist `box-shadow` and `background-color` transitions only on discrete interactive elements (buttons, cards, toggles), never across large scrolling table bodies.
- **No Layout-Thrashing Animations:** Never animate `width`, `height`, `top`, `left`, `padding`, or `margin` on cards, grids, or table rows.
- **Always Interruptible & Non-Blocking:** Use stateless CSS `transition` rules instead of locking `@keyframes`. Never delay navigation, filtering, `Swap`, or `Reset` waiting for an animation to finish.
- **Strict `prefers-reduced-motion` Compliance:** Under `@media (prefers-reduced-motion: reduce)`, reduce all motion durations to `0ms`, suppress hover/active/parallax `transform`s, and hide `body::after` while preserving colour, border, and text-badge state indicators.
- **No Flashing or Continuous Loops:** Zero infinite pulsing, shaking, floating, or flashing animations. The cursor `requestAnimationFrame` LERP stops automatically once pointer delta falls below `0.35px`.
- **Focus & Content Integrity:** Animated shadows or hover lifts must never clip or obscure `:focus-visible` outlines (`#2563EB` on light surfaces, `#F5C842` inside `#174A52` regions) or overlap adjacent interactive controls.

---

### 13.7 Cursor-Reactive Interaction System

Implemented via CSS custom properties in `css/styles.css` and `initCursorInteractionSystem()` inside `js/app.js` (zero external dependencies, zero changes to the 4-script `data.js → compare.js → render.js → app.js` chain, 100% `file://` compatible).

- **Ambient Background & Reactive Blueprint Grid**:
  - `body::before` renders the `32px × 32px` blueprint grid with `inset: -16px; z-index: 0; pointer-events: none;` so `±5px` GPU `translate3d` counter-parallax never clips viewport edges or triggers horizontal overflow.
  - `body::after` renders a restrained `radial-gradient` (`rgba(23, 74, 82, 0.055)` → `rgba(213, 226, 232, 0.22)` → `transparent`) inside a GPU-composited `2 × --cursor-glow-radius` fixed layer positioned via `transform: translate3d(calc(var(--pointer-x) - 50%), calc(var(--pointer-y) - 50%), 0)` behind `main` and `.site-footer` (`z-index: 1`, zero gradient repainting). Maximum blended tint `#DCE4E9` preserves `13.8:1` (`#171A20`) and `6.5:1` (`#43505C`) contrast.
  - Time-normalized exponential LERP (`alpha = 1 - Math.exp(-12 * dt)`) smoothly follows pointer movement and cancels `requestAnimationFrame` immediately when `|target - current| < 0.35px` (zero idle CPU/GPU ticks).
- **Tactile Component Matrix**:
  - **Product Cards (`.product-card`)**: `-3px, -3px` lift, `9px 9px 0 var(--ink)` shadow, and `±4px / ±3px` inner `.media-frame img` shift (zero 3D tilt).
  - **Category Cards (`.category-card`)**: `-2px, -2px` lift, `inset 4px 0 0 var(--accent-teal)` head accent, `±4px / ±3px` + `scale(1.02)` cover image micro-shift (no scale on `.is-svg`), and `1px, 1px` active press.
  - **Primary Buttons (`.btn-primary`)**: `±3.5px / ±2.5px` magnetic pull toward pointer on hover, `75ms` `:active` squash (`translate3d(2px, 2px, 0) scale(0.985, 0.965)`), and instant `pointerout` reset.
  - **Hero Image (`.hero-media img`)**: `±6px / ±4px` counter-parallax + `scale(1.03)` inside `16:10` `overflow: hidden` `.hero-media` on `.hero-frame:hover`.
  - **Comparison Selection Cards (`.window-card`)**: Stationary hover (`8px 8px 0 var(--ink)`) and `:focus-within` (`8px 8px 0 var(--accent-teal)`) emphasis so `<select>` / buttons never shift; `syncComparison()` toggles `.is-populated` to activate `#174A52` card shadow and `#F5C842` slot badge.
- **8 Motion Principles Mapping**:
  1. **Origin awareness**: `.mobile-drawer` expands from `top center`; cards lift opposite their `+X, +Y` hard shadow; pointer vectors compute from each element's center.
  2. **Slow in and slow out**: `--ease-out` (`cubic-bezier(0.2, 0, 0, 1)`) and exponential `1 - Math.exp(-12 * dt)` deceleration.
  3. **Anticipation**: Subtle lift and magnetic lean signal click readiness before `:active` compression.
  4. **Follow-through**: Ambient spotlight and grid settle smoothly (`~150ms`) after pointer stops; inner images settle after card hover.
  5. **Interruptible motion**: Stateless CSS transitions + delegated `pointerout` cleanup + `backwards` stagger fill reverse cleanly mid-flight.
  6. **Timing**: `75ms` press squash, `120ms` micro-pull, `180ms` cards, `250ms` hero/spotlight/drawers.
  7. **Squash and stretch**: Mechanical button depression via `scale(0.985, 0.965)` + shadow collapse (`4px → 2px`).
  8. **Secondary action**: Card lift pairs with inner image shift; category hover pairs with teal inset head rule; populated compare card pairs preview with `#F5C842` slot badge.
- **Device, Accessibility & Fallback Guards**:
  - Gated by `@media (hover: hover) and (pointer: fine)` in CSS and `matchMedia` + `e.pointerType !== "touch"` in JS; explicitly suppressed under `@media (hover: none), (pointer: coarse)` and `@media (prefers-reduced-motion: reduce)`.
  - Keyboard `:focus-visible` remains strictly independent of hover; all core navigation, filtering, and comparison workflows remain 100% functional if pointer JS is disabled.

---

## 14. Licensing & Attribution Requirements

| Resource | License | Required Action |
| :--- | :--- | :--- |
| **Uiverse Snippets** (`fast-cat-82`, `swift-ladybug-51`, `calm-baboon-55`, `empty-penguin-100`) | **MIT** | Credit creators (`0xnihilism`, `vaibhavchandranv`, `andrew-demchenk0`) and Uiverse.io with MIT note in `css/styles.css` & `README.md`. Strip Microsoft logo from `fast-cat-82`. |
| **NeoBrutalismCSS** (`github.com/matifandy8/NeoBrutalismCSS`) | **MIT** | Retain MIT license notice if rules/patterns are adapted in `css/styles.css` & `README.md`. |
| **Lucide Icons** (`lucide.dev`) | **ISC / MIT** | Retain ISC/MIT license notice in `README.md` / `assets/icons/`. |
| **Space Grotesk, Inter, JetBrains Mono** | **SIL OFL 1.1** | Retain SIL OFL 1.1 license attribution in `README.md`; never sell font files standalone. |
| **Wikimedia Commons Photos** | **CC0 / CC BY / CC BY-SA** | Record exact file URL, creator, license, and modifications in `README.md` ledger. Prefer `CC0` / `CC BY 4.0`. |

---

## 15. Implemented Design Decisions & Acceptance Checklist

### Implemented Decisions
- **Colour Palette (`R1 + R2`):** `#E8EEF2` canvas, `#FFFFFF` primary surface, `#D5E2E8` subtle surface, `#174A52` deep teal, `#171A20` primary ink, `#43505C` muted ink, `#F5C842` amber-gold primary CTA, and `#2563EB` light-surface focus/toggle accent (`#F5C842` focus override inside `#174A52` bands).
- **Catalogue Scope:** 11 verified laptop models across 6 workload categories (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`).
- **Compare Trigger:** Live automatic comparison whenever both Slot A and Slot B `<select>` controls hold distinct valid models (plus deterministic `?a=&b=` URL hydration).
- **Clean Tabular Values:** Numeric comparison cells use `JetBrains Mono` with `tabular-nums` and semantic `WIN` / `Cost Advantage` / `TIE` badges without synthetic score bars.
- **Restrained Card Stagger:** `40ms` `--motion-stagger` (`max 6 items`, `backwards` fill) applied only on initial/reset product grid loads and skipped during live search/filter updates.

### Design Acceptance Checklist
- [x] **Exact 4 Pages Only**: `index.html` (Home + Explore), `categories.html`, `details.html`, `compare.html` — no separate Explore or About page.
- [x] **Offline `file://` Verified**: All 4 pages load and navigate via `file://` with zero console/CORS errors and zero CDN requests.
- [x] **Architecture Intact**: Follows `data.js → compare.js → render.js → app.js` with a single shared `LAPTOPS` dataset.
- [x] **Comparison Integrity**: GPU Model & GPU Memory are informational; no weighted overall score; dynamic win count; ties counted separately; lower price labeled `Cost Advantage`; missing/non-comparable specs receive no winner.
- [x] **Image Integrity**: Zero wrong-model photos; SVG placeholder used when exact-model photo is absent; product frames use `object-fit: contain` on `#FFFFFF`; category frames use `object-fit: cover` (`.is-svg` `contain`); all local photos logged in `README.md`.
- [x] **Visual & Responsive QA**: Tested at `1440px`, `768px`, and `390px` mobile (sticky spec column + horizontal scroll table, `>= 44px` touch targets, `>= 4.5:1` text contrast, `>= 3:1` `:focus-visible` contrast on both `#174A52` and `#FFFFFF`, non-color `WIN`/`Cost Advantage`/`TIE` badges).
- [x] **Motion, Cursor & Reduced-Motion QA**: Transitions remain interruptible (`<= 250ms`), avoid layout-thrashing properties, idle-stop `rAF` below `0.35px`, work across dynamically filtered/re-rendered cards, and suppress pointer layers/transforms under `(hover: none), (pointer: coarse)` and `@media (prefers-reduced-motion: reduce)`.
