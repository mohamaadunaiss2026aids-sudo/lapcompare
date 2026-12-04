/**
 * LapCompare Dataset & Configuration (js/data.js)
 * Single source of truth for categories, specification comparison rules,
 * popular comparison pairings, and laptop specifications.
 */

const PLACEHOLDER_LAPTOP_IMAGE = "assets/images/laptop-placeholder.svg";

const CATEGORIES = [
  {
    id: "gaming",
    name: "Gaming",
    description: "Dedicated graphics and high-refresh displays built for modern PC games.",
    image: "assets/images/categories/cat-gaming.svg",
    alt: "Neo-Brutalist technical illustration of a gaming laptop with cooling fan and RTX badge"
  },
  {
    id: "ultrabooks",
    name: "Ultrabooks",
    description: "Thin, lightweight clamshell laptops engineered for portability and battery efficiency.",
    image: "assets/images/categories/cat-ultrabooks.svg",
    alt: "Neo-Brutalist technical illustration showing an ultrabook thin side profile under 1.3 kg"
  },
  {
    id: "creator",
    name: "Creator & Workstation",
    description: "High-resolution displays and multi-core processors for editing, 3D, and design workflows.",
    image: "assets/images/categories/cat-creator.svg",
    alt: "Neo-Brutalist technical illustration of a creator workstation editing color timelines"
  },
  {
    id: "business",
    name: "Business",
    description: "Durable enterprise chassis with dependable keyboards and office-ready displays.",
    image: "assets/images/categories/cat-business.svg",
    alt: "Neo-Brutalist technical illustration of a dark business laptop with dashboard blocks"
  },
  {
    id: "everyday",
    name: "Everyday",
    description: "Balanced all-purpose laptops for web browsing, documents, and media streaming.",
    image: "assets/images/categories/cat-everyday.svg",
    alt: "Neo-Brutalist technical illustration of an everyday laptop displaying browser cards"
  },
  {
    id: "student",
    name: "Student",
    description: "Value-oriented portable machines suited for coursework, coding labs, and lectures.",
    image: "assets/images/categories/cat-student.svg",
    alt: "Neo-Brutalist technical illustration of a student notebook and compact study laptop"
  }
];

/**
 * Specification definitions control both Details display and Compare rules.
 * - mode: "higher" | "lower" | "info"
 * - advantageKind: "hardware" | "cost" | "none"
 */
const SPEC_CONFIG = [
  {
    key: "processor",
    label: "Processor",
    mode: "info",
    advantageKind: "none",
    displayField: "processor"
  },
  {
    key: "gpuModel",
    label: "GPU Model",
    mode: "info",
    advantageKind: "none",
    displayField: "gpuModel"
  },
  {
    key: "gpuMemory",
    label: "GPU Memory",
    mode: "info",
    advantageKind: "none",
    displayField: "gpuMemoryDisplay",
    note: "Capacity only; does not determine overall GPU speed"
  },
  {
    key: "ram",
    label: "RAM",
    mode: "higher",
    advantageKind: "hardware",
    valueField: "ramGB",
    displayField: "ramDisplay"
  },
  {
    key: "storage",
    label: "Storage",
    mode: "higher",
    advantageKind: "hardware",
    valueField: "storageGB",
    displayField: "storageDisplay"
  },
  {
    key: "displaySize",
    label: "Display Size",
    mode: "info",
    advantageKind: "none",
    displayField: "displaySizeDisplay"
  },
  {
    key: "displayResolution",
    label: "Display Resolution",
    mode: "info",
    advantageKind: "none",
    displayField: "displayResolutionDisplay"
  },
  {
    key: "battery",
    label: "Battery",
    mode: "higher",
    advantageKind: "hardware",
    valueField: "batteryValue",
    unitField: "batteryUnit",
    displayField: "batteryDisplay",
    requireMatchingUnit: true
  },
  {
    key: "weight",
    label: "Weight",
    mode: "lower",
    advantageKind: "hardware",
    valueField: "weightKg",
    displayField: "weightDisplay"
  },
  {
    key: "price",
    label: "Price",
    mode: "lower",
    advantageKind: "cost",
    valueField: "price",
    displayField: "priceDisplay"
  }
];

const POPULAR_COMPARISONS = [
  {
    id: "creator-showdown",
    title: "Creator Workstation Matchup",
    subtitle: "Apple Silicon unified memory vs. dedicated RTX Studio RAM",
    laptopAId: "apple-macbook-pro-16-m4pro",
    laptopBId: "msi-prestige-16-studio"
  },
  {
    id: "gaming-value",
    title: "Gaming Hardware Tiers",
    subtitle: "RTX 4060 1 TB build vs. Ryzen 7 RTX 4050 value chassis",
    laptopAId: "asus-tuf-gaming-rtx4060",
    laptopBId: "lenovo-loq-15-rtx4050"
  },
  {
    id: "ultrabook-vs-business",
    title: "Portability vs. Business Chassis",
    subtitle: "OLED thin-and-light ultrabook vs. enterprise ThinkPad T14",
    laptopAId: "asus-zenbook-14-oled",
    laptopBId: "lenovo-thinkpad-t14"
  },
  {
    id: "student-budget",
    title: "Student Value Pair",
    subtitle: "Recycled-chassis Core i5 vs. entry Core i3 study laptop",
    laptopAId: "acer-aspire-vero-14",
    laptopBId: "lenovo-ideapad-slim-3-student"
  }
];

const LAPTOPS = [
  {
    id: "apple-macbook-pro-16-m4pro",
    brand: "Apple",
    model: 'MacBook Pro 16" (M4 Pro)',
    category: "creator",
    featured: true,
    image: "assets/images/laptops/macbook-pro-16-m4pro.jpg",
    imageAlt: "Apple MacBook Pro 16-inch M4 Pro in silver open on a wooden display table",
    images: ["assets/images/laptops/macbook-pro-16-m4pro.jpg"],
    hasExactPhoto: true,
    processor: "Apple M4 Pro (14-core CPU)",
    gpuModel: "Apple M4 Pro 20-core Integrated GPU",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Unified Memory)",
    ramGB: 24,
    ramDisplay: "24 GB Unified Memory",
    storageGB: 512,
    storageDisplay: "512 GB NVMe SSD",
    displaySizeInches: 16.2,
    displaySizeDisplay: '16.2"',
    displayResolutionDisplay: "3456 × 2234 (Liquid Retina XDR)",
    batteryValue: 100,
    batteryUnit: "Wh",
    batteryDisplay: "100 Wh (Li-Po)",
    weightKg: 2.14,
    weightDisplay: "2.14 kg",
    price: 249900,
    priceDisplay: "₹2,49,900",
    highlights: [
      "24 GB unified memory shared across CPU and 20-core GPU",
      "16.2-inch Liquid Retina XDR panel (3456 × 2234)",
      "100 Wh internal battery capacity"
    ]
  },
  {
    id: "asus-tuf-gaming-rtx4060",
    brand: "ASUS",
    model: "ASUS TUF Gaming Pro (RTX 4060)",
    category: "gaming",
    featured: true,
    image: "assets/images/laptops/asus-tuf-gaming.jpg",
    imageAlt: "ASUS TUF Gaming white edition laptop showing highlighted WASD keys and RTX badge",
    images: ["assets/images/laptops/asus-tuf-gaming.jpg"],
    hasExactPhoto: true,
    processor: "Intel Core i7-13620H",
    gpuModel: "NVIDIA GeForce RTX 4060",
    gpuMemoryGB: 8,
    gpuMemoryDisplay: "8 GB GDDR6",
    ramGB: 16,
    ramDisplay: "16 GB DDR5",
    storageGB: 1024,
    storageDisplay: "1 TB PCIe 4.0 NVMe SSD",
    displaySizeInches: 15.6,
    displaySizeDisplay: '15.6"',
    displayResolutionDisplay: "1920 × 1080 (FHD 144Hz)",
    batteryValue: 90,
    batteryUnit: "Wh",
    batteryDisplay: "90 Wh (4-cell)",
    weightKg: 2.20,
    weightDisplay: "2.20 kg",
    price: 114990,
    priceDisplay: "₹1,14,990",
    highlights: [
      "NVIDIA GeForce RTX 4060 discrete graphics with 8 GB GDDR6",
      "1 TB PCIe 4.0 NVMe storage capacity",
      "90 Wh battery paired with 144Hz Full HD display"
    ]
  },
  {
    id: "lenovo-thinkpad-t14",
    brand: "Lenovo",
    model: "Lenovo ThinkPad T14",
    category: "business",
    featured: true,
    image: "assets/images/laptops/thinkpad-t14.jpg",
    imageAlt: "Lenovo ThinkPad T14 matte black business laptop showing TrackPoint keyboard",
    images: ["assets/images/laptops/thinkpad-t14.jpg"],
    hasExactPhoto: true,
    processor: "Intel Core i5-1335U",
    gpuModel: "Intel Iris Xe Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 16,
    ramDisplay: "16 GB DDR5",
    storageGB: 512,
    storageDisplay: "512 GB PCIe Gen4 SSD",
    displaySizeInches: 14.0,
    displaySizeDisplay: '14.0"',
    displayResolutionDisplay: "1920 × 1200 (WUXGA 16:10 IPS)",
    batteryValue: 52.5,
    batteryUnit: "Wh",
    batteryDisplay: "52.5 Wh",
    weightKg: 1.36,
    weightDisplay: "1.36 kg",
    price: 98500,
    priceDisplay: "₹98,500",
    highlights: [
      "1.36 kg lightweight business chassis with classic TrackPoint",
      "14.0-inch 16:10 WUXGA anti-glare IPS panel",
      "16 GB DDR5 memory and 512 GB Gen4 SSD"
    ]
  },
  {
    id: "dell-xps-13-9370",
    brand: "Dell",
    model: "Dell XPS 13 (9370)",
    category: "ultrabooks",
    featured: false,
    image: "assets/images/laptops/dell-xps-13-2018.jpg",
    imageAlt: "Dell XPS 13 carbon-fiber palm rest and thin aluminum lid edge",
    images: ["assets/images/laptops/dell-xps-13-2018.jpg"],
    hasExactPhoto: true,
    processor: "Intel Core i7-8550U",
    gpuModel: "Intel UHD Graphics 620",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 16,
    ramDisplay: "16 GB LPDDR3",
    storageGB: 512,
    storageDisplay: "512 GB PCIe NVMe SSD",
    displaySizeInches: 13.3,
    displaySizeDisplay: '13.3"',
    displayResolutionDisplay: "1920 × 1080 (FHD InfinityEdge)",
    batteryValue: 52,
    batteryUnit: "Wh",
    batteryDisplay: "52 Wh",
    weightKg: 1.21,
    weightDisplay: "1.21 kg",
    price: 84990,
    priceDisplay: "₹84,990",
    highlights: [
      "Ultra-compact 1.21 kg aluminum and carbon-fiber build",
      "13.3-inch Full HD InfinityEdge display",
      "16 GB memory paired with 512 GB NVMe SSD"
    ]
  },
  {
    id: "acer-aspire-vero-14",
    brand: "Acer",
    model: "Acer Aspire Vero (AV14-51)",
    category: "student",
    featured: false,
    image: "assets/images/laptops/acer-aspire-vero.jpg",
    imageAlt: "Acer Aspire Vero 14-inch laptop in Mariana Blue recycled chassis",
    images: ["assets/images/laptops/acer-aspire-vero.jpg"],
    hasExactPhoto: true,
    processor: "Intel Core i5-1235U",
    gpuModel: "Intel Iris Xe Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 8,
    ramDisplay: "8 GB LPDDR4X",
    storageGB: 512,
    storageDisplay: "512 GB M.2 NVMe SSD",
    displaySizeInches: 14.0,
    displaySizeDisplay: '14.0"',
    displayResolutionDisplay: "1920 × 1080 (FHD IPS)",
    batteryValue: 56,
    batteryUnit: "Wh",
    batteryDisplay: "56 Wh (3-cell)",
    weightKg: 1.50,
    weightDisplay: "1.50 kg",
    price: 52990,
    priceDisplay: "₹52,990",
    highlights: [
      "Post-consumer recycled chassis weighing 1.50 kg",
      "12th Gen Intel Core i5-1235U with 512 GB NVMe SSD",
      "56 Wh battery and 14.0-inch Full HD IPS screen"
    ]
  },
  {
    id: "lenovo-loq-15-rtx4050",
    brand: "Lenovo",
    model: "Lenovo LOQ 15 (RTX 4050)",
    category: "gaming",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for Lenovo LOQ 15 RTX 4050 gaming laptop",
    images: [],
    hasExactPhoto: false,
    processor: "AMD Ryzen 7 7840HS",
    gpuModel: "NVIDIA GeForce RTX 4050",
    gpuMemoryGB: 6,
    gpuMemoryDisplay: "6 GB GDDR6",
    ramGB: 16,
    ramDisplay: "16 GB DDR5",
    storageGB: 512,
    storageDisplay: "512 GB PCIe 4.0 SSD",
    displaySizeInches: 15.6,
    displaySizeDisplay: '15.6"',
    displayResolutionDisplay: "1920 × 1080 (FHD 144Hz)",
    batteryValue: 60,
    batteryUnit: "Wh",
    batteryDisplay: "60 Wh",
    weightKg: 2.40,
    weightDisplay: "2.40 kg",
    price: 79990,
    priceDisplay: "₹79,990",
    highlights: [
      "AMD Ryzen 7 7840HS paired with RTX 4050 (6 GB GDDR6)",
      "16 GB DDR5 RAM and 144Hz Full HD display",
      "Accessible entry price for discrete-GPU gaming"
    ]
  },
  {
    id: "asus-zenbook-14-oled",
    brand: "ASUS",
    model: "ASUS Zenbook 14 OLED (UX3405)",
    category: "ultrabooks",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for ASUS Zenbook 14 OLED ultrabook",
    images: [],
    hasExactPhoto: false,
    processor: "Intel Core Ultra 7 155H",
    gpuModel: "Intel Arc Integrated Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 16,
    ramDisplay: "16 GB LPDDR5X",
    storageGB: 1024,
    storageDisplay: "1 TB PCIe 4.0 SSD",
    displaySizeInches: 14.0,
    displaySizeDisplay: '14.0"',
    displayResolutionDisplay: "2880 × 1800 (2.8K OLED 120Hz)",
    batteryValue: 75,
    batteryUnit: "Wh",
    batteryDisplay: "75 Wh",
    weightKg: 1.20,
    weightDisplay: "1.20 kg",
    price: 94990,
    priceDisplay: "₹94,990",
    highlights: [
      "1.20 kg chassis housing a 75 Wh battery",
      "14.0-inch 2.8K 120Hz OLED display",
      "1 TB PCIe 4.0 SSD and 16 GB LPDDR5X memory"
    ]
  },
  {
    id: "msi-prestige-16-studio",
    brand: "MSI",
    model: "MSI Prestige 16 AI Studio",
    category: "creator",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for MSI Prestige 16 AI Studio creator laptop",
    images: [],
    hasExactPhoto: false,
    processor: "Intel Core Ultra 7 155H",
    gpuModel: "NVIDIA GeForce RTX 4060",
    gpuMemoryGB: 8,
    gpuMemoryDisplay: "8 GB GDDR6",
    ramGB: 32,
    ramDisplay: "32 GB LPDDR5",
    storageGB: 1024,
    storageDisplay: "1 TB NVMe SSD",
    displaySizeInches: 16.0,
    displaySizeDisplay: '16.0"',
    displayResolutionDisplay: "2560 × 1600 (QHD+ IPS)",
    batteryValue: 99.9,
    batteryUnit: "Wh",
    batteryDisplay: "99.9 Wh",
    weightKg: 1.60,
    weightDisplay: "1.60 kg",
    price: 139990,
    priceDisplay: "₹1,39,990",
    highlights: [
      "32 GB LPDDR5 memory for multi-track editing workloads",
      "99.9 Wh flight-max battery inside a 1.60 kg frame",
      "RTX 4060 discrete graphics and 1 TB NVMe SSD"
    ]
  },
  {
    id: "hp-elitebook-840-g10",
    brand: "HP",
    model: "HP EliteBook 840 G10",
    category: "business",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for HP EliteBook 840 G10 business laptop",
    images: [],
    hasExactPhoto: false,
    processor: "Intel Core i7-1355U",
    gpuModel: "Intel Iris Xe Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 16,
    ramDisplay: "16 GB DDR5",
    storageGB: 512,
    storageDisplay: "512 GB NVMe SSD",
    displaySizeInches: 14.0,
    displaySizeDisplay: '14.0"',
    displayResolutionDisplay: "1920 × 1200 (WUXGA Anti-Glare)",
    batteryValue: 11,
    batteryUnit: "hrs",
    batteryDisplay: "Up to 11 hrs (rated runtime)",
    weightKg: 1.38,
    weightDisplay: "1.38 kg",
    price: 109990,
    priceDisplay: "₹1,09,990",
    highlights: [
      "Enterprise 14-inch 16:10 anti-glare WUXGA panel",
      "16 GB DDR5 RAM and Intel Core i7-1355U",
      "Battery rated in runtime hours (not directly comparable to Wh)"
    ]
  },
  {
    id: "hp-pavilion-15-everyday",
    brand: "HP",
    model: "HP Pavilion 15 (Ryzen 5)",
    category: "everyday",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for HP Pavilion 15 Ryzen 5 laptop",
    images: [],
    hasExactPhoto: false,
    processor: "AMD Ryzen 5 7530U",
    gpuModel: "AMD Radeon Integrated Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 16,
    ramDisplay: "16 GB DDR4",
    storageGB: 512,
    storageDisplay: "512 GB NVMe SSD",
    displaySizeInches: 15.6,
    displaySizeDisplay: '15.6"',
    displayResolutionDisplay: "1920 × 1080 (FHD IPS)",
    batteryValue: 41,
    batteryUnit: "Wh",
    batteryDisplay: "41 Wh",
    weightKg: 1.75,
    weightDisplay: "1.75 kg",
    price: 59990,
    priceDisplay: "₹59,990",
    highlights: [
      "16 GB RAM and 512 GB NVMe SSD for smooth multitasking",
      "15.6-inch Full HD IPS screen at 1.75 kg",
      "Balanced everyday value under ₹60,000"
    ]
  },
  {
    id: "lenovo-ideapad-slim-3-student",
    brand: "Lenovo",
    model: "Lenovo IdeaPad Slim 3 (Core i3)",
    category: "student",
    featured: false,
    image: PLACEHOLDER_LAPTOP_IMAGE,
    imageAlt: "Technical schematic placeholder for Lenovo IdeaPad Slim 3 student laptop",
    images: [],
    hasExactPhoto: false,
    processor: "Intel Core i3-1315U",
    gpuModel: "Intel UHD Graphics",
    gpuMemoryGB: null,
    gpuMemoryDisplay: "Shared (Integrated)",
    ramGB: 8,
    ramDisplay: "8 GB LPDDR5",
    storageGB: 512,
    storageDisplay: "512 GB NVMe SSD",
    displaySizeInches: 15.6,
    displaySizeDisplay: '15.6"',
    displayResolutionDisplay: "1920 × 1080 (FHD Anti-Glare)",
    batteryValue: null,
    batteryUnit: null,
    batteryDisplay: null,
    weightKg: 1.62,
    weightDisplay: "1.62 kg",
    price: 44990,
    priceDisplay: "₹44,990",
    highlights: [
      "Budget-friendly 15.6-inch anti-glare display at 1.62 kg",
      "512 GB NVMe SSD and 8 GB LPDDR5 memory",
      "Battery Wh specification unavailable in dataset (shown as N/A)"
    ]
  }
];
