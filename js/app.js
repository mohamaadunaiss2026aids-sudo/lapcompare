/**
 * LapCompare Application Controller (js/app.js)
 * Coordinates page initialization, URL query state, navigation drawer, and user events.
 */

function getQueryParam(name) {
  try {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  } catch (e) {
    return null;
  }
}

function updateQueryParamsSafely(paramsObj) {
  try {
    const url = new URL(window.location.href);
    Object.keys(paramsObj).forEach(function (key) {
      if (paramsObj[key]) {
        url.searchParams.set(key, paramsObj[key]);
      } else {
        url.searchParams.delete(key);
      }
    });
    window.history.replaceState({}, "", url.toString());
  } catch (e) {
    // Ignore on restricted file:// environments where replaceState may be blocked
  }
}

function initMobileNavigation() {
  const toggleBtn = document.getElementById("mobile-menu-toggle");
  const drawer = document.getElementById("mobile-nav");
  if (!toggleBtn || !drawer) return;

  function setDrawerState(open) {
    drawer.classList.toggle("is-open", open);
    toggleBtn.setAttribute("aria-expanded", open ? "true" : "false");
    toggleBtn.textContent = open ? "Close" : "Menu";
  }

  toggleBtn.addEventListener("click", function () {
    setDrawerState(!drawer.classList.contains("is-open"));
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && drawer.classList.contains("is-open")) {
      setDrawerState(false);
      toggleBtn.focus();
    }
  });
}

function populateBrandOptions(selectEl) {
  const brands = getUniqueBrands(LAPTOPS);
  for (let i = 0; i < brands.length; i++) {
    const opt = document.createElement("option");
    opt.value = brands[i];
    opt.textContent = brands[i];
    selectEl.appendChild(opt);
  }
}

/* --- PAGE 1: HOME + EXPLORE (index.html) --- */
function initHomePage() {
  const searchInput = document.getElementById("search-input");
  const brandSelect = document.getElementById("filter-brand");
  const priceSelect = document.getElementById("filter-price");
  const specSelect = document.getElementById("filter-spec");
  const sortSelect = document.getElementById("sort-by");
  const clearBtn = document.getElementById("clear-filters-btn");
  const countEl = document.getElementById("discovery-count");
  const discoveryGrid = document.getElementById("discovery-grid");
  const featuredGrid = document.getElementById("featured-grid");
  const categoryGrid = document.getElementById("home-categories-grid");
  const popularGrid = document.getElementById("popular-comparisons-grid");

  populateBrandOptions(brandSelect);

  function resetAllFilters() {
    const focusInsideGrid = discoveryGrid.contains(document.activeElement);
    searchInput.value = "";
    brandSelect.value = "all";
    priceSelect.value = "";
    specSelect.value = "all";
    sortSelect.value = "default";
    applyDiscoveryFilters(true);
    if (focusInsideGrid) {
      searchInput.focus();
    }
  }

  function applyDiscoveryFilters(allowStagger) {
    const specValue = specSelect.value;
    let minRam = null;
    let gpuType = "all";
    if (specValue === "ram-16") minRam = 16;
    if (specValue === "ram-24") minRam = 24;
    if (specValue === "gpu-dedicated") gpuType = "dedicated";
    if (specValue === "gpu-integrated") gpuType = "integrated";

    const results = filterAndSortLaptops(LAPTOPS, {
      search: searchInput.value,
      category: "all",
      brand: brandSelect.value,
      maxPrice: priceSelect.value,
      minRam: minRam,
      gpuType: gpuType,
      sortBy: sortSelect.value
    });

    countEl.textContent = "Showing " + results.length + " of " + LAPTOPS.length + " laptops";
    renderLaptopGrid(discoveryGrid, results, {
      stagger: allowStagger,
      onReset: resetAllFilters
    });
  }

  searchInput.addEventListener("input", function () { applyDiscoveryFilters(false); });
  brandSelect.addEventListener("change", function () { applyDiscoveryFilters(false); });
  priceSelect.addEventListener("change", function () { applyDiscoveryFilters(false); });
  specSelect.addEventListener("change", function () { applyDiscoveryFilters(false); });
  sortSelect.addEventListener("change", function () { applyDiscoveryFilters(false); });
  clearBtn.addEventListener("click", resetAllFilters);

  applyDiscoveryFilters(true);

  const featuredLaptops = LAPTOPS.filter(function (item) { return item.featured; });
  renderLaptopGrid(featuredGrid, featuredLaptops, { stagger: true });
  renderCategoryCards(categoryGrid, null, null);
  renderPopularComparisons(popularGrid);
}

/* --- PAGE 2: CATEGORIES (categories.html) --- */
function initCategoriesPage() {
  const categoriesGrid = document.getElementById("categories-selector-grid");
  const showAllBtn = document.getElementById("show-all-categories-btn");
  const activeHeading = document.getElementById("active-category-heading");
  const activeSubtitle = document.getElementById("active-category-subtitle");
  const brandSelect = document.getElementById("cat-filter-brand");
  const priceSelect = document.getElementById("cat-filter-price");
  const sortSelect = document.getElementById("cat-sort-by");
  const clearBtn = document.getElementById("cat-clear-btn");
  const countEl = document.getElementById("category-results-count");
  const gridEl = document.getElementById("category-laptops-grid");

  populateBrandOptions(brandSelect);

  const initialParam = getQueryParam("category");
  let activeCategory = getCategoryById(initialParam) ? initialParam : "all";

  function syncCategorySelectionUI() {
    const buttons = categoriesGrid.querySelectorAll("button[data-category]");
    for (let i = 0; i < buttons.length; i++) {
      const btn = buttons[i];
      const isSelected = btn.getAttribute("data-category") === activeCategory;
      btn.classList.toggle("is-selected", isSelected);
      btn.setAttribute("aria-pressed", isSelected ? "true" : "false");
    }
  }

  function resetCategoryFilters() {
    const focusInsideGrid = gridEl.contains(document.activeElement);
    activeCategory = "all";
    brandSelect.value = "all";
    priceSelect.value = "";
    sortSelect.value = "default";
    updateQueryParamsSafely({ category: "" });
    refreshView(true);
    if (focusInsideGrid) {
      brandSelect.focus();
    }
  }

  function handleSelectCategory(categoryId) {
    activeCategory = activeCategory === categoryId ? "all" : categoryId;
    updateQueryParamsSafely({ category: activeCategory === "all" ? "" : activeCategory });
    refreshView(true);
  }

  function refreshView(allowStagger) {
    if (categoriesGrid.children.length === 0) {
      renderCategoryCards(categoriesGrid, activeCategory, handleSelectCategory);
    } else {
      syncCategorySelectionUI();
    }

    if (activeCategory === "all") {
      activeHeading.textContent = "All Laptop Categories";
      if (activeSubtitle) {
        activeSubtitle.textContent = "Showing all 6 workload categories from the shared dataset.";
      }
      showAllBtn.classList.add("btn-primary");
      showAllBtn.classList.remove("btn-secondary");
      showAllBtn.setAttribute("aria-pressed", "true");
    } else {
      const cat = getCategoryById(activeCategory);
      activeHeading.textContent = "Category: " + getCategoryName(activeCategory);
      if (activeSubtitle && cat) {
        activeSubtitle.textContent = cat.description;
      }
      showAllBtn.classList.remove("btn-primary");
      showAllBtn.classList.add("btn-secondary");
      showAllBtn.setAttribute("aria-pressed", "false");
    }

    const results = filterAndSortLaptops(LAPTOPS, {
      category: activeCategory,
      brand: brandSelect.value,
      maxPrice: priceSelect.value,
      sortBy: sortSelect.value
    });

    countEl.textContent = "Showing " + results.length + " matching " + (results.length === 1 ? "laptop" : "laptops");
    renderLaptopGrid(gridEl, results, {
      stagger: allowStagger,
      onReset: resetCategoryFilters
    });
  }

  showAllBtn.addEventListener("click", function () {
    activeCategory = "all";
    updateQueryParamsSafely({ category: "" });
    refreshView(true);
  });
  brandSelect.addEventListener("change", function () { refreshView(false); });
  priceSelect.addEventListener("change", function () { refreshView(false); });
  sortSelect.addEventListener("change", function () { refreshView(false); });
  clearBtn.addEventListener("click", resetCategoryFilters);

  refreshView(true);
}

/* --- PAGE 3: LAPTOP DETAILS (details.html) --- */
function initDetailsPage() {
  const root = document.getElementById("details-root");
  const laptopId = getQueryParam("id");
  const laptop = getLaptopById(laptopId);
  const related = laptop ? getSimilarLaptops(laptop, 3) : [];
  if (laptop) {
    document.title = laptop.model + " — LapCompare";
  }
  renderLaptopDetailsPage(root, laptop, related);
}

/* --- PAGE 4: COMPARE (compare.html) --- */
function initComparePage() {
  const selectA = document.getElementById("laptop-a");
  const selectB = document.getElementById("laptop-b");
  const previewA = document.getElementById("preview-a");
  const previewB = document.getElementById("preview-b");
  const swapBtn = document.getElementById("swap-btn");
  const resetBtn = document.getElementById("reset-compare-btn");
  const statusContainer = document.getElementById("compare-status");
  const summaryContainer = document.getElementById("compare-summary");
  const tableContainer = document.getElementById("compare-table-container");

  populateLaptopSelect(selectA, LAPTOPS, "-- Select Laptop A --");
  populateLaptopSelect(selectB, LAPTOPS, "-- Select Laptop B --");

  let showDiffsOnly = false;

  const paramA = getQueryParam("a");
  const paramB = getQueryParam("b");
  if (paramA && getLaptopById(paramA)) {
    selectA.value = paramA;
  }
  if (paramB && getLaptopById(paramB)) {
    selectB.value = paramB;
  }

  function syncComparison() {
    const idA = selectA.value;
    const idB = selectB.value;
    const laptopA = getLaptopById(idA);
    const laptopB = getLaptopById(idB);

    renderComparePreview(previewA, laptopA);
    renderComparePreview(previewB, laptopB);
    const cardA = selectA.closest(".window-card");
    const cardB = selectB.closest(".window-card");
    if (cardA) cardA.classList.toggle("is-populated", Boolean(laptopA));
    if (cardB) cardB.classList.toggle("is-populated", Boolean(laptopB));
    updateQueryParamsSafely({ a: laptopA ? laptopA.id : "", b: laptopB ? laptopB.id : "" });

    swapBtn.disabled = !laptopA && !laptopB;
    resetBtn.disabled = !laptopA && !laptopB && !showDiffsOnly;

    if (!laptopA || !laptopB) {
      summaryContainer.hidden = true;
      summaryContainer.textContent = "";
      tableContainer.textContent = "";
      const prompt = !laptopA && !laptopB
        ? "Select two laptop models above to generate a side-by-side specification comparison."
        : "Select a second laptop model to complete the comparison.";
      renderValidationBanner(statusContainer, "info", prompt);
      return;
    }

    if (laptopA.id === laptopB.id) {
      summaryContainer.hidden = true;
      summaryContainer.textContent = "";
      tableContainer.textContent = "";
      renderValidationBanner(statusContainer, "error", "Please select two different laptop models to compare.");
      return;
    }

    renderValidationBanner(statusContainer, "info", "");
    const comparisonResult = compareLaptops(laptopA, laptopB);

    renderCompareSummary(
      summaryContainer,
      laptopA,
      laptopB,
      comparisonResult.summary,
      showDiffsOnly,
      function handleToggleDiffs(checked) {
        showDiffsOnly = checked;
        renderComparisonTable(tableContainer, laptopA, laptopB, comparisonResult, showDiffsOnly);
      }
    );

    renderComparisonTable(tableContainer, laptopA, laptopB, comparisonResult, showDiffsOnly);
  }

  selectA.addEventListener("change", syncComparison);
  selectB.addEventListener("change", syncComparison);

  swapBtn.addEventListener("click", function () {
    const temp = selectA.value;
    selectA.value = selectB.value;
    selectB.value = temp;
    syncComparison();
  });

  resetBtn.addEventListener("click", function () {
    selectA.value = "";
    selectB.value = "";
    showDiffsOnly = false;
    syncComparison();
  });

  syncComparison();
}

function initCursorInteractionSystem() {
  if (typeof window.matchMedia !== "function") return;

  const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
  const reducedMotionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");

  let enabled = false;
  let hasMoved = false;
  let targetX = window.innerWidth * 0.5;
  let targetY = window.innerHeight * 0.35;
  let currentX = targetX;
  let currentY = targetY;
  let rafId = null;
  let lastTime = 0;

  let activeBtn = null;
  let activeSurface = null;
  let pendingBtnEvent = null;
  let pendingSurfaceEvent = null;
  let componentRafId = null;

  function clamp(val, min, max) {
    return Math.max(min, Math.min(max, val));
  }

  function resetElementVars(el) {
    if (!el || !el.style) return;
    el.style.removeProperty("--btn-pull-x");
    el.style.removeProperty("--btn-pull-y");
    el.style.removeProperty("--card-img-x");
    el.style.removeProperty("--card-img-y");
    el.style.removeProperty("--hero-shift-x");
    el.style.removeProperty("--hero-shift-y");
  }

  function applyGlobalVars(x, y) {
    const vw = Math.max(window.innerWidth, 1);
    const vh = Math.max(window.innerHeight, 1);
    const nx = clamp((x / vw - 0.5) * 2, -1, 1);
    const ny = clamp((y / vh - 0.5) * 2, -1, 1);

    document.body.style.setProperty("--pointer-x", x.toFixed(1) + "px");
    document.body.style.setProperty("--pointer-y", y.toFixed(1) + "px");
    document.body.style.setProperty("--grid-shift-x", (-nx * 5).toFixed(2) + "px");
    document.body.style.setProperty("--grid-shift-y", (-ny * 5).toFixed(2) + "px");
  }

  function stopGlobalLoop() {
    if (rafId !== null) {
      window.cancelAnimationFrame(rafId);
      rafId = null;
    }
    lastTime = 0;
  }

  function tickGlobal(now) {
    if (!enabled) {
      stopGlobalLoop();
      return;
    }
    if (!lastTime) lastTime = now;
    const dt = Math.min((now - lastTime) / 1000, 0.05);
    lastTime = now;

    const alpha = 1 - Math.exp(-12 * dt);
    currentX += (targetX - currentX) * alpha;
    currentY += (targetY - currentY) * alpha;

    const dx = targetX - currentX;
    const dy = targetY - currentY;
    if (Math.abs(dx) < 0.35 && Math.abs(dy) < 0.35) {
      currentX = targetX;
      currentY = targetY;
      applyGlobalVars(currentX, currentY);
      rafId = null;
      lastTime = 0;
      return;
    }

    applyGlobalVars(currentX, currentY);
    rafId = window.requestAnimationFrame(tickGlobal);
  }

  function startGlobalLoop() {
    if (rafId === null && enabled) {
      rafId = window.requestAnimationFrame(tickGlobal);
    }
  }

  function flushComponentUpdates() {
    componentRafId = null;
    if (!enabled) return;

    if (pendingBtnEvent && activeBtn && activeBtn.isConnected) {
      const rect = activeBtn.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = clamp(((pendingBtnEvent.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
        const ny = clamp(((pendingBtnEvent.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
        activeBtn.style.setProperty("--btn-pull-x", (nx * 3.5).toFixed(2) + "px");
        activeBtn.style.setProperty("--btn-pull-y", (ny * 2.5).toFixed(2) + "px");
      }
    }
    pendingBtnEvent = null;

    if (pendingSurfaceEvent && activeSurface && activeSurface.isConnected) {
      const rect = activeSurface.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        const nx = clamp(((pendingSurfaceEvent.clientX - rect.left) / rect.width - 0.5) * 2, -1, 1);
        const ny = clamp(((pendingSurfaceEvent.clientY - rect.top) / rect.height - 0.5) * 2, -1, 1);
        if (activeSurface.classList.contains("hero-frame")) {
          activeSurface.style.setProperty("--hero-shift-x", (-nx * 5).toFixed(2) + "px");
          activeSurface.style.setProperty("--hero-shift-y", (-ny * 3).toFixed(2) + "px");
        } else {
          activeSurface.style.setProperty("--card-img-x", (nx * 3.5).toFixed(2) + "px");
          activeSurface.style.setProperty("--card-img-y", (ny * 2.5).toFixed(2) + "px");
        }
      }
    }
    pendingSurfaceEvent = null;
  }

  function onPointerMove(e) {
    if (!enabled) return;
    if (e.pointerType === "touch") return;

    targetX = e.clientX;
    targetY = e.clientY;
    if (!hasMoved) {
      hasMoved = true;
      currentX = targetX;
      currentY = targetY;
      applyGlobalVars(currentX, currentY);
    }
    document.body.classList.add("has-pointer-active");
    startGlobalLoop();

    const target = e.target && e.target.closest ? e.target : null;
    const btn = target ? target.closest(".btn-primary:not(:disabled)") : null;
    const surface = target ? target.closest(".product-card, .category-card, .hero-frame") : null;

    if (activeBtn && activeBtn !== btn) {
      resetElementVars(activeBtn);
    }
    activeBtn = btn;
    pendingBtnEvent = btn ? { clientX: e.clientX, clientY: e.clientY } : null;

    if (activeSurface && activeSurface !== surface) {
      resetElementVars(activeSurface);
    }
    activeSurface = surface;
    pendingSurfaceEvent = surface ? { clientX: e.clientX, clientY: e.clientY } : null;

    if ((pendingBtnEvent || pendingSurfaceEvent) && componentRafId === null) {
      componentRafId = window.requestAnimationFrame(flushComponentUpdates);
    }
  }

  function onPointerOut(e) {
    const target = e.target && e.target.closest ? e.target : null;
    if (!target) return;

    const btn = target.closest(".btn-primary");
    if (btn && (!e.relatedTarget || !btn.contains(e.relatedTarget))) {
      resetElementVars(btn);
      if (activeBtn === btn) activeBtn = null;
    }

    const surface = target.closest(".product-card, .category-card, .hero-frame");
    if (surface && (!e.relatedTarget || !surface.contains(e.relatedTarget))) {
      resetElementVars(surface);
      if (activeSurface === surface) activeSurface = null;
    }
  }

  function settleToIdle() {
    document.body.classList.remove("has-pointer-active");
    if (activeBtn) resetElementVars(activeBtn);
    if (activeSurface) resetElementVars(activeSurface);
    activeBtn = null;
    activeSurface = null;
    pendingBtnEvent = null;
    pendingSurfaceEvent = null;
    targetX = window.innerWidth * 0.5;
    targetY = window.innerHeight * 0.5;
    if (enabled) startGlobalLoop();
  }

  function teardownPointerState() {
    stopGlobalLoop();
    if (componentRafId !== null) {
      window.cancelAnimationFrame(componentRafId);
      componentRafId = null;
    }
    hasMoved = false;
    document.body.classList.remove("has-pointer-active");
    document.body.style.removeProperty("--pointer-x");
    document.body.style.removeProperty("--pointer-y");
    document.body.style.removeProperty("--grid-shift-x");
    document.body.style.removeProperty("--grid-shift-y");
    if (activeBtn) resetElementVars(activeBtn);
    if (activeSurface) resetElementVars(activeSurface);
    activeBtn = null;
    activeSurface = null;
  }

  function syncActivation() {
    const shouldEnable = finePointerQuery.matches && !reducedMotionQuery.matches;
    if (shouldEnable === enabled) return;
    enabled = shouldEnable;
    if (!enabled) {
      teardownPointerState();
    }
  }

  window.addEventListener("pointermove", onPointerMove, { passive: true });
  document.addEventListener("pointerout", onPointerOut, { passive: true });
  document.documentElement.addEventListener("pointerleave", settleToIdle, { passive: true });
  window.addEventListener("blur", settleToIdle, { passive: true });

  if (typeof finePointerQuery.addEventListener === "function") {
    finePointerQuery.addEventListener("change", syncActivation);
    reducedMotionQuery.addEventListener("change", syncActivation);
  }
  syncActivation();
}

document.addEventListener("DOMContentLoaded", function () {
  initMobileNavigation();
  initCursorInteractionSystem();
  const page = document.body.getAttribute("data-page");
  if (page === "home") {
    initHomePage();
  } else if (page === "categories") {
    initCategoriesPage();
  } else if (page === "details") {
    initDetailsPage();
  } else if (page === "compare") {
    initComparePage();
  }
});
