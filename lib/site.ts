export const site = {
  name: "Slekco",
  tagline: "Everything You Need. One Marketplace.",
  description:
    "Slekco is a curated marketplace for electronics, fashion, home, and beauty — independent brands, considered design, shipped across India.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  announcement:
    "Complimentary shipping on orders over ₹1,999  ·  New season drop is live",
  freeShippingFrom: 1999,
} as const;

export const nav = {
  categories: [
    { name: "Electronics", slug: "electronics" },
    { name: "Fashion", slug: "fashion" },
    { name: "Home & Living", slug: "home-living" },
    { name: "Beauty", slug: "beauty" },
  ],
} as const;
