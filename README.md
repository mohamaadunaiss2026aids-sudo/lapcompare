# LapCompare — Laptop Discovery & Comparison Platform

**ShadowCode 2026 Web Application Design Contest** · Sri Eshwar College of Engineering

LapCompare is a 100% offline-capable web application built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript** (no frameworks, backend services, databases, or build tools).

---

## How to Open Offline (`file://`)

1. Open the project folder (`lapcompare/`).
2. Double-click `index.html` (or open `file:///.../lapcompare/index.html` directly in Chrome, Edge, or Firefox).
3. All four pages, fonts, images, filters, and side-by-side comparisons work directly over `file://` without a web server or internet connection.

---

## Architecture & File Structure

```text
lapcompare/
├── index.html          # Page 1: Home + Explore (Hero, Discovery, Featured, Categories, Popular Pairs)
├── categories.html     # Page 2: Six Laptop Categories & Filtered Listings
├── details.html        # Page 3: Laptop Details, Full Specs & Similar Laptops
├── compare.html        # Page 4: Two-Laptop Selection & Dynamic DOM Comparison Table
├── DESIGN.md           # Professional Neo-Brutalism design & motion specification
├── css/
│   └── styles.css      # Design tokens, responsive grids, mobile table scroll, motion rules
├── js/
│   ├── data.js         # Shared LAPTOPS array, CATEGORIES, SPEC_CONFIG, POPULAR_COMPARISONS
│   ├── compare.js      # Pure filtering, sorting, and conditional comparison engine
│   ├── render.js       # Safe DOM rendering (DocumentFragment, textContent, inline Lucide SVGs)
│   └── app.js          # Page controllers, URL query routing (?id, ?category, ?a, ?b), mobile nav
└── assets/
    ├── fonts/          # Self-hosted Space Grotesk, Inter, JetBrains Mono (.woff2)
    └── images/         # Local laptop photos, hero workspace photo, and Neo-Brutalist SVGs
```

---

## Comparison Rules Implemented

- **Eligible Hardware Specs**: `RAM` (higher), `Storage` (higher), `Battery` (higher *only when units match*, e.g., `Wh` vs `Wh`), `Weight` (lower).
- **Price Rule**: Lower price is labeled **`Cost Advantage`** separately from hardware specification leads.
- **Informational Specs**: `Processor`, `GPU Model`, `GPU Memory` (VRAM capacity alone never determines GPU superiority), `Display Size`, and `Display Resolution` display side-by-side without winner badges.
- **No Weighted Overall Score**: Displays a dynamic tally of comparable spec leads, Cost Advantage, and Ties rather than a synthetic overall winner score.
- **Missing / Non-Comparable Data**: Displayed cleanly (`N/A` or unit mismatch note) with no winner awarded.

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
- **Typography (SIL Open Font License 1.1)**: Self-hosted `.woff2` files via `@fontsource` (`Space Grotesk`, `Inter`, `JetBrains Mono`).

### Local Image Attribution Ledger

| Filename | Used For | Source URL | Creator | Licence | Attribution Requirements | Modifications Made |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| `assets/images/hero/hero-workspace.jpg` | Editorial Hero | `https://commons.wikimedia.org/wiki/File:Laptop_and_small_plant_on_a_desk_in_a_modern_workspace_during_daylight_hours.jpg` | `Shixart1985` | **CC BY 2.0** | Credit creator & link source | Downloaded 1280px Commons thumbnail |
| `assets/images/laptops/macbook-pro-16-m4pro.jpg` | Apple MacBook Pro 16" (M4 Pro) | `https://commons.wikimedia.org/wiki/File:MacBook_Pro_(16-inch,_M4_Pro,_Silver).jpg` | `AzureSaturn` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail |
| `assets/images/laptops/asus-tuf-gaming.jpg` | ASUS TUF Gaming Pro (RTX 4060) | `https://commons.wikimedia.org/wiki/File:ASUS_TUF_Gaming_5_Pro_Laptop.jpg` | `HuangWending18072009` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail |
| `assets/images/laptops/thinkpad-t14.jpg` | Lenovo ThinkPad T14 | `https://commons.wikimedia.org/wiki/File:ThinkPad_T14.jpg` | `Edvard10` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail |
| `assets/images/laptops/dell-xps-13-2018.jpg` | Dell XPS 13 (9370) | `https://commons.wikimedia.org/wiki/File:Dell_XPS_13_(2018)_(41250716281).jpg` | `Tinh tế Photo` | **CC0 1.0** | None required (Public Domain) | Downloaded 960px Commons thumbnail |
| `assets/images/laptops/acer-aspire-vero.jpg` | Acer Aspire Vero (AV14-51) | `https://commons.wikimedia.org/wiki/File:Acer_Aspire_Vero_(05-01-2023).jpg` | `PaulGorduiz106` | **CC BY-SA 4.0** | Credit creator, source, and CC BY-SA 4.0 | Downloaded 960px Commons thumbnail |
| `assets/images/laptop-placeholder.svg` | Models without verified exact photo | Project-authored | LapCompare Team | **Project** | None | Original Neo-Brutalist SVG |
| `assets/images/categories/cat-*.svg` | All 6 Category Cards | Project-authored | LapCompare Team | **Project** | None | Original Neo-Brutalist SVGs |
