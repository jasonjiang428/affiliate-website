export interface Post {
  id: string;
  slug: string;
  title: string;
  summary: string;
  cover_image: string;
  category: string;
  read_minutes: number;
  content: string;
  featured: boolean;
  published_at: string;
}

export interface Product {
  id: string;
  post_id: string;
  name: string;
  image_url: string;
  description: string;
  price_range: string;
  rating: number;
  affiliate_note: string;
  position: number;
}

function art(label: string, bg: string, accent: string): string {
  const safe = label.replace(/&/g, "&amp;").replace(/</g, "&lt;");
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="750" viewBox="0 0 1200 750">
    <rect width="1200" height="750" fill="${bg}"/>
    <circle cx="960" cy="170" r="260" fill="${accent}" opacity="0.18"/>
    <circle cx="220" cy="620" r="220" fill="${accent}" opacity="0.12"/>
    <rect x="90" y="90" width="1020" height="570" rx="36" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="3"/>
    <text x="120" y="610" font-family="Georgia, serif" font-size="58" fill="#ffffff">${safe}</text>
  </svg>`;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const posts: Post[] = [
  {
    id: "post-1",
    slug: "budget-cleaning-tools",
    title: "The Budget Cleaning Tools We Actually Keep Using",
    summary: "You do not need a cabinet full of specialty cleaners. These simple, affordable basics handle almost every job in the house.",
    cover_image: art("Cleaning Basics", "#1c3934", "#8bd3c2"),
    category: "Cleaning",
    read_minutes: 6,
    featured: true,
    published_at: "2026-12-20",
    content: "After testing dozens of gadgets, we found that the most useful cleaning tools are also the least glamorous: a good microfiber cloth, a sturdy scrub brush, and a spray bottle that does not leak.\n\nThe mistake most people make is buying a different product for every surface. In practice, a small set of reliable basics is faster, cheaper, and much easier to store. Start with what you already own, then replace only the items that wear out or genuinely make a job easier.\n\nWe also pay attention to long-term cost. A slightly pricier cloth that survives 100 washes is a better buy than a pack of disposable wipes that never seems to run out. Small upgrades add up when you use them every day."
  },
  {
    id: "post-2",
    slug: "small-kitchen-essentials",
    title: "Small Kitchen Essentials Worth Every Inch of Counter Space",
    summary: "A compact kitchen can work beautifully when every tool earns its place. Here is what we would buy first.",
    cover_image: art("Kitchen Essentials", "#3f2e26", "#e6b98a"),
    category: "Kitchen",
    read_minutes: 5,
    featured: false,
    published_at: "2026-12-10",
    content: "In a small kitchen, storage is not the real problem. Duplicate tools are. Before buying another appliance, we try to solve the same task with something that already lives in a drawer.\n\nOur shortlist is deliberately boring: one sharp knife, one reliable cutting board, a stackable sieve, and a pan that heats evenly. None of these are exciting, but together they cover most weeknight cooking.\n\nMeasure your counter and cupboard before ordering anything online. The best organizer is the one that fits the space you actually have, not the one that looks best in a catalog."
  },
  {
    id: "post-3",
    slug: "simple-home-storage",
    title: "Simple Storage Upgrades We Would Buy Again",
    summary: "No complicated closet systems. Just a few practical pieces that make daily tidying faster and calmer.",
    cover_image: art("Simple Storage", "#26324a", "#a9c4f5"),
    category: "Organization",
    read_minutes: 4,
    featured: false,
    published_at: "2026-11-28",
    content: "Good storage should reduce the number of steps it takes to put something away. If a basket requires sorting, labeling, and a perfect angle, nobody will use it after the first week.\n\nWe prefer open bins with handles, shelf risers that double usable height, and hooks placed exactly where an item is used. These are inexpensive changes, and they can be undone in minutes if they do not fit your routine.\n\nOur rule is simple: tidy the items you touch every day first. The rest can wait until the habit sticks."
  }
];

const products: Product[] = [
  {
    id: "prod-1",
    post_id: "post-1",
    name: "Reusable Microfiber Cloth Set",
    image_url: art("Microfiber", "#e7e5e4", "#0f766e"),
    description: "Soft, absorbent cloths that clean without streaks and survive repeated washing.",
    price_range: "$10 - $15",
    rating: 4.8,
    affiliate_note: "Washed over 50 times in our kitchen and still holds up.",
    position: 1
  },
  {
    id: "prod-2",
    post_id: "post-1",
    name: "Trigger Spray Bottle",
    image_url: art("Spray Bottle", "#e7e5e4", "#0f766e"),
    description: "A comfortable, leak-free bottle for homemade cleaning solutions.",
    price_range: "$8 - $12",
    rating: 4.6,
    affiliate_note: "The trigger has a light pull, which helps during longer cleaning sessions.",
    position: 2
  },
  {
    id: "prod-3",
    post_id: "post-2",
    name: "Stackable Stainless Steel Sieve",
    image_url: art("Kitchen Sieve", "#ede9e3", "#b45309"),
    description: "Rinses fast, nests neatly, and handles everything from pasta to vegetables.",
    price_range: "$14 - $20",
    rating: 4.7,
    affiliate_note: "Compact enough for a single drawer, sturdy enough for daily use.",
    position: 1
  },
  {
    id: "prod-4",
    post_id: "post-3",
    name: "Handled Storage Bins",
    image_url: art("Storage Bins", "#e8edf5", "#334155"),
    description: "Lightweight open bins that make putting things away a one-step habit.",
    price_range: "$18 - $25",
    rating: 4.7,
    affiliate_note: "Easy to pull off a high shelf without unloading the whole cabinet.",
    position: 1
  }
];

function mockTable<T extends object>(rows: T[]) {
  return {
    select: () => ({
      order: () => Promise.resolve({ data: rows, error: null }),
      eq: (field: keyof T, value: unknown) => ({
        order: () =>
          Promise.resolve({
            data: rows.filter((row) => row[field] === value),
            error: null
          })
      })
    })
  };
}

export const supabase = {
  from: (table: "posts" | "products") =>
    table === "posts" ? mockTable(posts) : mockTable(products)
};
