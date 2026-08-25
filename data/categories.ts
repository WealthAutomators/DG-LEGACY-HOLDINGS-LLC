import { Category } from "@/types";

export const categories: Category[] = [
  {
    id: "1",
    slug: "electronics",
    name: "Electronics",
    image: "/categories/electronics.jpg",
    description: "Thoughtful tech for everyday living spaces.",
    productCount: 2,
  },
  {
    id: "2",
    slug: "home-kitchen",
    name: "Home & Kitchen",
    image: "/categories/home-kitchen.jpg",
    description: "Useful upgrades for the table, counter, and pantry.",
    productCount: 3,
  },
  {
    id: "3",
    slug: "bathroom",
    name: "Bathroom",
    image: "/categories/bathroom.jpg",
    description: "Refined essentials for calm morning and evening rituals.",
    productCount: 2,
  },
  {
    id: "4",
    slug: "beauty",
    name: "Beauty",
    image: "/categories/beauty.jpg",
    description: "Skincare and personal care selected for daily use.",
    productCount: 2,
  },
  {
    id: "5",
    slug: "office-supplies",
    name: "Workspace",
    image: "/categories/office-supplies.jpg",
    description: "Clean desk tools that keep focus without the clutter.",
    productCount: 2,
  },
  {
    id: "6",
    slug: "baby-products",
    name: "Family",
    image: "/categories/baby-products.jpg",
    description: "Thoughtful finds for home life with little ones.",
    productCount: 2,
  },
  {
    id: "7",
    slug: "sports-outdoors",
    name: "Sports",
    image: "/categories/sports-outdoors.jpg",
    description: "Gear for movement, practice, and recovery.",
    productCount: 2,
  },
  {
    id: "8",
    slug: "outdoor",
    name: "Outdoor",
    image: "/categories/outdoor.jpg",
    description: "Light essentials for patios, parks, and open air.",
    productCount: 3,
  },
  {
    id: "9",
    slug: "travel",
    name: "Travel",
    image: "/categories/travel.jpg",
    description: "Compact companions for short trips and longer journeys.",
    productCount: 2,
  },
  {
    id: "10",
    slug: "pet-supplies",
    name: "Pets",
    image: "/categories/pet-supplies.jpg",
    description: "Comfort and care products for animals at home.",
    productCount: 2,
  },
  {
    id: "11",
    slug: "toys-games",
    name: "Toys & Games",
    image: "/categories/toys-games.jpg",
    description: "Playful pieces for kids, tables, and quiet evenings.",
    productCount: 2,
  },
  {
    id: "12",
    slug: "health-wellness",
    name: "Wellness",
    image: "/categories/health-wellness.jpg",
    description: "Simple tools that support rest and recovery.",
    productCount: 2,
  },
];

export function getCategoryBySlug(slug: string): Category | undefined {
  return categories.find((c) => c.slug === slug);
}
