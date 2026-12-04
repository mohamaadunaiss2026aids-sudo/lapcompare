/**
 * LapCompare DOM Rendering Helpers (js/render.js)
 * Safe DOM element creation using document.createElement, DocumentFragment, and inline Lucide SVGs.
 */

const LUCIDE_PATHS = {
  laptop: [
    { tag: "path", d: "M20 16V7a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v9m16 0H4m16 0 1.28 2.55a1 1 0 0 1-.9 1.45H3.62a1 1 0 0 1-.9-1.45L4 16" }
  ],
  check: [
    { tag: "polyline", points: "20 6 9 17 4 12" }
  ],
  tag: [
    { tag: "path", d: "M12 2H2v10l9.29 9.29c.94.94 2.48.94 3.42 0l6.58-6.58c.94-.94.94-2.48 0-3.42L12 2Z" },
    { tag: "path", d: "M7 7h.01" }
  ],
  minus: [
    { tag: "line", x1: "5", y1: "12", x2: "19", y2: "12" }
  ],
  swap: [
    { tag: "path", d: "m16 3 4 4-4 4" },
    { tag: "path", d: "M20 7H4" },
    { tag: "path", d: "m8 21-4-4 4-4" },
    { tag: "path", d: "M4 17h16" }
  ],
  reset: [
    { tag: "path", d: "M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" },
    { tag: "path", d: "M3 3v5h5" }
  ],
  alert: [
    { tag: "path", d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" },
    { tag: "path", d: "M12 9v4" },
    { tag: "path", d: "M12 17h.01" }
  ],
  info: [
    { tag: "circle", cx: "12", cy: "12", r: "10" },
    { tag: "path", d: "M12 16v-4" },
    { tag: "path", d: "M12 8h.01" }
  ],
  chevronDown: [
    { tag: "path", d: "m6 9 6 6 6-6" }
  ],
  arrowRight: [
    { tag: "path", d: "M5 12h14" },
    { tag: "path", d: "m12 5 7 7-7 7" }
  ]
};

function createLucideIcon(name, size) {
  const iconSize = size || 16;
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("width", String(iconSize));
  svg.setAttribute("height", String(iconSize));
  svg.setAttribute("viewBox", "0 0 24 24");
  svg.setAttribute("fill", "none");
  svg.setAttribute("stroke", "currentColor");
  svg.setAttribute("stroke-width", "2.25");
  svg.setAttribute("stroke-linecap", "round");
  svg.setAttribute("stroke-linejoin", "round");
  svg.setAttribute("aria-hidden", "true");

  const shapes = LUCIDE_PATHS[name] || LUCIDE_PATHS.info;
  for (let i = 0; i < shapes.length; i++) {
    const shape = shapes[i];
    const node = document.createElementNS(svgNS, shape.tag);
    Object.keys(shape).forEach(function (attr) {
      if (attr !== "tag") {
        node.setAttribute(attr, shape[attr]);
      }
    });
    svg.appendChild(node);
  }
  return svg;
}

function createEl(tag, className, textContent) {
  const el = document.createElement(tag);
  if (className) {
    el.className = className;
  }
  if (textContent !== undefined && textContent !== null) {
    el.textContent = textContent;
  }
  return el;
}

function createMediaFrame(imageSrc, imageAlt, fallbackSrc) {
  const fallback = fallbackSrc || PLACEHOLDER_LAPTOP_IMAGE;
  const resolvedSrc = imageSrc || fallback;
  const isSvg = Boolean(resolvedSrc && resolvedSrc.toLowerCase().slice(-4) === ".svg");
  const frame = createEl("div", isSvg ? "media-frame is-svg" : "media-frame");
  const img = document.createElement("img");
  img.src = resolvedSrc;
  img.alt = imageAlt || "Laptop hardware preview";
  img.addEventListener("error", function handleImgError() {
    if (img.getAttribute("src") !== fallback) {
      img.src = fallback;
      frame.classList.toggle("is-svg", fallback.toLowerCase().slice(-4) === ".svg");
    }
  });
  frame.appendChild(img);
  return frame;
}

function renderProductCard(laptop, options) {
  const opts = options || {};
  const card = createEl("article", opts.stagger ? "product-card is-staggered" : "product-card");
  if (opts.stagger && typeof opts.index === "number") {
    card.style.setProperty("--stagger-index", String(opts.index));
  }

  const head = createEl("div", "product-card-head");
  head.appendChild(createEl("span", "tag-pill", getCategoryName(laptop.category)));
  head.appendChild(createEl("span", "brand-tag", laptop.brand));
  card.appendChild(head);

  const body = createEl("div", "product-card-body");
  body.appendChild(createMediaFrame(laptop.image, laptop.imageAlt));

  const title = createEl("h3", "product-title", laptop.model);
  const price = createEl("p", "product-price", formatDisplayText(laptop.priceDisplay));
  body.appendChild(title);
  body.appendChild(price);

  const specList = createEl("ul", "spec-mini-list");
  const miniSpecs = [
    ["CPU", laptop.processor],
    ["RAM", laptop.ramDisplay],
    ["Storage", laptop.storageDisplay],
    ["Weight", laptop.weightDisplay]
  ];
  for (let i = 0; i < miniSpecs.length; i++) {
    const li = document.createElement("li");
    li.appendChild(createEl("span", "spec-mini-key", miniSpecs[i][0]));
    li.appendChild(createEl("span", "spec-mini-val", formatDisplayText(miniSpecs[i][1])));
    specList.appendChild(li);
  }
  body.appendChild(specList);

  const actions = createEl("div", "card-actions");
  const detailsLink = createEl("a", "btn btn-secondary btn-sm", "View Details");
  detailsLink.href = "details.html?id=" + encodeURIComponent(laptop.id);

  const compareHref = opts.compareWithId
    ? "compare.html?a=" + encodeURIComponent(opts.compareWithId) + "&b=" + encodeURIComponent(laptop.id)
    : "compare.html?a=" + encodeURIComponent(laptop.id);
  const compareLink = createEl("a", "btn btn-primary btn-sm", opts.compareWithId ? "Compare Pair" : "Compare");
  compareLink.href = compareHref;

  actions.appendChild(detailsLink);
  actions.appendChild(compareLink);
  body.appendChild(actions);

  card.appendChild(body);
  return card;
}

function renderLaptopGrid(container, laptops, options) {
  container.textContent = "";
  const opts = options || {};

  if (!laptops || laptops.length === 0) {
    const empty = createEl("div", "empty-box");
    empty.appendChild(createLucideIcon("info", 28));
    empty.appendChild(createEl("h3", "product-title", "No matching laptops found"));
    empty.appendChild(createEl("p", "section-subtitle", "Try adjusting your search query, brand, price range, or category selection."));
    if (typeof opts.onReset === "function") {
      const resetBtn = createEl("button", "btn btn-primary btn-sm", "Reset Filters");
      resetBtn.type = "button";
      resetBtn.addEventListener("click", opts.onReset);
      empty.appendChild(resetBtn);
    }
    container.appendChild(empty);
    return;
  }

  const fragment = document.createDocumentFragment();
  for (let i = 0; i < laptops.length; i++) {
    fragment.appendChild(renderProductCard(laptops[i], {
      stagger: Boolean(opts.stagger),
      index: i,
      compareWithId: opts.compareWithId || null
    }));
  }
  container.appendChild(fragment);
}

function renderCategoryCards(container, activeCategoryId, onSelectCategory) {
  container.textContent = "";
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < CATEGORIES.length; i++) {
    const cat = CATEGORIES[i];
    const count = LAPTOPS.filter(function (item) {
      return item.category === cat.id;
    }).length;
    const isInteractiveButton = typeof onSelectCategory === "function";
    const card = isInteractiveButton
      ? createEl("button", activeCategoryId === cat.id ? "category-card is-selected" : "category-card")
      : createEl("a", "category-card");
    card.setAttribute("data-category", cat.id);

    if (isInteractiveButton) {
      card.type = "button";
      card.setAttribute("aria-pressed", activeCategoryId === cat.id ? "true" : "false");
      card.addEventListener("click", function () {
        onSelectCategory(cat.id);
      });
    } else {
      card.href = "categories.html?category=" + encodeURIComponent(cat.id);
    }

    const head = createEl("div", "category-card-head");
    head.appendChild(createEl("span", "category-card-title", cat.name));
    head.appendChild(createEl("span", "tag-pill mono", count + (count === 1 ? " model" : " models")));
    card.appendChild(head);

    const body = createEl("div", "category-card-body");
    body.appendChild(createMediaFrame(cat.image, cat.alt, cat.fallbackImage));
    body.appendChild(createEl("p", "category-desc", cat.description));
    card.appendChild(body);

    fragment.appendChild(card);
  }
  container.appendChild(fragment);
}

function renderPopularComparisons(container) {
  container.textContent = "";
  const fragment = document.createDocumentFragment();

  for (let i = 0; i < POPULAR_COMPARISONS.length; i++) {
    const pair = POPULAR_COMPARISONS[i];
    const laptopA = getLaptopById(pair.laptopAId);
    const laptopB = getLaptopById(pair.laptopBId);
    if (!laptopA || !laptopB) continue;

    const card = createEl("article", "pair-card");
    card.appendChild(createEl("span", "brand-tag", pair.title));

    const matchup = createEl("div", "pair-matchup");
    matchup.appendChild(createEl("span", "", laptopA.model));
    matchup.appendChild(createEl("span", "vs-pill-sm", "VS"));
    matchup.appendChild(createEl("span", "", laptopB.model));
    card.appendChild(matchup);

    card.appendChild(createEl("p", "category-desc", pair.subtitle));

    const link = createEl("a", "btn btn-primary btn-sm", "Compare This Pair ");
    link.href = "compare.html?a=" + encodeURIComponent(laptopA.id) + "&b=" + encodeURIComponent(laptopB.id);
    link.appendChild(createLucideIcon("arrowRight", 16));
    card.appendChild(link);

    fragment.appendChild(card);
  }
  container.appendChild(fragment);
}

function renderLaptopDetailsPage(container, laptop, relatedLaptops) {
  container.textContent = "";

  if (!laptop) {
    const alert = createEl("div", "status-banner is-error");
    alert.appendChild(createLucideIcon("alert", 20));
    const msgWrap = createEl("div", "");
    msgWrap.appendChild(createEl("h1", "section-title", "Laptop not found"));
    msgWrap.appendChild(createEl("p", "section-subtitle", "The requested laptop ID is missing or does not exist in our dataset."));
    const backBtn = createEl("a", "btn btn-primary btn-sm", "Browse All Laptops");
    backBtn.href = "index.html#discovery";
    backBtn.style.marginTop = "12px";
    msgWrap.appendChild(backBtn);
    alert.appendChild(msgWrap);
    container.appendChild(alert);
    return;
  }

  const breadcrumb = createEl("nav", "breadcrumb");
  breadcrumb.setAttribute("aria-label", "Breadcrumb");
  const homeCrumb = createEl("a", "", "Home");
  homeCrumb.href = "index.html";
  const catCrumb = createEl("a", "", getCategoryName(laptop.category));
  catCrumb.href = "categories.html?category=" + encodeURIComponent(laptop.category);
  const currentCrumb = createEl("span", "", laptop.model);
  currentCrumb.setAttribute("aria-current", "page");
  breadcrumb.appendChild(homeCrumb);
  breadcrumb.appendChild(createEl("span", "", "/"));
  breadcrumb.appendChild(catCrumb);
  breadcrumb.appendChild(createEl("span", "", "/"));
  breadcrumb.appendChild(currentCrumb);
  container.appendChild(breadcrumb);

  const hero = createEl("section", "details-hero");
  const mediaCol = createEl("div", "");
  const mainFrame = createMediaFrame(laptop.image, laptop.imageAlt);
  mediaCol.appendChild(mainFrame);

  if (!laptop.hasExactPhoto) {
    const captionNote = createEl("p", "spec-row-note", "Model-specific photograph unavailable; showing standard schematic placeholder.");
    captionNote.style.marginTop = "8px";
    mediaCol.appendChild(captionNote);
  }

  if (laptop.images && laptop.images.length > 1) {
    const thumbs = createEl("div", "gallery-thumbs");
    for (let i = 0; i < laptop.images.length; i++) {
      const thumbBtn = createEl("button", i === 0 ? "thumb-btn is-active" : "thumb-btn");
      thumbBtn.type = "button";
      thumbBtn.setAttribute("aria-label", "View angle " + (i + 1) + " of " + laptop.model);
      const tImg = document.createElement("img");
      tImg.src = laptop.images[i];
      tImg.alt = laptop.model + " angle " + (i + 1);
      thumbBtn.appendChild(tImg);
      thumbBtn.addEventListener("click", function () {
        mainFrame.querySelector("img").src = laptop.images[i];
        thumbs.querySelectorAll(".thumb-btn").forEach(function (b) { b.classList.remove("is-active"); });
        thumbBtn.classList.add("is-active");
      });
      thumbs.appendChild(thumbBtn);
    }
    mediaCol.appendChild(thumbs);
  }
  hero.appendChild(mediaCol);

  const infoCol = createEl("div", "");
  const tagsRow = createEl("div", "");
  tagsRow.style.display = "flex";
  tagsRow.style.gap = "8px";
  tagsRow.style.alignItems = "center";
  tagsRow.appendChild(createEl("span", "tag-pill", getCategoryName(laptop.category)));
  tagsRow.appendChild(createEl("span", "brand-tag", laptop.brand));
  infoCol.appendChild(tagsRow);

  infoCol.appendChild(createEl("h1", "details-title", laptop.model));
  infoCol.appendChild(createEl("p", "details-price", formatDisplayText(laptop.priceDisplay)));

  if (laptop.highlights && laptop.highlights.length > 0) {
    const ul = createEl("ul", "highlights-list");
    for (let i = 0; i < laptop.highlights.length; i++) {
      ul.appendChild(createEl("li", "", laptop.highlights[i]));
    }
    infoCol.appendChild(ul);
  }

  const ctaRow = createEl("div", "hero-actions");
  const addToCompareBtn = createEl("a", "btn btn-primary", "Add to Compare");
  addToCompareBtn.href = "compare.html?a=" + encodeURIComponent(laptop.id);
  const backLink = createEl("a", "btn btn-secondary", "Back to Catalogue");
  backLink.href = "index.html#discovery";
  ctaRow.appendChild(addToCompareBtn);
  ctaRow.appendChild(backLink);
  infoCol.appendChild(ctaRow);

  const quickSpecs = createEl("dl", "details-quick-specs");
  const quickItems = [
    ["RAM", laptop.ramDisplay, true],
    ["Storage", laptop.storageDisplay, true],
    ["Display", laptop.displaySizeDisplay, true],
    ["Weight", laptop.weightDisplay, true]
  ];
  for (let i = 0; i < quickItems.length; i++) {
    const item = createEl("div", "quick-spec-item");
    item.appendChild(createEl("dt", "quick-spec-label", quickItems[i][0]));
    item.appendChild(createEl("dd", quickItems[i][2] ? "quick-spec-val mono" : "quick-spec-val", formatDisplayText(quickItems[i][1])));
    quickSpecs.appendChild(item);
  }
  infoCol.appendChild(quickSpecs);

  hero.appendChild(infoCol);
  container.appendChild(hero);

  // Full Specifications Table (grouped)
  const specsSection = createEl("section", "");
  specsSection.appendChild(createEl("h2", "section-title", "Complete Specifications"));
  const specsCard = createEl("div", "specs-table-card");
  specsCard.style.marginTop = "14px";
  const table = createEl("table", "specs-table");
  const tbody = document.createElement("tbody");

  let lastDetailsGroup = null;
  for (let i = 0; i < SPEC_CONFIG.length; i++) {
    const spec = SPEC_CONFIG[i];
    const groupName = spec.group || "Specifications";
    if (groupName !== lastDetailsGroup) {
      lastDetailsGroup = groupName;
      const groupTr = createEl("tr", "spec-group-row");
      const groupTh = createEl("th", "", groupName);
      groupTh.colSpan = 2;
      groupTh.scope = "colgroup";
      groupTr.appendChild(groupTh);
      tbody.appendChild(groupTr);
    }

    const tr = document.createElement("tr");
    const th = createEl("th", "", spec.label);
    th.scope = "row";
    if (spec.note) {
      th.appendChild(createEl("span", "spec-row-note", spec.note));
    }
    const td = createEl("td", (spec.valueField || spec.numericDisplay) ? "mono" : "", formatDisplayText(laptop[spec.displayField]));
    tr.appendChild(th);
    tr.appendChild(td);
    tbody.appendChild(tr);
  }
  table.appendChild(tbody);
  specsCard.appendChild(table);
  specsSection.appendChild(specsCard);
  container.appendChild(specsSection);

  // Similar Laptops
  if (relatedLaptops && relatedLaptops.length > 0) {
    const relatedSection = createEl("section", "");
    const relHead = createEl("div", "section-header");
    relHead.appendChild(createEl("h2", "section-title", "Similar Laptops"));
    relatedSection.appendChild(relHead);
    const relGrid = createEl("div", "cards-grid");
    renderLaptopGrid(relGrid, relatedLaptops, { stagger: true, compareWithId: laptop.id });
    relatedSection.appendChild(relGrid);
    container.appendChild(relatedSection);
  }
}

function populateLaptopSelect(selectEl, laptops, placeholderText) {
  selectEl.textContent = "";
  const defaultOpt = document.createElement("option");
  defaultOpt.value = "";
  defaultOpt.textContent = placeholderText;
  selectEl.appendChild(defaultOpt);

  for (let i = 0; i < laptops.length; i++) {
    const opt = document.createElement("option");
    opt.value = laptops[i].id;
    opt.textContent = laptops[i].model + " (" + laptops[i].priceDisplay + ")";
    selectEl.appendChild(opt);
  }
}

function renderComparePreview(container, laptop) {
  container.textContent = "";
  if (!laptop) {
    const emptyFrame = createMediaFrame(PLACEHOLDER_LAPTOP_IMAGE, "No laptop selected");
    container.appendChild(emptyFrame);
    container.appendChild(createEl("p", "section-subtitle", "Choose a model above to preview specifications."));
    return;
  }

  container.appendChild(createMediaFrame(laptop.image, laptop.imageAlt));
  const meta = createEl("div", "preview-meta");
  const titleWrap = createEl("div", "");
  titleWrap.appendChild(createEl("span", "brand-tag", laptop.brand + " · " + getCategoryName(laptop.category)));
  titleWrap.appendChild(createEl("h2", "product-title", laptop.model));
  meta.appendChild(titleWrap);
  meta.appendChild(createEl("span", "product-price", formatDisplayText(laptop.priceDisplay)));
  container.appendChild(meta);

  const detailsLink = createEl("a", "btn btn-secondary btn-sm", "View Details");
  detailsLink.href = "details.html?id=" + encodeURIComponent(laptop.id);
  container.appendChild(detailsLink);
}

function renderValidationBanner(container, type, message) {
  container.textContent = "";
  if (!message) {
    container.hidden = true;
    return;
  }
  container.hidden = false;
  const banner = createEl("div", type === "error" ? "status-banner is-error" : "status-banner is-info");
  banner.appendChild(createLucideIcon(type === "error" ? "alert" : "info", 20));
  banner.appendChild(createEl("span", "", message));
  container.appendChild(banner);
}

function renderCompareSummary(container, laptopA, laptopB, summary, showDiffsOnly, onToggleDiffs) {
  container.textContent = "";
  container.hidden = false;

  const bar = createEl("div", "summary-bar");
  const metrics = createEl("div", "summary-metrics");

  const hwLeadA = createEl("span", summary.hardwareWinsA > 0 ? "summary-chip is-win" : "summary-chip");
  hwLeadA.appendChild(createLucideIcon(summary.hardwareWinsA > 0 ? "check" : "minus", 14));
  hwLeadA.appendChild(document.createTextNode(
    "Slot A (" + laptopA.model + ") Spec Leads: " + summary.hardwareWinsA + " / " + summary.comparableHardwareCount
  ));
  metrics.appendChild(hwLeadA);

  const hwLeadB = createEl("span", summary.hardwareWinsB > 0 ? "summary-chip is-win" : "summary-chip");
  hwLeadB.appendChild(createLucideIcon(summary.hardwareWinsB > 0 ? "check" : "minus", 14));
  hwLeadB.appendChild(document.createTextNode(
    "Slot B (" + laptopB.model + ") Spec Leads: " + summary.hardwareWinsB + " / " + summary.comparableHardwareCount
  ));
  metrics.appendChild(hwLeadB);

  const tiesChip = createEl("span", "summary-chip is-tie");
  tiesChip.appendChild(createLucideIcon("minus", 14));
  tiesChip.appendChild(document.createTextNode("Ties: " + summary.totalTies));
  metrics.appendChild(tiesChip);

  if (summary.costComparable) {
    const costChip = createEl("span", "summary-chip is-cost");
    costChip.appendChild(createLucideIcon("tag", 14));
    let costText = "Price: Tied";
    if (summary.costAdvantage === "A") {
      costText = "Cost Advantage: " + laptopA.model;
    } else if (summary.costAdvantage === "B") {
      costText = "Cost Advantage: " + laptopB.model;
    }
    costChip.appendChild(document.createTextNode(costText));
    metrics.appendChild(costChip);
  }

  bar.appendChild(metrics);

  // Uiverse empty-penguin-100 adapted toggle switch
  const switchLabel = createEl("label", "switch-control");
  const switchSpan = createEl("span", "brutal-switch");
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.id = "diffs-only-toggle";
  checkbox.checked = Boolean(showDiffsOnly);
  checkbox.addEventListener("change", function () {
    onToggleDiffs(checkbox.checked);
  });
  const slider = createEl("span", "brutal-slider");
  switchSpan.appendChild(checkbox);
  switchSpan.appendChild(slider);
  switchLabel.appendChild(switchSpan);
  switchLabel.appendChild(createEl("span", "", "Show Differences Only"));
  bar.appendChild(switchLabel);

  const noteText =
    "Comparable counts calculated dynamically (" + summary.totalComparableCount + " comparable specs: " +
    summary.comparableHardwareCount + " hardware + " + (summary.costComparable ? "1 price" : "0 price") +
    "). Processor, GPU Model, GPU Memory, Display Size, and Display Resolution remain informational" +
    (summary.nonComparableOrMissingCount > 0
      ? "; " + summary.nonComparableOrMissingCount + " row(s) excluded due to missing or non-comparable units."
      : ".");
  bar.appendChild(createEl("p", "summary-note", noteText));

  container.appendChild(bar);
}

function createBadgeForCell(status) {
  if (status === "win") {
    const b = createEl("span", "badge badge-win");
    b.appendChild(createLucideIcon("check", 13));
    b.appendChild(document.createTextNode("WIN"));
    return b;
  }
  if (status === "cost") {
    const b = createEl("span", "badge badge-cost");
    b.appendChild(createLucideIcon("tag", 13));
    b.appendChild(document.createTextNode("Cost Advantage"));
    return b;
  }
  if (status === "tie") {
    const b = createEl("span", "badge badge-tie");
    b.appendChild(createLucideIcon("minus", 13));
    b.appendChild(document.createTextNode("TIE"));
    return b;
  }
  return null;
}

function renderComparisonTable(container, laptopA, laptopB, comparisonResult, showDiffsOnly) {
  container.textContent = "";
  const visibleRows = showDiffsOnly
    ? comparisonResult.rows.filter(function (row) { return row.isDifferent; })
    : comparisonResult.rows;

  if (visibleRows.length === 0) {
    const empty = createEl("div", "empty-box");
    empty.appendChild(createEl("p", "product-title", "No specification differences found."));
    empty.appendChild(createEl("p", "section-subtitle", "Disable 'Show Differences Only' to inspect all rows."));
    container.appendChild(empty);
    return;
  }

  const cardWrap = createEl("div", "compare-table-card");
  const titleText = "Comparison: " + laptopA.model + " vs " + laptopB.model;
  cardWrap.appendChild(createEl("div", "compare-table-bar", titleText));

  const scrollWrap = createEl("div", "table-scroll");
  scrollWrap.setAttribute("role", "region");
  scrollWrap.setAttribute("aria-label", "Side-by-side laptop specification comparison");
  scrollWrap.tabIndex = 0;

  const table = createEl("table", "compare-table");
  table.appendChild(createEl("caption", "sr-only", titleText));

  const thead = document.createElement("thead");
  const headRow = document.createElement("tr");
  const thSpec = createEl("th", "", "Specification");
  thSpec.scope = "col";
  const thA = createEl("th", "", laptopA.model);
  thA.scope = "col";
  const thB = createEl("th", "", laptopB.model);
  thB.scope = "col";
  headRow.appendChild(thSpec);
  headRow.appendChild(thA);
  headRow.appendChild(thB);
  thead.appendChild(headRow);
  table.appendChild(thead);

  const tbody = document.createElement("tbody");
  let lastGroup = null;
  for (let i = 0; i < visibleRows.length; i++) {
    const row = visibleRows[i];
    const groupName = row.group || "Specifications";
    if (groupName !== lastGroup) {
      lastGroup = groupName;
      const groupTr = createEl("tr", "spec-group-row");
      const groupTh = createEl("th", "");
      groupTh.colSpan = 3;
      groupTh.scope = "colgroup";
      groupTh.appendChild(createEl("span", "spec-group-label", groupName));
      groupTr.appendChild(groupTh);
      tbody.appendChild(groupTr);
    }

    const tr = createEl("tr", row.isDifferent ? "is-diff" : "is-same");

    const rowHead = createEl("th", "", row.label);
    rowHead.scope = "row";
    if (row.note) {
      const noteText = row.status === "info" && row.isDifferent ? row.note + " · Differs" : row.note;
      rowHead.appendChild(createEl("span", "spec-row-note", noteText));
    } else if (row.status === "info") {
      rowHead.appendChild(createEl("span", "spec-row-note", row.isDifferent ? "Informational · Differs" : "Informational · Identical"));
    }
    tr.appendChild(rowHead);

    const useMono = row.mode !== "info" || row.numericDisplay;
    const tdA = createEl("td", useMono ? "mono" : "");
    const tdB = createEl("td", useMono ? "mono" : "");

    const wrapA = createEl("div", "cell-content");
    wrapA.appendChild(createEl("span", "", row.displayA));
    const wrapB = createEl("div", "cell-content");
    wrapB.appendChild(createEl("span", "", row.displayB));

    if (row.status === "win" && row.winner === "A") {
      tdA.classList.add("winner-cell");
      wrapA.appendChild(createBadgeForCell("win"));
    } else if (row.status === "win" && row.winner === "B") {
      tdB.classList.add("winner-cell");
      wrapB.appendChild(createBadgeForCell("win"));
    } else if (row.status === "cost" && row.winner === "A") {
      tdA.classList.add("cost-cell");
      wrapA.appendChild(createBadgeForCell("cost"));
    } else if (row.status === "cost" && row.winner === "B") {
      tdB.classList.add("cost-cell");
      wrapB.appendChild(createBadgeForCell("cost"));
    } else if (row.status === "tie") {
      tdA.classList.add("tie-cell");
      tdB.classList.add("tie-cell");
      wrapA.appendChild(createBadgeForCell("tie"));
      wrapB.appendChild(createBadgeForCell("tie"));
    }

    tdA.appendChild(wrapA);
    tdB.appendChild(wrapB);
    tr.appendChild(tdA);
    tr.appendChild(tdB);
    tbody.appendChild(tr);
  }

  table.appendChild(tbody);
  scrollWrap.appendChild(table);
  cardWrap.appendChild(scrollWrap);
  container.appendChild(cardWrap);
}
