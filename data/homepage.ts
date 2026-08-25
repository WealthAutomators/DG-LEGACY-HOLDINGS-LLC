import {
  Feature,
  HeroSlide,
  PromoBanner,
} from "@/types";

export const announcementBar = "CURATED GOODS FOR MODERN LIVING";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "BUILT FOR\nEVERYDAY.",
    description:
      "Thoughtful products, useful upgrades and everyday discoveries for the way you live now.",
    ctaText: "EXPLORE THE COLLECTION",
    ctaLink: "/shop",
    secondaryCtaText: "SHOP NEW ARRIVALS",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const brandStatement = {
  heading: "EVERYDAY,\nCONSIDERED.",
  text: "A curated marketplace of useful products, thoughtful upgrades and unexpected finds designed to fit naturally into everyday life.",
};

export const featuredRooms = [
  {
    id: "home",
    title: "THE HOME",
    description: "Calm interiors and useful objects for daily rituals.",
    image: "/banners/featured.jpg",
    href: "/categories/home-kitchen",
  },
  {
    id: "workspace",
    title: "THE WORKSPACE",
    description: "Quiet tools that keep focus without the noise.",
    image: "/banners/about.jpg",
    href: "/categories/office-supplies",
  },
  {
    id: "weekend",
    title: "THE WEEKEND",
    description: "Light essentials for open air and slower days.",
    image: "/banners/promo-1.jpg",
    href: "/categories/outdoor",
  },
  {
    id: "journey",
    title: "THE JOURNEY",
    description: "Compact companions for trips near and far.",
    image: "/hero/hero-2.jpg",
    href: "/categories/travel",
  },
] as const;

export const features: Feature[] = [
  {
    id: "1",
    icon: "curated",
    title: "Curated Selection",
    description: "Products chosen for usefulness, design, and everyday fit.",
  },
  {
    id: "2",
    icon: "value",
    title: "Everyday Value",
    description: "Fair pricing on thoughtful upgrades you will actually use.",
  },
  {
    id: "3",
    icon: "reliable",
    title: "Reliable Shopping",
    description: "Clear policies, secure checkout, and responsive support.",
  },
  {
    id: "4",
    icon: "fresh",
    title: "Fresh Finds",
    description: "New arrivals selected regularly for modern living.",
  },
];

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const homepageDealsSlugs = [
  "bath-towel-set",
  "framed-digital-display",
  "stoneware-pour-over-set",
  "compression-packing-cubes",
  "linen-picnic-blanket",
  "desert-clay-mask-kit",
] as const;

export const homepageBestsellerSlugs = [
  "bath-towel-set",
  "coffee-grinder",
  "dog-bed",
  "brass-task-lamp",
  "structured-canvas-tote",
  "stoneware-pour-over-set",
  "walnut-chess-set",
  "framed-digital-display",
] as const;

export const homepageFeaturedSlugs = [
  "brass-task-lamp",
  "stoneware-pour-over-set",
  "linen-weighted-eye-mask",
  "structured-canvas-tote",
] as const;

export const homepageNewArrivalSlugs = [
  "framed-digital-display",
  "enameled-dutch-oven",
  "teak-bath-bench",
  "linen-desk-blotter",
  "solar-garden-lantern",
  "leather-passport-sleeve",
] as const;

export const legacyEdit = {
  featureSlug: "brass-task-lamp",
  lifestyleImage: "/hero/hero-3.jpg",
  supportingSlugs: ["stoneware-pour-over-set", "linen-weighted-eye-mask", "structured-canvas-tote"] as const,
};

export const limitedSelection = {
  label: "LIMITED SELECTION",
  productSlug: "framed-digital-display",
  description:
    "A quiet digital display for photos that belong on the shelf — not buried in a phone.",
  image: "/banners/promo-1.jpg",
};

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "SELECTED FOR NOW.",
  description:
    "A focused edit of products worth keeping around — available for a limited window.",
  buttonText: "Add to Cart",
  buttonLink: "/shop?sale=true",
  image: "/banners/promo-1.jpg",
};

export const aboutSection = {
  title: "WHY DG LEGACY?",
  description:
    "DG LEGACY HOLDINGS LLC brings together useful products across electronics, home, travel, wellness and more — curated for modern everyday living.",
  checklist: [
    "Curated selection across 12+ categories",
    "Everyday value without the noise",
    "Reliable shipping and clear policies",
    "Fresh finds selected for how you live now",
  ],
  buttonText: "Learn More About Us",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "THE LEGACY EDIT",
  description: "Products worth keeping around.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Electronics", slug: "electronics" },
  { label: "Home & Kitchen", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Wellness", slug: "health-wellness" },
];

export const newsletter = {
  title: "KEEP DISCOVERING.",
  description: "Fresh arrivals, useful finds and occasional offers, delivered without the noise.",
  placeholder: "Enter your email address",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];
