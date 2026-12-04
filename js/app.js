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

  toggleBtn.addEventListener("click", function () {
    const isOpen = drawer.classList.toggle("is-open");
    toggleBtn.setAttribute("aria-expanded", isOpen ? "true" : "false");
    toggleBtn.textContent = isOpen ? "Close" : "Menu";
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
    searchInput.value = "";
    brandSelect.value = "all";
    priceSelect.value = "";
    specSelect.value = "all";
    sortSelect.value = "default";
    applyDiscoveryFilters(true);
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
  const brandSelect = document.getElementById("cat-filter-brand");
  const priceSelect = document.getElementById("cat-filter-price");
  const sortSelect = document.getElementById("cat-sort-by");
  const clearBtn = document.getElementById("cat-clear-btn");
  const countEl = document.getElementById("category-results-count");
  const gridEl = document.getElementById("category-laptops-grid");

  populateBrandOptions(brandSelect);

  const initialParam = getQueryParam("category");
  let activeCategory = getCategoryById(initialParam) ? initialParam : "all";

  function resetCategoryFilters() {
    activeCategory = "all";
    brandSelect.value = "all";
    priceSelect.value = "";
    sortSelect.value = "default";
    updateQueryParamsSafely({ category: "" });
    refreshView(true);
  }

  function handleSelectCategory(categoryId) {
    activeCategory = activeCategory === categoryId ? "all" : categoryId;
    updateQueryParamsSafely({ category: activeCategory === "all" ? "" : activeCategory });
    refreshView(true);
  }

  function refreshView(allowStagger) {
    renderCategoryCards(categoriesGrid, activeCategory, handleSelectCategory);
    if (activeCategory === "all") {
      activeHeading.textContent = "All Laptop Categories";
      showAllBtn.classList.add("btn-primary");
      showAllBtn.classList.remove("btn-secondary");
    } else {
      activeHeading.textContent = "Category: " + getCategoryName(activeCategory);
      showAllBtn.classList.remove("btn-primary");
      showAllBtn.classList.add("btn-secondary");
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
    updateQueryParamsSafely({ a: laptopA ? laptopA.id : "", b: laptopB ? laptopB.id : "" });

    swapBtn.disabled = !laptopA && !laptopB;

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

document.addEventListener("DOMContentLoaded", function () {
  initMobileNavigation();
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
