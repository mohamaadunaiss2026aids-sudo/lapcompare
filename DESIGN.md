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
| **Page Canvas** | `--bg-canvas` | `#F4F3EE` | Warm archival off-white body background |
| **Primary Surface** | `--bg-surface` | `#FFFFFF` | Cards, navbar, footer, dropdowns, table cells |
| **Subtle Surface** | `--bg-subtle` | `#E8E6DF` | Card header bars, table `<thead>`, sticky mobile spec column |
| **Primary Ink / Border / Shadow** | `--ink` | `#111111` | Primary text (`>15:1` contrast), `3px`/`2px` borders, hard `0px`-blur shadows |
| **Muted Ink** | `--ink-muted` | `#4A4A46` | Units, captions, informational labels, secondary hints (`>7:1` contrast) |
| **Primary Accent** | `--accent-primary` | `#FFCF33` | Primary CTAs, active nav highlight, central `VS` badge *(Pending Decision: team final confirmation)* |
| **Secondary Accent** | `--accent-secondary` | `#2563EB` | Keyboard `:focus-visible` outlines, active filter/toggle highlight *(Pending Decision: team final confirmation)* |
| **Spec Advantage Fill** | `--winner-bg` | `#D1FAE5` | Winning hardware spec cell background & `WIN` badge fill |
| **Spec Advantage Ink** | `--winner-ink` | `#065F46` | Winning spec text & `WIN` badge text/border accent (`>7:1` on `#D1FAE5`) |
| **Cost Advantage Fill** | `--cost-bg` | `#FEF3C7` | Lower-price `Cost Advantage` cell/badge fill (visually distinct from hardware wins) |
| **Cost Advantage Ink** | `--cost-ink` | `#92400E` | Lower-price `Cost Advantage` text/icon ink (`>7:1` on `#FEF3C7`) |
| **Tie Surface** | `--tie-bg` | `#E5E7EB` | Neutral slate fill for equal comparable values (`TIE` badge) |
| **Alert / Validation Fill** | `--alert-bg` | `#FEE2E2` | Identical-selection, invalid-ID, or empty-state warning banner |
| **Alert / Validation Ink** | `--alert-ink` | `#991B1B` | Validation banner text & icon ink (`>7:1` on `#FEE2E2`) |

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
| **Image Aspect Ratio** | `16:10` uniform container across all product cards, category cards, and previews |
| **Responsive Breakpoints** | Mobile: `< 768px` (verified at `390px`) · Tablet: `768px–1023px` · Desktop: `>= 1024px` (verified at `1440px`) |

### Grid Patterns
- **Product Catalogue Grid**: `1 column` (`< 768px`) → `2 columns` (`768px–1023px`) → `3 columns` (`>= 1024px`), `gap: 24px`.
- **6-Category Grid**: `2 columns` (`< 768px`, or `1 column` below `360px`) → `3 columns` (`>= 768px`), `gap: 16px–24px`.
- **Hero Split**: Stacked `1 column` (`< 1024px`) → `1.15fr 0.85fr` (`>= 1024px`), `gap: 32px`.
- **Compare Selection Panel**: Stacked `1 column` (`< 1024px`) → `1fr auto 1fr` (`>= 1024px`), `gap: 20px`.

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
  3. **Credits & Licenses**: Concise notice referencing MIT/ISC/SIL OFL/CC0/Unsplash/Pexels attributions documented in `README.md`.

---

## 6. Page Designs (Exactly Four Pages)

> **Boundary Rule:** Do not create a separate Explore page, an About page, or any page beyond these four.

### Page 1: Home + Explore (`index.html`)
1. **Navigation**: Shared header with `Home` active.
2. **Editorial Hero**: Compact split banner (max ~380px desktop height so discovery remains visible near the fold). Headline, 2-sentence intro, Primary CTA (`Start Comparing` → `compare.html`), Secondary CTA (`Browse Laptops` → `#discovery`), and framed local editorial workspace photograph.
3. **Laptop Discovery (`#discovery`)**:
   - Search input (`Search model, CPU, or GPU...`), Brand `<select>`, Price Tier `<select>`, Spec filter `<select>` (e.g., RAM >= 16 GB, Dedicated GPU), Sort `<select>`, and `Clear Filters` button.
   - Live result count (`aria-live="polite"`): e.g., `"Showing 6 of 8 laptops"`.
   - Responsive product card grid rendered dynamically from `LAPTOPS`.
4. **Featured / Popular Laptops**: 3 curated cards reusing the exact product card component (derived from `LAPTOPS` flags, zero fake ratings).
5. **Explore Categories**: 6 category cards (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`) linking to `categories.html?category=<slug>`.
6. **Popular Comparisons**: 3–4 curated comparison pairing cards (`Laptop X vs Laptop Y`) linking directly to `compare.html?a=<id1>&b=<id2>`.
7. **Footer**: Shared global footer.

### Page 2: Categories (`categories.html`)
1. **Navigation**: Shared header with `Categories` active.
2. **6-Category Selector Grid**: Displays all 6 categories (`Gaming`, `Ultrabooks`, `Creator & Workstation`, `Business`, `Everyday`, `Student`) + `"All Laptops"` pill. Each card shows its `16:10` category image, title, 1-sentence description, and live model count from `LAPTOPS`. Clicking a card updates `?category=<slug>` / filters in place.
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
5. **Similar / Related Laptops**: 2–3 cards from the same category or closest price range in `LAPTOPS`, each with `View Details` (`details.html?id=...`) and `Compare with This` (`compare.html?a=<current>&b=<related>`).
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
| **Primary / Secondary / Action Buttons** | `min-height: 44px`, `padding: 10px 20px`, `border: 3px solid #111111`, `box-shadow: 4px 4px 0 #111111`. Primary fill `#FFCF33`; Secondary fill `#FFFFFF`; Destructive/Reset `#FEE2E2`. Hover shifts `-1px, -1px` (`5px 5px 0`); `:active` compresses `2px, 2px` (`2px 2px 0`); `:disabled` uses `#E5E7EB` + `opacity: 0.7`. | Adapted from **Uiverse Fast Cat** (`uiverse.io/0xnihilism/fast-cat-82`, MIT) — Microsoft logo/text stripped |
| **Laptop Selection Cards (Slot A / B)** | `.head` bar (`#E8E6DF`, `border-bottom: 3px solid #111111`, uppercase `LAPTOP A` / `LAPTOP B`), `#FFFFFF` body, `3px solid #111111` outer border, `6px 6px 0 #111111` shadow. | Adapted from **Uiverse Window Card** (`uiverse.io/vaibhavchandranv/swift-ladybug-51`, MIT) |
| **Product Discovery Cards** | `#FFFFFF` surface, `3px solid #111111`, `6px 6px 0 #111111`, `16:10` image box, category tag, model `H3`, Mono price, 4-line key spec list, 2-button footer (`Details` + `Compare`). | Built from scratch using Window Card border/shadow tokens |
| **Category Cards** | `16:10` category photo, `3px solid #111111`, `4px 4px 0 #111111`, title + 1-line description + count pill; active category receives `#FFCF33` header highlight. | Built from scratch |
| **Search & Text Inputs** | `min-height: 44px`, `border: 3px solid #111111`, `box-shadow: 4px 4px 0 #111111` (layered `#111111` + `#2563EB` accent shadow on focus), `#FFFFFF` fill, bold `#111111` label tag. | Adapted from **Uiverse Smooth Brutalist Input** (`uiverse.io/0xnihilism/calm-baboon-55`, MIT) |
| **Dropdown Selectors (`<select>`)** | Native `<select>` inside `.select-wrapper` (`border: 3px solid #111111`, `box-shadow: 4px 4px 0 #111111`, `min-height: 44px`, `appearance: none`, right-aligned Lucide `chevron-down` SVG). | Built from scratch (native `<select>` + Neo-Brutalist CSS) |
| **Show Differences Only Toggle** | `<label>` wrapping `<input type="checkbox">` + `<span class="slider">`: `border: 2px solid #111111`, `box-shadow: 3px 3px 0 #111111`, `border-radius: 4px`, checked `#2563EB`, unchecked `#E5E7EB`, square sliding knob. | Adapted from **Uiverse Empty Penguin Toggle** (`uiverse.io/andrew-demchenk0/empty-penguin-100`, MIT) |
| **Comparison Table** | `border: 3px solid #111111` frame, `2px solid #111111` cell borders, `#E8E6DF` header row, `JetBrains Mono` data cells, hover row tint `#FAF9F5`. | Built from scratch referencing **NeoBrutalismCSS** (`github.com/matifandy8/NeoBrutalismCSS`, MIT) & **Versus** column alignment |
| **Badges (`WIN`, `Cost Advantage`, `TIE`, `INFO`)** | Rectangular `2px solid #111111`, `2px 2px 0 #111111`, `12px` bold uppercase + Lucide SVG (`check` for `WIN`, `tag`/`check` for `Cost Advantage`, `minus` for `TIE`). | Built from scratch |
| **Validation / Alert Banners** | `border: 3px solid #111111`, `box-shadow: 4px 4px 0 #111111`, `#FEE2E2` (error/identical) or `#E8E6DF` (empty/prompt) with Lucide `alert-triangle` / `info` SVG. | Adapted from **NeoBrutalismCSS** alert pattern |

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
- **Dimensions & Paths**: Store all assets locally using relative paths (`assets/images/laptops/`, `assets/images/categories/`, `assets/images/hero/`, `assets/images/laptop-placeholder.svg`). Recommended export max width `800px` for product/category cards (`16:10`), `1200px` for hero, compressed `.webp` or `.jpg`.
- **Attribution Ledger Requirement**: Every downloaded image must be logged in `README.md` with: `Filename`, `Source URL`, `Creator`, `Licence`, `Attribution Requirements`, and `Modifications Made`.

---

## 10. Category Image Inventory (All Six Categories)

| Category | Proposed Local Filename | Image Subject | Preferred Source | Fallback Behaviour |
| :--- | :--- | :--- | :--- | :--- |
| **Gaming** | `assets/images/categories/cat-gaming.webp` | High-performance gaming laptop setup with mechanical/RGB keyboard on dark desk (clean, non-garish framing) | Pexels / Unsplash | `assets/images/categories/cat-placeholder.svg` + category title badge |
| **Ultrabooks** | `assets/images/categories/cat-ultrabooks.webp` | Ultra-thin aluminum clamshell laptop on minimalist light desk | Unsplash / Pexels | `assets/images/categories/cat-placeholder.svg` + category title badge |
| **Creator & Workstation** | `assets/images/categories/cat-creator.webp` | Laptop running video/photo/design editing timeline or creative studio desk | Unsplash / Pexels | `assets/images/categories/cat-placeholder.svg` + category title badge |
| **Business** | `assets/images/categories/cat-business.webp` | Professional matte-black or silver business laptop in tidy office workspace | Pexels / Unsplash | `assets/images/categories/cat-placeholder.svg` + category title badge |
| **Everyday** | `assets/images/categories/cat-everyday.webp` | Casual home desk / coffee-table laptop for web browsing and daily tasks | Unsplash / Pexels | `assets/images/categories/cat-placeholder.svg` + category title badge |
| **Student** | `assets/images/categories/cat-student.webp` | Compact laptop alongside notebooks/study desk in library or study room | Pexels / Unsplash | `assets/images/categories/cat-placeholder.svg` + category title badge |

*(Note: Individual laptop model photos in `assets/images/laptops/` remain strictly model-specific per Section 9; editorial category images are used only for the 6 category cards/banners.)*

---

## 11. Responsive Design

| Viewport | Layout Rules |
| :--- | :--- |
| **Desktop (`1440px`)** | `1200px` centered container; single-row navbar; split hero; 3-col discovery & featured grids; 3×2 category grid; 3-col `1fr auto 1fr` compare selector; full-width comparison table without horizontal overflow. |
| **Tablet (`768px–1023px`)** | 2-col discovery grid; 3-col category grid; stacked or compact hero; compare selector switches to stacked Slot A → VS bar → Slot B below `1024px`. |
| **Mobile (`390px`)** | Hamburger menu drawer; 1-col stacked hero, search/filter inputs, and product cards; 2-col compact category tiles; full-width `>= 44px` touch buttons/selects; comparison table inside `.table-scroll` (`overflow-x: auto`) with sticky left `<th scope="row">` column (`min-width: 120px`, `background: var(--bg-subtle)`, `2px solid var(--ink)` right divider) so both laptop columns remain swipe-comparable. |

---

## 12. Accessibility

- **Semantic Landmarks**: `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` on every page; single `<h1>` per page.
- **Accessible Forms**: Explicit `<label for="...">` (visible, never placeholder-only) on search box, brand/price/RAM/sort filters, and `#laptop-a` / `#laptop-b` dropdowns.
- **Touch Targets**: `min-width: 44px; min-height: 44px` on all interactive buttons, `<select>` controls, nav links, mobile menu button, and toggle switch label.
- **Keyboard & Focus**: Native controls (`<button>`, `<select>`, `<a href>`, `<input type="checkbox">`) with `outline: 3px solid var(--accent-secondary); outline-offset: 2px;` on `:focus-visible`.
- **Accessible Tables**: `<caption>`, `<thead>`, `<th scope="col">`, `<th scope="row">`, plus `role="region" aria-label="Laptop specification comparison" tabindex="0"` on `.table-scroll`.
- **Alt Text**: Meaningful `alt` descriptions for real model photos (e.g., `"Lenovo ThinkPad T14 laptop"`) and `alt=""` / `aria-hidden="true"` on decorative icons alongside visible text.
- **Non-Color Indicators**: Every advantage/tie state combines background fill with explicit text (`WIN`, `Cost Advantage`, `TIE`, `INFO`) and Lucide SVG icons (`check`, `tag`, `minus`).

---

## 13. Motion Design, Animation Principles & UX Psychology

> **Design Intent:** Preserve **Professional Neo-Brutalism**. Motion in LapCompare must feel **confident, tactile, responsive, and precise**—like mechanical switches and printed index cards snapping cleanly into place. Never turn LapCompare into a cartoon interface or a motion-heavy showcase; motion exists strictly to communicate state changes, physical affordance, and hierarchy.

### 13.1 Core Functional Interaction Flows (Preserved)
- **Live Filtering (`index.html`, `categories.html`):** Typing in search or changing Brand/Price/Spec/Sort filters updates the card grid immediately via `render.js`, updating the `aria-live="polite"` result counter.
- **Cross-Page Compare Flow:** Clicking **Compare / Add to Compare** on Home, Categories, or Details routes to `compare.html?a=<id>` (or fills Slot B if Slot A was queued in `sessionStorage`, with URL query parameters taking precedence so `file://` **Popular Comparisons** links like `compare.html?a=id1&b=id2` always load deterministically).
- **Compare Controls (`compare.html`):**
  - Dropdown `change` *(Pending Decision 3: live update vs. Compare button)* validates `idA && idB && idA !== idB` before rendering.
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
| **Staggering** | Guides the eye sequentially across newly rendered groups | **Filtered product cards**, **Comparison table rows**, **Category cards** | *(Pending Decision 5)* Optional `30ms` step delay (`--stagger-step`), capped at `180ms` max total so larger lists never feel sluggish; skipped entirely when rapidly typing in search. |
| **Squash and Stretch** | Signals physical weight and impact on press | **Buttons** (`fast-cat-82` adaptation), **Toggle knob** | Simulated cleanly through **shadow compression** rather than distorting shape: button translates `(+2px, +2px)` into its `4px 4px 0` shadow (`box-shadow` shrinks to `2px 2px 0`) so it feels mechanically depressed without warping text. |
| **Rubber Banding** | Prevents harsh dead-ends at scroll or toggle limits | **Toggle switch** (`empty-penguin-100` adaptation), **Mobile horizontal table scroll** | Toggle knob uses a tiny, controlled deceleration curve on slide; mobile `.table-scroll` relies on native browser overscroll behavior rather than artificial JS bounce. |
| **Anticipation** | Prepares the user right before a state commitment | **Product & Category card hover**, **Button hover** | On pointer hover, cards and primary buttons lift slightly (`translate(-1px, -1px)`) and deepen shadow (`4px → 5px` or `6px → 7px`), signaling click readiness before press compression. |
| **Slow In and Slow Out** | Replaces robotic linear motion with crisp responsiveness | **Mobile drawer**, **Selection card updates**, **Comparison row reveal** | Use fast-start, smooth-settle easing (`cubic-bezier(0.2, 0, 0, 1)`) so responses feel instantaneous on trigger and settled on arrival. |
| **Follow-through** | Lets secondary elements settle fractionally after the main action | **Laptop selection cards** (image + price strip update), **Summary tally bar** | When a laptop is selected, the card preview updates immediately while `WIN` / `Cost Advantage` badges settle `~40ms` after row insertion so wins read clearly. |
| **Arcs** | Keeps directional transitions natural | **Swap button icon** (`arrow-left-right`), **Mobile menu icon** | Minimal directional rotation or diagonal shadow-axis movement (`-1px, -1px` to `+2px, +2px` along the `45°` shadow diagonal) preserves mechanical alignment. |
| **Timing** | Matches speed to element size and importance | **All UI elements** | Micro-interactions (button press, toggle): `90ms`; standard hover/card transitions: `160ms`; drawer/table settle: `220ms`. Never exceed `260ms`. |
| **Interruptible Motion** | Prevents input lag when users click or type rapidly | **Search & filter inputs**, **Dropdown switching**, **Mobile menu toggle** | Rely on CSS `transition` properties (not locked multi-step `@keyframes`) and immediate DOM replacement so rapid filter/dropdown changes cancel in-flight transitions seamlessly. |
| **Secondary Action** | Reinforces primary state change with a subtle supporting cue | **Winner & Cost Advantage cells**, **Nav active indicator**, **Search focus** | While a table row updates (primary), the `WIN` / `Cost Advantage` badge performs a subtle opacity/scale settle (`0.96 → 1`) and Smooth Brutalist search shifts its layered shadow accent to `#2563EB`. |
| **Solid Drawing** | Preserves crisp 2D/3D plane consistency of borders and hard shadows | **Product cards**, **Category cards**, **Selection cards**, **Buttons** | Maintain rigid `0px`-blur shadows at a fixed `45°` (`+X, +Y`) light angle; when a surface lifts `-2px, -2px`, its shadow grows `+2px, +2px` so the shadow appears anchored to the page canvas. |

---

### 13.3 UX Psychology & Usability Principles

| Principle | Application in LapCompare |
| :--- | :--- |
| **Doherty Threshold** (`< 400ms` perceived response) | Every search keystroke, filter selection, category switch, Swap, and comparison render runs locally in memory with zero network latency (`< 50ms` DOM update). Button `:active` press feedback occurs within `90ms` so no interaction ever feels unresponsive. |
| **Fitts's Law** (Target size & reachability) | Preserve `min-width: 44px; min-height: 44px` on all buttons, `<select>` dropdowns, nav links, toggle labels, and mobile menu triggers. On `compare.html`, place `Swap` and `Reset` directly between Slot A and Slot B; on `390px` mobile, make primary card CTAs (`Details`, `Compare`) full-width or generous side-by-side tap blocks. |
| **Hick's Law** (Minimize simultaneous decision overload) | Limit top navigation to 3 links (`Home`, `Categories`, `Compare`). Group Laptop Discovery controls into one compact bar (Search, Brand, Price, Spec, Sort). Provide 6 clear Categories and a **Show Differences Only** toggle on `compare.html` to hide tied noise when scanning long spec tables. |
| **Von Restorff Effect** (Selective visual distinction) | Reserve `#FFCF33` (Signal Yellow) exclusively for the primary CTA (`Start Comparing`, `Add to Compare`, `Compare`), active nav state, and `VS` badge. Reserve `#D1FAE5` (`WIN`) and `#FEF3C7` (`Cost Advantage`) strictly for winning table cells—never highlight informational rows or secondary links with competing bright fills. |
| **Frequency of Use** (Optimize high-frequency paths) | Keep Search, Brand/Price filters, `View Details`, and `Compare` immediately accessible near the top of **Home + Explore** without hiding filters inside accordions or secondary modals. Keep `Swap` and `Show Differences Only` one click away on **Compare**. |
| **Peak-End Rule** (Memorable completion & clarity) | Make the completion of a comparison (the "peak") rewarding and unambiguous: instant rendering of the dynamic **Comparable-Spec Summary Bar** (showing Hardware Leads, Cost Advantage, and Ties) paired with crisp `WIN ✓` / `Cost Advantage` badges, plus clear next-step links to **Related Laptops** or **Popular Comparisons** at the end of the flow. |

---

### 13.4 Motion Design Tokens

Define these CSS custom properties inside `:root` in `css/styles.css` alongside colour and spacing tokens:

| Category | CSS Token | Value | Usage |
| :--- | :--- | :--- | :--- |
| **Duration — Micro** | `--motion-fast` | `90ms` | Button `:active` press, toggle knob slide, badge settle |
| **Duration — Standard** | `--motion-base` | `160ms` | Card hover lift, input focus shadow shift, nav link hover |
| **Duration — Larger** | `--motion-slow` | `220ms` | Mobile nav drawer open/close, comparison table/row reveal |
| **Stagger Interval** | `--motion-stagger` | `30ms` | Optional per-item delay (`max 6 items = 180ms` cap) *(Pending Decision 5)* |
| **Easing — Standard** | `--ease-out` | `cubic-bezier(0.2, 0, 0, 1)` | Snappy start, clean settle for reveals, drawers, and toggles |
| **Easing — Mechanical** | `--ease-press` | `cubic-bezier(0.3, 0, 0.2, 1)` | Crisp tactile button/card hover and press transitions |
| **Transform — Hover Lift** | `--lift-hover` | `translate(-2px, -2px)` | Cards and primary buttons on `:hover` |
| **Transform — Press** | `--lift-press` | `translate(2px, 2px)` | Buttons on `:active` |
| **Transform — Reveal** | `--reveal-offset` | `translateY(8px)` | Subtle entrance offset for comparison table / mobile drawer |
| **Motion Origins** | — | `top center` (drawer), `left center` (toggle), `center` (badges) | Keeps motion anchored to UI geometry |
| **Shadow Transitions** | — | `4px 4px 0 → 6px 6px 0` (hover) · `4px 4px 0 → 2px 2px 0` (press) | Anchors hard shadow along the `45°` light axis |
| **Reduced Motion** | `@media (prefers-reduced-motion: reduce)` | Set `--motion-fast: 0ms`, `--motion-base: 0ms`, `--motion-slow: 0ms`, disable transforms on reveal | State changes remain instant and unambiguous without movement |

---

### 13.5 Interaction-to-Animation Mapping

| # | User Action | Visual Response | Animation Principle(s) | Duration & Easing | Accessibility / Usability Consideration |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **1** | **Hovering over a product card** | Card lifts `-2px, -2px`; hard shadow expands `6px 6px 0 → 8px 8px 0`; title/CTA contrast sharpens. | Anticipation, Solid Drawing | `160ms` `--ease-press` | Hover-only lift (`@media (hover: hover)`); never shifts neighboring grid cards or layout. |
| **2** | **Pressing a button** | Button translates `+2px, +2px` into its shadow (`4px 4px 0 → 2px 2px 0`). | Squash & Stretch, Timing, Solid Drawing | `90ms` `--ease-press` | Immediate Doherty feedback; `:focus-visible` `3px solid #2563EB` outline remains unobstructed. |
| **3** | **Selecting a laptop** (Slot A / B dropdown) | Preview card updates photo, brand, and price; border briefly emphasizes `#2563EB` or `#111111`; validation or table updates immediately. | Doherty Threshold, Follow-through | `160ms` `--ease-out` | Native `<select>` picker works on keyboard/mobile without custom JS traps; `aria-live` announces state. |
| **4** | **Opening mobile navigation** | Drawer expands cleanly downward from header edge (`opacity 0 → 1`, `translateY(-8px) → 0`); menu button toggles `aria-expanded`. | Origin Awareness, Slow In & Slow Out, Interruptible Motion | `220ms` `--ease-out` | Tapping again mid-transition reverses immediately; `44px` tap targets on every link. |
| **5** | **Applying a search / filter** | Matching cards update immediately; `"Showing X of Y"` counter updates in place without stagger delay so typing never lags. | Doherty Threshold, Interruptible Motion | `0ms`–`90ms` (instant DOM swap) | Avoid stagger on keystroke filtering so rapid typing feels instant; empty state offers 1-click Reset. |
| **6** | **Switching categories** | Selected category card shifts to `#FFCF33` header + pressed shadow; filtered listing grid refreshes cleanly. | Von Restorff Effect, Timing | `160ms` `--ease-out` | Updates URL query (`?category=...`) or live state cleanly; focus stays on selected category control. |
| **7** | **Loading comparison results** | Summary bar and dynamic `<table>` appear with subtle `8px` vertical settle + opacity fade (`0 → 1`). | Follow-through, Slow In & Slow Out | `220ms` `--ease-out` | Never blocks table interaction; `<table>` remains immediately scrollable and keyboard-focusable. |
| **8** | **Switching Show Differences Only** | Toggle knob slides smoothly across track (`#E5E7EB → #2563EB`); tied/identical rows collapse cleanly out of the table. | Rubber Banding (restrained), Interruptible Motion | `160ms` `--ease-out` | Checkbox state + `aria-checked` updates synchronously; row hiding updates visible table cleanly. |
| **9** | **Displaying WIN & Cost Advantage indicators** | Winning cells show `#D1FAE5` (`WIN ✓`) or `#FEF3C7` (`Cost Advantage ✓`) with a crisp badge settle (`scale 0.96 → 1`). | Secondary Action, Exaggeration (restrained), Von Restorff Effect | `90ms`–`160ms` `--ease-out` | Always pairs fill color with explicit badge text + Lucide icon for screen-reader & color-blind clarity. |
| **10** | **Resetting a comparison** | Button compresses on click; table and summary clear immediately; neutral prompt banner fades in (`opacity 0 → 1`). | Squash & Stretch, Interruptible Motion | `90ms` press / `160ms` banner | Moves or preserves logical keyboard focus without trapping; resets `Show Differences Only` cleanly. |

---

### 13.6 Performance & Accessibility Guardrails

- **GPU-Composited Properties First:** Prefer `transform` and `opacity` for transitions. Allow restrained Neo-Brutalist `box-shadow` and `background-color` transitions only on discrete interactive elements (buttons, cards, toggles), never across large scrolling table bodies.
- **No Layout-Thrashing Animations:** Never animate `width`, `height`, `top`, `left`, `padding`, or `margin` on cards, grids, or table rows.
- **Always Interruptible & Non-Blocking:** Use stateless CSS `transition` rules instead of locking `@keyframes`. Never delay navigation, filtering, `Swap`, or `Reset` waiting for an animation to finish.
- **Strict `prefers-reduced-motion` Compliance:** Under `@media (prefers-reduced-motion: reduce)`, reduce all motion durations to `0ms` and suppress spatial `translate` / `scale` entrances while preserving colour, border, and text-badge state indicators.
- **No Flashing or Continuous Loops:** Zero infinite pulsing, shaking, floating, or flashing animations (preventing vestibular discomfort and keeping the UI calm and readable).
- **Focus & Content Integrity:** Animated shadows or hover lifts must never clip or obscure `:focus-visible` outlines (`outline: 3px solid #2563EB; outline-offset: 2px`) or overlap adjacent interactive controls.

---

## 14. Licensing & Attribution Requirements

| Resource | License | Required Action |
| :--- | :--- | :--- |
| **Uiverse Snippets** (`fast-cat-82`, `swift-ladybug-51`, `calm-baboon-55`, `empty-penguin-100`) | **MIT** | Credit creators (`0xnihilism`, `vaibhavchandranv`, `andrew-demchenk0`) and Uiverse.io with MIT note in `css/styles.css` & `README.md`. Strip Microsoft logo from `fast-cat-82`. |
| **NeoBrutalismCSS** (`github.com/matifandy8/NeoBrutalismCSS`) | **MIT** | Retain MIT license notice if rules/patterns are adapted in `css/styles.css` & `README.md`. |
| **Lucide Icons** (`lucide.dev`) | **ISC / MIT** | Retain ISC/MIT license notice in `README.md` / `assets/icons/`. |
| **Space Grotesk, Inter, JetBrains Mono** | **SIL OFL 1.1** | Store `OFL.txt` or license attribution in `assets/fonts/` and `README.md`; never sell font files standalone. |
| **Wikimedia Commons Photos** | **CC0 / CC BY / CC BY-SA** | Record exact file URL, creator, license, and modifications in `README.md` ledger. Prefer `CC0` / `CC BY 4.0`. |
| **Unsplash & Pexels Photos** | **Unsplash / Pexels License** | Host locally; log creator & source URL in `README.md` ledger; never redistribute raw images as standalone packs. |

---

## 15. Design Acceptance Checklist & Open Decisions

### Pending Decisions (Require Team Confirmation)
- **`Pending Decision 1` (Catalogue):** Final list of 6–10 laptop models and verified specs across the 6 categories.
- **`Pending Decision 2` (Accent Palette):** Confirm Signal Yellow (`#FFCF33`) + Cobalt Blue (`#2563EB`) or provide team's final accent hex pair.
- **`Pending Decision 3` (Compare Trigger):** Confirm instant comparison when both `<select>` dropdowns are chosen vs. requiring a `Compare Now` button click.
- **`Pending Decision 4` (Visual Spec Bars):** Confirm whether numeric rows (`RAM`, `Storage`, `Battery`, `Weight`, `Price`) should include small pure-CSS horizontal proportion bars alongside numbers.
- **`Pending Decision 5` (Row/Card Stagger):** Confirm whether initial category cards and comparison table rows use the restrained `30ms` stagger (capped at `180ms`) or appear instantaneously.

### Design Acceptance Checklist (Verify Before Contest Submission)
- [ ] **Exact 4 Pages Only**: `index.html` (Home + Explore), `categories.html`, `details.html`, `compare.html` — no separate Explore or About page.
- [ ] **Offline `file://` Verified**: All 4 pages load and navigate via `file://` with zero console/CORS errors and zero CDN requests.
- [ ] **Architecture Intact**: Follows `data.js → compare.js → render.js → app.js` with a single shared `LAPTOPS` dataset.
- [ ] **Comparison Integrity**: GPU Model & GPU Memory are informational; no weighted overall score; dynamic win count; ties counted separately; lower price labeled `Cost Advantage`; missing/non-comparable specs receive no winner.
- [ ] **Image Integrity**: Zero wrong-model photos; SVG placeholder used when model photo is absent; all local photos logged in `README.md`.
- [ ] **Visual & Responsive QA**: Tested at `1440px`, `768px`, and `390px` mobile (sticky spec column + horizontal scroll table, `>= 44px` touch targets, `>= 4.5:1` contrast, visible `:focus-visible`, non-color `WIN`/`Cost Advantage`/`TIE` badges).
- [ ] **Motion & Reduced-Motion QA**: Transitions remain interruptible (`<= 220ms`), avoid layout-thrashing properties, and honor `@media (prefers-reduced-motion: reduce)`.
