/**
 * LapCompare Comparison & Filtering Logic (js/compare.js)
 * Pure functions operating on js/data.js without DOM dependencies.
 */

function getLaptopById(laptopId) {
  if (!laptopId) return null;
  for (let i = 0; i < LAPTOPS.length; i++) {
    if (LAPTOPS[i].id === laptopId) {
      return LAPTOPS[i];
    }
  }
  return null;
}

function getCategoryById(categoryId) {
  for (let i = 0; i < CATEGORIES.length; i++) {
    if (CATEGORIES[i].id === categoryId) {
      return CATEGORIES[i];
    }
  }
  return null;
}

function getCategoryName(categoryId) {
  const category = getCategoryById(categoryId);
  return category ? category.name : "General";
}

function getUniqueBrands(laptops) {
  const brands = [];
  for (let i = 0; i < laptops.length; i++) {
    if (brands.indexOf(laptops[i].brand) === -1) {
      brands.push(laptops[i].brand);
    }
  }
  return brands.sort();
}

function formatDisplayText(value) {
  if (value === null || value === undefined || value === "") {
    return "N/A";
  }
  return String(value);
}

/**
 * Evaluates one specification row between laptopA and laptopB using explicit conditionals.
 */
function evaluateSpecRow(spec, laptopA, laptopB) {
  const displayA = formatDisplayText(laptopA[spec.displayField]);
  const displayB = formatDisplayText(laptopB[spec.displayField]);

  if (spec.mode === "info") {
    return {
      key: spec.key,
      label: spec.label,
      group: spec.group || "Specifications",
      mode: spec.mode,
      advantageKind: spec.advantageKind,
      numericDisplay: Boolean(spec.numericDisplay),
      displayA: displayA,
      displayB: displayB,
      status: "info",
      winner: null,
      note: spec.note || "",
      isDifferent: displayA !== displayB
    };
  }

  const valA = laptopA[spec.valueField];
  const valB = laptopB[spec.valueField];
  const validA = typeof valA === "number" && !Number.isNaN(valA);
  const validB = typeof valB === "number" && !Number.isNaN(valB);

  if (!validA || !validB) {
    return {
      key: spec.key,
      label: spec.label,
      group: spec.group || "Specifications",
      mode: spec.mode,
      advantageKind: spec.advantageKind,
      numericDisplay: Boolean(spec.numericDisplay),
      displayA: displayA,
      displayB: displayB,
      status: "unavailable",
      winner: null,
      note: "Missing specification; not scored",
      isDifferent: displayA !== displayB
    };
  }

  if (spec.requireMatchingUnit) {
    const unitA = laptopA[spec.unitField];
    const unitB = laptopB[spec.unitField];
    if (!unitA || !unitB || unitA !== unitB) {
      return {
        key: spec.key,
        label: spec.label,
        group: spec.group || "Specifications",
        mode: spec.mode,
        advantageKind: spec.advantageKind,
        numericDisplay: Boolean(spec.numericDisplay),
        displayA: displayA,
        displayB: displayB,
        status: "non-comparable",
        winner: null,
        note: "Not directly comparable (" + (unitA || "unknown") + " vs " + (unitB || "unknown") + ")",
        isDifferent: true
      };
    }
  }

  if (valA === valB) {
    return {
      key: spec.key,
      label: spec.label,
      group: spec.group || "Specifications",
      mode: spec.mode,
      advantageKind: spec.advantageKind,
      numericDisplay: Boolean(spec.numericDisplay),
      displayA: displayA,
      displayB: displayB,
      status: "tie",
      winner: "tie",
      note: "",
      isDifferent: false
    };
  }

  let winner = null;
  if (spec.mode === "higher") {
    winner = valA > valB ? "A" : "B";
  } else if (spec.mode === "lower") {
    winner = valA < valB ? "A" : "B";
  }

  const status = spec.advantageKind === "cost" ? "cost" : "win";

  return {
    key: spec.key,
    label: spec.label,
    group: spec.group || "Specifications",
    mode: spec.mode,
    advantageKind: spec.advantageKind,
    numericDisplay: Boolean(spec.numericDisplay),
    displayA: displayA,
    displayB: displayB,
    status: status,
    winner: winner,
    note: spec.advantageKind === "cost" ? "Lower price" : "",
    isDifferent: true
  };
}

/**
 * Compares two laptops across SPEC_CONFIG and calculates dynamic advantage tallies.
 * Never hardcodes spec counts, never computes a weighted overall score,
 * and separates Cost Advantage (price) from hardware/specification advantages.
 */
function compareLaptops(laptopA, laptopB) {
  const rows = [];
  let comparableHardwareCount = 0;
  let hardwareWinsA = 0;
  let hardwareWinsB = 0;
  let hardwareTies = 0;
  let costComparable = false;
  let costAdvantage = null;
  let totalComparableCount = 0;
  let totalTies = 0;
  let nonComparableOrMissingCount = 0;
  let informationalCount = 0;

  for (let i = 0; i < SPEC_CONFIG.length; i++) {
    const row = evaluateSpecRow(SPEC_CONFIG[i], laptopA, laptopB);
    rows.push(row);

    if (row.status === "info") {
      informationalCount += 1;
    } else if (row.status === "unavailable" || row.status === "non-comparable") {
      nonComparableOrMissingCount += 1;
    } else if (row.advantageKind === "hardware") {
      comparableHardwareCount += 1;
      totalComparableCount += 1;
      if (row.winner === "A") {
        hardwareWinsA += 1;
      } else if (row.winner === "B") {
        hardwareWinsB += 1;
      } else if (row.winner === "tie") {
        hardwareTies += 1;
        totalTies += 1;
      }
    } else if (row.advantageKind === "cost") {
      costComparable = true;
      totalComparableCount += 1;
      costAdvantage = row.winner;
      if (row.winner === "tie") {
        totalTies += 1;
      }
    }
  }

  return {
    rows: rows,
    summary: {
      comparableHardwareCount: comparableHardwareCount,
      hardwareWinsA: hardwareWinsA,
      hardwareWinsB: hardwareWinsB,
      hardwareTies: hardwareTies,
      costComparable: costComparable,
      costAdvantage: costAdvantage,
      totalComparableCount: totalComparableCount,
      totalTies: totalTies,
      nonComparableOrMissingCount: nonComparableOrMissingCount,
      informationalCount: informationalCount
    }
  };
}

/**
 * Filters and sorts laptops based on combined discovery or category criteria.
 */
function filterAndSortLaptops(laptops, criteria) {
  const search = (criteria.search || "").trim().toLowerCase();
  const category = criteria.category || "all";
  const brand = criteria.brand || "all";
  const maxPrice = criteria.maxPrice ? Number(criteria.maxPrice) : null;
  const minRam = criteria.minRam ? Number(criteria.minRam) : null;
  const gpuType = criteria.gpuType || "all";
  const sortBy = criteria.sortBy || "default";

  const filtered = laptops.filter(function (item) {
    if (category !== "all" && item.category !== category) {
      return false;
    }
    if (brand !== "all" && item.brand !== brand) {
      return false;
    }
    if (maxPrice !== null && !Number.isNaN(maxPrice) && item.price > maxPrice) {
      return false;
    }
    if (minRam !== null && !Number.isNaN(minRam) && item.ramGB < minRam) {
      return false;
    }
    if (gpuType === "dedicated" && (item.gpuMemoryGB === null || item.gpuMemoryGB <= 0)) {
      return false;
    }
    if (gpuType === "integrated" && item.gpuMemoryGB !== null && item.gpuMemoryGB > 0) {
      return false;
    }
    if (search !== "") {
      const haystack = [
        item.brand,
        item.model,
        item.processor,
        item.gpuModel,
        getCategoryName(item.category)
      ].join(" ").toLowerCase();
      if (haystack.indexOf(search) === -1) {
        return false;
      }
    }
    return true;
  });

  const sorted = filtered.slice();
  if (sortBy === "price-asc") {
    sorted.sort(function (a, b) { return a.price - b.price; });
  } else if (sortBy === "price-desc") {
    sorted.sort(function (a, b) { return b.price - a.price; });
  } else if (sortBy === "ram-desc") {
    sorted.sort(function (a, b) { return b.ramGB - a.ramGB || a.price - b.price; });
  } else if (sortBy === "weight-asc") {
    sorted.sort(function (a, b) { return a.weightKg - b.weightKg; });
  }
  return sorted;
}

function getSimilarLaptops(targetLaptop, limit) {
  const maxItems = limit || 3;
  const candidates = LAPTOPS.filter(function (item) {
    return item.id !== targetLaptop.id;
  });

  candidates.sort(function (a, b) {
    const aSameCat = a.category === targetLaptop.category ? 0 : 1;
    const bSameCat = b.category === targetLaptop.category ? 0 : 1;
    if (aSameCat !== bSameCat) {
      return aSameCat - bSameCat;
    }
    return Math.abs(a.price - targetLaptop.price) - Math.abs(b.price - targetLaptop.price);
  });

  return candidates.slice(0, maxItems);
}
