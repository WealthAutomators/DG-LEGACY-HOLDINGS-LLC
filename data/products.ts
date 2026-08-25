import { Product } from "@/types";

export const products: Product[] = [
  {
    id: "p1",
    slug: "framed-digital-display",
    name: "Framed Digital Display",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/framed-digital-display-1.jpg", "/products/framed-digital-display-2.jpg"],
    description:
      "A gallery-quiet digital frame in warm wood, sized for a shelf or mantel. Rotate favorite stills without the glow of a phone or tablet.",
    features: ["10-inch IPS panel", "Matte anti-glare glass", "Wi-Fi photo sync", "Auto brightness"],
    specifications: { Display: "10\" IPS", Resolution: "1280×800", Frame: "Walnut veneer", Storage: "16GB" },
    price: 119.99,
    salePrice: 99.99,
    rating: 4.8,
    reviews: 214,
    stock: 48,
    badge: "Sale",
    featured: true,
    bestseller: true,
    newArrival: true,
    sku: "DGL-EL-001",
  },
  {
    id: "p2",
    slug: "ceramic-wireless-charger",
    name: "Ceramic Wireless Charger",
    category: "Electronics",
    categorySlug: "electronics",
    images: ["/products/ceramic-wireless-charger-1.jpg", "/products/ceramic-wireless-charger-2.jpg"],
    description:
      "A stoneware charging pad with a soft matte glaze — built to sit on a nightstand like an object, not a gadget.",
    features: ["15W fast charge", "Ceramic glaze finish", "Overheat protection", "Non-slip felt base"],
    specifications: { Output: "15W Qi", Material: "Stoneware ceramic", Cable: "USB-C 1.2m", Color: "Sand" },
    price: 48.99,
    rating: 4.6,
    reviews: 156,
    stock: 72,
    sku: "DGL-EL-002",
  },
  {
    id: "p3",
    slug: "stoneware-pour-over-set",
    name: "Stoneware Pour-Over Set",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/stoneware-pour-over-set-1.jpg", "/products/stoneware-pour-over-set-2.jpg"],
    description:
      "Hand-thrown dripper and carafe in a single glaze family. Designed for a measured morning pour without plastic clutter.",
    features: ["Dripper + 600ml carafe", "Spiral ribbed bed", "Heat-retaining stoneware", "Dishwasher safe"],
    specifications: { Capacity: "600ml", Material: "Stoneware", Pieces: "2", Color: "Fog Grey" },
    price: 64.99,
    salePrice: 52.99,
    rating: 4.9,
    reviews: 287,
    stock: 55,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "DGL-HK-001",
  },
  {
    id: "p4",
    slug: "enameled-dutch-oven",
    name: "Enameled Dutch Oven",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/enameled-dutch-oven-1.jpg", "/products/enameled-dutch-oven-2.jpg"],
    description:
      "A five-quart enameled cast-iron pot with a tight-fitting lid — built for slow braises, bread, and weeknight stews.",
    features: ["5-quart capacity", "Enameled cast iron", "Oven-safe to 500°F", "Self-basting lid"],
    specifications: { Capacity: "5 Qt", Material: "Enameled cast iron", Lid: "Self-basting", Color: "Slate" },
    price: 129.99,
    rating: 4.8,
    reviews: 192,
    stock: 34,
    newArrival: true,
    sku: "DGL-HK-002",
  },
  {
    id: "p5",
    slug: "coffee-grinder",
    name: "Burr Coffee Grinder",
    category: "Home & Kitchen",
    categorySlug: "home-kitchen",
    images: ["/products/coffee-grinder-1.jpg", "/products/coffee-grinder-2.jpg"],
    description:
      "Conical burr grinder with 18 grind settings for espresso to French press. Consistent grind size every time.",
    features: ["18 grind settings", "Conical burr design", "One-touch operation", "Removable hopper"],
    specifications: { Settings: "18 levels", Capacity: "8 oz beans", Power: "110W", Color: "Black" },
    price: 54.99,
    rating: 4.6,
    reviews: 189,
    stock: 55,
    featured: true,
    bestseller: true,
    sku: "DGL-HK-003",
  },
  {
    id: "p6",
    slug: "bath-towel-set",
    name: "Luxury Bath Towel Set",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/bath-towel-set-1.jpg", "/products/bath-towel-set-2.jpg"],
    description:
      "Six-piece premium cotton towel set including 2 bath towels, 2 hand towels, and 2 washcloths in soft neutral tones.",
    features: ["600 GSM cotton", "6-piece set", "Quick-drying weave", "Machine washable"],
    specifications: { Material: "100% Cotton", Weight: "600 GSM", Pieces: "6", Color: "Charcoal Grey" },
    price: 59.99,
    salePrice: 47.99,
    rating: 4.7,
    reviews: 298,
    stock: 90,
    badge: "Sale",
    featured: true,
    bestseller: true,
    sku: "DGL-BA-001",
  },
  {
    id: "p7",
    slug: "teak-bath-bench",
    name: "Teak Bath Bench",
    category: "Bathroom",
    categorySlug: "bathroom",
    images: ["/products/teak-bath-bench-1.jpg", "/products/teak-bath-bench-2.jpg"],
    description:
      "A low teak bench for the wet room — open slats for drainage, rounded edges, and a calm presence beside the tub.",
    features: ["Solid teak construction", "Slatted drainage top", "Water-resistant oil finish", "Floor-protecting feet"],
    specifications: { Material: "Teak", Dimensions: "24×14×18 in", Finish: "Natural oil", Weight: "12 lbs" },
    price: 89.99,
    rating: 4.7,
    reviews: 118,
    stock: 28,
    newArrival: true,
    sku: "DGL-BA-002",
  },
  {
    id: "p8",
    slug: "desert-clay-mask-kit",
    name: "Desert Clay Mask Kit",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/desert-clay-mask-kit-1.jpg", "/products/desert-clay-mask-kit-2.jpg"],
    description:
      "A three-step clay ritual with purifying mask, botanical toner, and a soft application brush — grounded and unfussy.",
    features: ["Rhassoul clay mask", "Botanical toner", "Soft application brush", "Fragrance-light formula"],
    specifications: { "Set Includes": "Mask + toner + brush", "Skin Type": "Combination/Oily", Volume: "Mask 2oz", "Cruelty Free": "Yes" },
    price: 38.99,
    salePrice: 29.99,
    rating: 4.6,
    reviews: 173,
    stock: 80,
    badge: "Sale",
    sku: "DGL-BT-001",
  },
  {
    id: "p9",
    slug: "silk-pillowcase-set",
    name: "Silk Pillowcase Set",
    category: "Beauty",
    categorySlug: "beauty",
    images: ["/products/silk-pillowcase-set-1.jpg", "/products/silk-pillowcase-set-2.jpg"],
    description:
      "Pair of mulberry silk pillowcases with a discreet envelope closure — cool against skin, quiet against hair.",
    features: ["22-momme mulberry silk", "Envelope closure", "Set of 2", "Machine washable on gentle"],
    specifications: { Material: "22mm Mulberry Silk", Size: "Standard", Pieces: "2", Color: "Ivory" },
    price: 54.99,
    rating: 4.8,
    reviews: 241,
    stock: 65,
    sku: "DGL-BT-002",
  },
  {
    id: "p10",
    slug: "brass-task-lamp",
    name: "Brass Task Lamp",
    category: "Workspace",
    categorySlug: "office-supplies",
    images: ["/products/brass-task-lamp-1.jpg", "/products/brass-task-lamp-2.jpg"],
    description:
      "An articulated desk lamp in brushed brass with a focused LED cone — precise light without a clinical look.",
    features: ["Articulated arm", "Warm LED bulb included", "Weighted brass base", "Dimmer switch"],
    specifications: { Finish: "Brushed brass", Bulb: "E26 LED included", Reach: "22 in", "Color Temp": "2700K" },
    price: 79.99,
    rating: 4.9,
    reviews: 206,
    stock: 42,
    featured: true,
    bestseller: true,
    sku: "DGL-OF-001",
  },
  {
    id: "p11",
    slug: "linen-desk-blotter",
    name: "Linen Desk Blotter",
    category: "Workspace",
    categorySlug: "office-supplies",
    images: ["/products/linen-desk-blotter-1.jpg", "/products/linen-desk-blotter-2.jpg"],
    description:
      "A wide linen writing pad with soft corners and a quiet texture — the surface your desk was missing.",
    features: ["Heavy linen weave", "Non-slip underside", "Corner-stitched edge", "Fits standard desk depth"],
    specifications: { Dimensions: "24×17 in", Material: "Linen + cork backing", Color: "Natural flax", Care: "Spot clean" },
    price: 42.99,
    rating: 4.5,
    reviews: 94,
    stock: 70,
    newArrival: true,
    sku: "DGL-OF-002",
  },
  {
    id: "p12",
    slug: "soft-plush-blanket",
    name: "Soft Plush Baby Blanket",
    category: "Family",
    categorySlug: "baby-products",
    images: ["/products/soft-plush-blanket-1.jpg", "/products/soft-plush-blanket-2.jpg"],
    description:
      "Ultra-soft microfleece baby blanket that's gentle on sensitive skin. Machine washable and hypoallergenic.",
    features: ["Ultra-soft microfleece", "Hypoallergenic", "Machine washable", "Generous 40×30 in size"],
    specifications: { Material: "Microfleece", Size: "40×30 in", Care: "Machine wash cold", Color: "Soft Pink" },
    price: 22.99,
    rating: 4.8,
    reviews: 198,
    stock: 110,
    sku: "DGL-BB-001",
  },
  {
    id: "p13",
    slug: "muslin-swaddle-trio",
    name: "Muslin Swaddle Trio",
    category: "Family",
    categorySlug: "baby-products",
    images: ["/products/muslin-swaddle-trio-1.jpg", "/products/muslin-swaddle-trio-2.jpg"],
    description:
      "Three breathable cotton muslin swaddles in quiet patterns — light enough for summer nights, soft enough for every day.",
    features: ["100% cotton muslin", "Set of 3", "Breathable weave", "Grows softer with washing"],
    specifications: { Material: "Cotton muslin", Size: "47×47 in", Pieces: "3", Color: "Neutral mix" },
    price: 34.99,
    rating: 4.7,
    reviews: 162,
    stock: 88,
    sku: "DGL-BB-002",
  },
  {
    id: "p14",
    slug: "cork-yoga-block-set",
    name: "Cork Yoga Block Set",
    category: "Sports",
    categorySlug: "sports-outdoors",
    images: ["/products/cork-yoga-block-set-1.jpg", "/products/cork-yoga-block-set-2.jpg"],
    description:
      "A pair of dense natural cork blocks with a stable grip — supportive without the bounce of foam.",
    features: ["Natural cork", "Set of 2", "Non-slip texture", "Moisture-resistant"],
    specifications: { Material: "Natural cork", Dimensions: "9×6×4 in", Pieces: "2", Weight: "1.8 lbs each" },
    price: 28.99,
    rating: 4.6,
    reviews: 134,
    stock: 95,
    sku: "DGL-SP-001",
  },
  {
    id: "p15",
    slug: "adjustable-jump-rope",
    name: "Adjustable Jump Rope",
    category: "Sports",
    categorySlug: "sports-outdoors",
    images: ["/products/adjustable-jump-rope-1.jpg", "/products/adjustable-jump-rope-2.jpg"],
    description:
      "A weighted PVC rope with machined aluminum handles — length adjusts cleanly for indoor and outdoor sessions.",
    features: ["Adjustable length", "Aluminum handles", "Smooth ball bearings", "Carry pouch included"],
    specifications: { Length: "Up to 10 ft", Handles: "Aluminum", Rope: "PVC coated", Color: "Black/Steel" },
    price: 24.99,
    rating: 4.5,
    reviews: 108,
    stock: 120,
    sku: "DGL-SP-002",
  },
  {
    id: "p16",
    slug: "solar-garden-lantern",
    name: "Solar Garden Lantern",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/solar-garden-lantern-1.jpg", "/products/solar-garden-lantern-2.jpg"],
    description:
      "A powder-coated metal lantern with warm solar light — hang from a branch or set along a path after dusk.",
    features: ["Solar-powered LED", "Warm white glow", "Weather-resistant finish", "Hang or tabletop"],
    specifications: { Power: "Solar panel", Runtime: "Up to 8 hrs", Material: "Powder-coated steel", Color: "Matte black" },
    price: 36.99,
    rating: 4.6,
    reviews: 147,
    stock: 60,
    newArrival: true,
    sku: "DGL-OD-001",
  },
  {
    id: "p17",
    slug: "linen-picnic-blanket",
    name: "Linen Picnic Blanket",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/linen-picnic-blanket-1.jpg", "/products/linen-picnic-blanket-2.jpg"],
    description:
      "A large washed-linen ground cloth with a water-resistant backing — folds into its own leather-strap roll.",
    features: ["Washed linen top", "Water-resistant backing", "Leather strap roll", "Machine washable cover"],
    specifications: { Size: "60×70 in", Material: "Linen + PE backing", Packed: "Roll with strap", Color: "Stone" },
    price: 68.99,
    salePrice: 54.99,
    rating: 4.7,
    reviews: 121,
    stock: 45,
    badge: "Sale",
    sku: "DGL-OD-002",
  },
  {
    id: "p18",
    slug: "structured-canvas-tote",
    name: "Structured Canvas Tote",
    category: "Outdoor",
    categorySlug: "outdoor",
    images: ["/products/structured-canvas-tote-1.jpg", "/products/structured-canvas-tote-2.jpg"],
    description:
      "A rigid-bottom canvas tote with leather handles and an interior pocket — market bag, day bag, everyday carry.",
    features: ["Heavy canvas body", "Leather handles", "Interior zip pocket", "Reinforced base"],
    specifications: { Material: "Canvas + leather", Dimensions: "16×13×6 in", Closure: "Open top", Color: "Natural/Tan" },
    price: 58.99,
    rating: 4.8,
    reviews: 265,
    stock: 52,
    featured: true,
    bestseller: true,
    sku: "DGL-OD-003",
  },
  {
    id: "p19",
    slug: "compression-packing-cubes",
    name: "Compression Packing Cubes",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/compression-packing-cubes-1.jpg", "/products/compression-packing-cubes-2.jpg"],
    description:
      "Four compression cubes in graduated sizes — zip flat to reclaim suitcase space without crushing fabrics.",
    features: ["Set of 4 sizes", "Dual-zip compression", "Mesh visibility panel", "Water-resistant fabric"],
    specifications: { Pieces: "4", Material: "Nylon ripstop", Compression: "Dual zipper", Color: "Charcoal" },
    price: 39.99,
    salePrice: 31.99,
    rating: 4.7,
    reviews: 198,
    stock: 85,
    badge: "Sale",
    sku: "DGL-TR-001",
  },
  {
    id: "p20",
    slug: "leather-passport-sleeve",
    name: "Leather Passport Sleeve",
    category: "Travel",
    categorySlug: "travel",
    images: ["/products/leather-passport-sleeve-1.jpg", "/products/leather-passport-sleeve-2.jpg"],
    description:
      "A slim full-grain sleeve for passport and boarding pass — stitched edges, no bulk, ready for the gate.",
    features: ["Full-grain leather", "Passport + card slots", "RFID lining", "Hand-finished edges"],
    specifications: { Material: "Full-grain leather", Slots: "Passport + 2 cards", RFID: "Yes", Color: "Cognac" },
    price: 44.99,
    rating: 4.8,
    reviews: 132,
    stock: 70,
    newArrival: true,
    sku: "DGL-TR-002",
  },
  {
    id: "p21",
    slug: "dog-bed",
    name: "Orthopedic Dog Bed",
    category: "Pets",
    categorySlug: "pet-supplies",
    images: ["/products/dog-bed-1.jpg", "/products/dog-bed-2.jpg"],
    description:
      "Memory foam dog bed with removable washable cover and non-slip base. Supports joints for dogs of all sizes.",
    features: ["Memory foam core", "Removable washable cover", "Non-slip bottom", "Water-resistant liner"],
    specifications: { Size: "Large (36×28 in)", Material: "Memory Foam", Cover: "Plush Polyester", Color: "Grey" },
    price: 64.99,
    rating: 4.9,
    reviews: 445,
    stock: 50,
    featured: true,
    bestseller: true,
    sku: "DGL-PT-001",
  },
  {
    id: "p22",
    slug: "elevated-ceramic-bowls",
    name: "Elevated Ceramic Bowls",
    category: "Pets",
    categorySlug: "pet-supplies",
    images: ["/products/elevated-ceramic-bowls-1.jpg", "/products/elevated-ceramic-bowls-2.jpg"],
    description:
      "A pair of glazed ceramic bowls on a low acacia stand — easier on necks, quieter than metal on tile.",
    features: ["Ceramic bowls ×2", "Acacia wood stand", "Non-slip feet", "Dishwasher-safe bowls"],
    specifications: { Capacity: "3 cups each", Material: "Ceramic + acacia", Height: "6 in", Color: "White/Natural" },
    price: 49.99,
    rating: 4.7,
    reviews: 176,
    stock: 58,
    sku: "DGL-PT-002",
  },
  {
    id: "p23",
    slug: "building-blocks-set",
    name: "Creative Building Blocks Set",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/building-blocks-set-1.jpg", "/products/building-blocks-set-2.jpg"],
    description:
      "150-piece colorful building blocks set that encourages creativity, fine motor skills, and imaginative play for ages 3+.",
    features: ["150 colorful pieces", "Multiple shapes & sizes", "Storage bucket included", "Non-toxic materials"],
    specifications: { Pieces: "150", "Age Range": "3+ years", Material: "ABS Plastic", Color: "Multi" },
    price: 29.99,
    rating: 4.6,
    reviews: 145,
    stock: 80,
    sku: "DGL-TG-001",
  },
  {
    id: "p24",
    slug: "walnut-chess-set",
    name: "Walnut Chess Set",
    category: "Toys & Games",
    categorySlug: "toys-games",
    images: ["/products/walnut-chess-set-1.jpg", "/products/walnut-chess-set-2.jpg"],
    description:
      "A weighted walnut-and-maple board with felted pieces — made for long games and a permanent place on the shelf.",
    features: ["Solid walnut & maple board", "Weighted pieces", "Felted bases", "Storage drawer"],
    specifications: { Board: "15×15 in", Material: "Walnut/Maple", Pieces: "32 weighted", "Age Range": "6+" },
    price: 89.99,
    rating: 4.9,
    reviews: 158,
    stock: 36,
    bestseller: true,
    sku: "DGL-TG-002",
  },
  {
    id: "p25",
    slug: "linen-weighted-eye-mask",
    name: "Linen Weighted Eye Mask",
    category: "Wellness",
    categorySlug: "health-wellness",
    images: ["/products/linen-weighted-eye-mask-1.jpg", "/products/linen-weighted-eye-mask-2.jpg"],
    description:
      "A gently weighted linen mask filled with flaxseed — cools in the fridge, warms in a low oven, rests without pressure.",
    features: ["Linen cover", "Flaxseed fill", "Removable washable sleeve", "Unheated or chilled use"],
    specifications: { Material: "Linen + flaxseed", Weight: "4 oz", Cover: "Removable", Color: "Natural" },
    price: 26.99,
    rating: 4.7,
    reviews: 203,
    stock: 100,
    featured: true,
    sku: "DGL-HW-001",
  },
  {
    id: "p26",
    slug: "acacia-massage-roller",
    name: "Acacia Massage Roller",
    category: "Wellness",
    categorySlug: "health-wellness",
    images: ["/products/acacia-massage-roller-1.jpg", "/products/acacia-massage-roller-2.jpg"],
    description:
      "A hand-turned acacia roller for calves, feet, and forearms — simple wood, no batteries, lasting grain.",
    features: ["Solid acacia wood", "Dual-axis rollers", "Natural oil finish", "Travel-friendly size"],
    specifications: { Material: "Acacia", Length: "8 in", Finish: "Food-safe oil", Weight: "10 oz" },
    price: 18.99,
    rating: 4.5,
    reviews: 89,
    stock: 115,
    sku: "DGL-HW-002",
  },
];

export function getProductBySlug(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}

export function getProductsByCategory(categorySlug: string): Product[] {
  return products.filter((p) => p.categorySlug === categorySlug);
}

export function getProductsBySlugs(slugs: readonly string[]): Product[] {
  return slugs
    .map((slug) => products.find((p) => p.slug === slug))
    .filter((p): p is Product => p !== undefined);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getBestsellerProducts(): Product[] {
  return products.filter((p) => p.bestseller);
}

export function getNewArrivals(): Product[] {
  return products.filter((p) => p.newArrival);
}

export function getDealProducts(): Product[] {
  return products.filter((p) => p.salePrice);
}

export function searchProducts(query: string): Product[] {
  const q = query.toLowerCase().trim();
  if (!q) return products;
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
}

export function getRelatedProducts(product: Product, limit = 8): Product[] {
  return products
    .filter((p) => p.categorySlug === product.categorySlug && p.id !== product.id)
    .slice(0, limit);
}

export function getEffectivePrice(product: Product): number {
  return product.salePrice ?? product.price;
}
