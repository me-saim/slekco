import { Prisma, PrismaClient, UserRole } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

const img = (id: string, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

type SeedProduct = {
  name: string;
  slug: string;
  description: string;
  features: string[];
  specifications: Prisma.InputJsonValue;
  price: number;
  originalPrice: number;
  stock: number;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  featured: boolean;
  category: string;
  brand: string;
};

const products: SeedProduct[] = [
  {
    name: "Pulse Wireless Headphones",
    slug: "pulse-wireless-headphones",
    description:
      "Over-ear headphones tuned for long listening days. A quiet, cushioned fit, 40 hours of playback, and a warm, balanced sound signature that holds up from morning calls to late-night records.",
    features: [
      "Active noise cancellation with transparency mode",
      "40-hour battery, USB-C fast charge",
      "Memory-foam ear cushions",
      "Multipoint Bluetooth 5.3",
    ],
    specifications: {
      Driver: "40mm dynamic",
      Battery: "40 hours",
      Connectivity: "Bluetooth 5.3",
      Weight: "265g",
    },
    price: 2999,
    originalPrice: 3999,
    stock: 42,
    image: img("photo-1505740420928-5e560c06d30e"),
    images: [
      img("photo-1505740420928-5e560c06d30e"),
      img("photo-1484704849700-f032a568e944"),
      img("photo-1577174881658-0f30ed549adc"),
    ],
    rating: 4.7,
    reviewCount: 312,
    featured: true,
    category: "electronics",
    brand: "aether",
  },
  {
    name: "Nova Smartwatch",
    slug: "nova-smartwatch",
    description:
      "A slim aluminium watch with a bright always-on display, five-day battery, and health tracking that stays out of the way. Built for people who want the data without the bulk.",
    features: [
      "Always-on AMOLED display",
      "Heart rate, SpO2, and sleep tracking",
      "5-day typical battery life",
      "Water resistant to 5 ATM",
    ],
    specifications: {
      Display: "1.43\" AMOLED",
      Battery: "5 days",
      Resistance: "5 ATM",
      Compatibility: "iOS & Android",
    },
    price: 4499,
    originalPrice: 5999,
    stock: 28,
    image: img("photo-1523275335684-37898b6baf30"),
    images: [
      img("photo-1523275335684-37898b6baf30"),
      img("photo-1434493789847-2f02dc6ca35d"),
      img("photo-1508685096489-7aacd43bd3b1"),
    ],
    rating: 4.6,
    reviewCount: 198,
    featured: true,
    category: "electronics",
    brand: "aether",
  },
  {
    name: "Drift Bluetooth Speaker",
    slug: "drift-bluetooth-speaker",
    description:
      "A compact speaker with a surprisingly wide stereo image. Dust and splash resistant, twelve hours of play, and a handle that makes it the one you actually take outside.",
    features: [
      "360° stereo with passive radiator",
      "IP67 dust and water resistance",
      "12-hour battery",
      "USB-C charging",
    ],
    specifications: {
      Output: "20W",
      Battery: "12 hours",
      Rating: "IP67",
      Weight: "580g",
    },
    price: 2199,
    originalPrice: 2799,
    stock: 55,
    image: img("photo-1608043152269-423dbba4e7e1"),
    images: [
      img("photo-1608043152269-423dbba4e7e1"),
      img("photo-1589003077984-894e133dabab"),
    ],
    rating: 4.5,
    reviewCount: 154,
    featured: false,
    category: "electronics",
    brand: "aether",
  },
  {
    name: "Arc Wireless Earbuds",
    slug: "arc-wireless-earbuds",
    description:
      "Light in-ear buds with a secure fit and clear call mics. The case is pocket-small; the sound is bigger than the size suggests.",
    features: [
      "ANC with three mic array",
      "28 hours total playback",
      "Wireless charging case",
      "IPX4 sweat resistance",
    ],
    specifications: {
      Playback: "7 + 21 hours",
      Drivers: "11mm",
      Charging: "USB-C + Qi",
      Rating: "IPX4",
    },
    price: 2499,
    originalPrice: 3299,
    stock: 70,
    image: img("photo-1590658268037-6bf12165a8df"),
    images: [
      img("photo-1590658268037-6bf12165a8df"),
      img("photo-1606220588913-b3aacb4d2f46"),
    ],
    rating: 4.4,
    reviewCount: 267,
    featured: true,
    category: "electronics",
    brand: "vesper",
  },
  {
    name: "Frame 4K Webcam",
    slug: "frame-4k-webcam",
    description:
      "A desk camera with a natural colour profile, autofocus that does not hunt, and a privacy shutter you will actually use.",
    features: [
      "4K at 30fps, 1080p at 60fps",
      "Studio-balanced colour",
      "Physical privacy shutter",
      "Dual noise-reducing mics",
    ],
    specifications: {
      Resolution: "4K 30fps",
      FOV: "78°",
      Mount: "Monitor / tripod",
      Connection: "USB-C",
    },
    price: 3999,
    originalPrice: 4999,
    stock: 22,
    image: img("photo-1587826080692-f439cd0b70da"),
    images: [img("photo-1587826080692-f439cd0b70da")],
    rating: 4.5,
    reviewCount: 89,
    featured: false,
    category: "electronics",
    brand: "aether",
  },
  {
    name: "Volt 20000mAh Power Bank",
    slug: "volt-20000mah-power-bank",
    description:
      "A dense, travel-sized pack that can refill a phone three times over. Two ports, one-cable charging, no mystery LEDs.",
    features: [
      "20,000mAh capacity",
      "30W USB-C PD input/output",
      "Dual-device charging",
      "Airline-safe lithium cells",
    ],
    specifications: {
      Capacity: "20,000mAh",
      Output: "30W PD",
      Ports: "USB-C + USB-A",
      Weight: "340g",
    },
    price: 1799,
    originalPrice: 2299,
    stock: 80,
    image: img("photo-1609091839311-d5365f9ff1c5"),
    images: [img("photo-1609091839311-d5365f9ff1c5")],
    rating: 4.6,
    reviewCount: 421,
    featured: false,
    category: "electronics",
    brand: "aether",
  },
  {
    name: "Meridian Leather Jacket",
    slug: "meridian-leather-jacket",
    description:
      "A clean-lined jacket in tumbled lamb leather. Unlined through the body so it moves, structured at the shoulder so it holds a shape. Cut to sit just below the hip.",
    features: [
      "Full-grain lamb leather",
      "Matte nickel hardware",
      "Two-way zip",
      "Internal phone pocket",
    ],
    specifications: {
      Material: "Lamb leather",
      Lining: "Cupro blend",
      Origin: "Crafted in India",
      Care: "Leather conditioner",
    },
    price: 8999,
    originalPrice: 11999,
    stock: 14,
    image: img("photo-1551028719-00167b16eac5"),
    images: [
      img("photo-1551028719-00167b16eac5"),
      img("photo-1521223890158-f9f7c3d5d504"),
    ],
    rating: 4.8,
    reviewCount: 76,
    featured: true,
    category: "fashion",
    brand: "atelier-noir",
  },
  {
    name: "Lumen Silk Shirt",
    slug: "lumen-silk-shirt",
    description:
      "A relaxed silk shirt with a hidden placket and a slightly elongated hem. Drapes rather than clings. Works as easily under a jacket as it does on its own.",
    features: [
      "22-momme mulberry silk",
      "Mother-of-pearl buttons",
      "Relaxed, unisex fit",
      "Dry-clean or cool hand wash",
    ],
    specifications: {
      Material: "100% mulberry silk",
      Weight: "22 momme",
      Fit: "Relaxed",
      Origin: "India",
    },
    price: 3499,
    originalPrice: 4499,
    stock: 31,
    image: img("photo-1596755094514-f87e34085b2c"),
    images: [img("photo-1596755094514-f87e34085b2c")],
    rating: 4.6,
    reviewCount: 54,
    featured: false,
    category: "fashion",
    brand: "atelier-noir",
  },
  {
    name: "Cove Linen Trousers",
    slug: "cove-linen-trousers",
    description:
      "Heavyweight linen trousers with a soft pleat and a true straight leg. They crease — that is the point. Cut to be worn with a simple tee or the Lumen shirt.",
    features: [
      "European flax linen",
      "Elastic-back waist",
      "Deep side pockets",
      "Unhemmed-friendly length",
    ],
    specifications: {
      Material: "100% linen",
      Fit: "Straight",
      Rise: "Mid",
      Care: "Cold wash, line dry",
    },
    price: 2799,
    originalPrice: 3499,
    stock: 26,
    image: img("photo-1487222477894-8943e31ef7b2"),
    images: [img("photo-1487222477894-8943e31ef7b2")],
    rating: 4.4,
    reviewCount: 41,
    featured: false,
    category: "fashion",
    brand: "atelier-noir",
  },
  {
    name: "Orbit Canvas Sneakers",
    slug: "orbit-canvas-sneakers",
    description:
      "A low-profile canvas sneaker with a gum sole and a quietly padded collar. Broken in from the first wear, sturdy enough for every day.",
    features: [
      "Organic cotton canvas",
      "Cushioned insole",
      "Gum rubber outsole",
      "Removable insoles",
    ],
    specifications: {
      Upper: "Organic canvas",
      Sole: "Rubber",
      Closure: "Lace-up",
      Origin: "India",
    },
    price: 2499,
    originalPrice: 3199,
    stock: 48,
    image: img("photo-1542291026-7eec264c27ff"),
    images: [
      img("photo-1542291026-7eec264c27ff"),
      img("photo-1595950653106-6c9ebd614d3a"),
    ],
    rating: 4.5,
    reviewCount: 203,
    featured: true,
    category: "fashion",
    brand: "vesper",
  },
  {
    name: "Solstice Wool Coat",
    slug: "solstice-wool-coat",
    description:
      "A double-faced wool coat with a concealed button placket and a belted waist. Warm without the bulk of a parka. Tailored enough for the office, easy enough for the weekend.",
    features: [
      "Double-faced wool blend",
      "Removable belt",
      "Interior zip pocket",
      "Fully lined",
    ],
    specifications: {
      Material: "80% wool, 20% polyamide",
      Lining: "Viscose",
      Length: "Midi",
      Care: "Dry clean",
    },
    price: 7499,
    originalPrice: 9999,
    stock: 12,
    image: img("photo-1539533018447-63fcce2678e3"),
    images: [img("photo-1539533018447-63fcce2678e3")],
    rating: 4.7,
    reviewCount: 38,
    featured: false,
    category: "fashion",
    brand: "atelier-noir",
  },
  {
    name: "Ridge Everyday Tote",
    slug: "ridge-everyday-tote",
    description:
      "A structured canvas tote with a leather base and a laptop sleeve that actually fits a 14-inch machine. The bag you take when you do not want to think about a bag.",
    features: [
      "Waxed canvas body",
      "Vegetable-tanned leather base",
      "Padded 14\" laptop sleeve",
      "Magnetic top closure",
    ],
    specifications: {
      Material: "Canvas + leather",
      Capacity: "18L",
      Laptop: "Up to 14\"",
      Origin: "India",
    },
    price: 3299,
    originalPrice: 3999,
    stock: 33,
    image: img("photo-1553062407-98eeb64c6a62"),
    images: [img("photo-1553062407-98eeb64c6a62")],
    rating: 4.6,
    reviewCount: 112,
    featured: false,
    category: "fashion",
    brand: "vesper",
  },
  {
    name: "Ember Ceramic Table Lamp",
    slug: "ember-ceramic-table-lamp",
    description:
      "A thrown ceramic base with a linen shade. The glaze is a warm stone that changes with the time of day. Dimmer-friendly, LED included.",
    features: [
      "Handmade ceramic base",
      "Natural linen shade",
      "E27 LED included",
      "Inline dimmer",
    ],
    specifications: {
      Height: "48cm",
      Shade: "Linen",
      Bulb: "E27 LED 6W",
      Cord: "2m fabric",
    },
    price: 2899,
    originalPrice: 3599,
    stock: 18,
    image: img("photo-1507473885765-e6ed057f782c"),
    images: [img("photo-1507473885765-e6ed057f782c")],
    rating: 4.8,
    reviewCount: 64,
    featured: true,
    category: "home-living",
    brand: "hearth",
  },
  {
    name: "Grove Throw Blanket",
    slug: "grove-throw-blanket",
    description:
      "A heavyweight cotton throw with a loose, irregular weave. Soft from the first wash. Large enough for a two-seater, small enough to live on the arm of a chair.",
    features: [
      "Heavyweight cotton weave",
      "Fringed edges",
      "Pre-washed",
      "Machine washable",
    ],
    specifications: {
      Size: "130 × 170cm",
      Material: "100% cotton",
      Weight: "1.2kg",
      Care: "Gentle machine wash",
    },
    price: 1999,
    originalPrice: 2599,
    stock: 40,
    image: img("photo-1584100936595-c0654b55a2e2"),
    images: [img("photo-1584100936595-c0654b55a2e2")],
    rating: 4.5,
    reviewCount: 97,
    featured: false,
    category: "home-living",
    brand: "hearth",
  },
  {
    name: "Still Scented Candle Set",
    slug: "still-scented-candle-set",
    description:
      "Three soy wax candles — cedar, fig leaf, and sea salt — poured into reusable tumblers. A quiet house scent, not a department-store cloud.",
    features: [
      "Soy wax, cotton wick",
      "Set of three 180g candles",
      "40-hour burn each",
      "Reusable glass tumblers",
    ],
    specifications: {
      Wax: "Soy",
      Burn: "40 hours each",
      Scents: "Cedar, fig, sea salt",
      Origin: "Poured in Goa",
    },
    price: 1499,
    originalPrice: 1999,
    stock: 60,
    image: img("photo-1760804876380-9a98aabb8ed4"),
    images: [img("photo-1760804876380-9a98aabb8ed4")],
    rating: 4.7,
    reviewCount: 188,
    featured: true,
    category: "home-living",
    brand: "hearth",
  },
  {
    name: "Oak Serving Board",
    slug: "oak-serving-board",
    description:
      "A thick Indian oak board with a juice groove and a leather hanging strap. Oil it twice a year and it will outlast the kitchen.",
    features: [
      "Solid oak, food-safe oil",
      "Juice groove",
      "Leather strap",
      "End-grain cutting surface",
    ],
    specifications: {
      Size: "45 × 28cm",
      Material: "Indian oak",
      Finish: "Food-safe mineral oil",
      Care: "Hand wash, re-oil",
    },
    price: 1699,
    originalPrice: 2199,
    stock: 24,
    image: img("photo-1565814329452-e1efa11c5b89"),
    images: [img("photo-1565814329452-e1efa11c5b89")],
    rating: 4.6,
    reviewCount: 52,
    featured: false,
    category: "home-living",
    brand: "hearth",
  },
  {
    name: "Nimbus Ultrasonic Diffuser",
    slug: "nimbus-ultrasonic-diffuser",
    description:
      "A matte ceramic diffuser with a low, even mist and a timer that does not beep. Designed to disappear on a shelf.",
    features: [
      "Ultrasonic cool mist",
      "200ml reservoir",
      "2 / 4 / 8 hour timer",
      "Optional warm light",
    ],
    specifications: {
      Capacity: "200ml",
      Runtime: "Up to 8 hours",
      Coverage: "25m²",
      Power: "USB-C",
    },
    price: 2299,
    originalPrice: 2899,
    stock: 27,
    image: img("photo-1608571423902-eed4a5ad8108"),
    images: [img("photo-1608571423902-eed4a5ad8108")],
    rating: 4.4,
    reviewCount: 73,
    featured: false,
    category: "home-living",
    brand: "hearth",
  },
  {
    name: "Loom Cushion Set",
    slug: "loom-cushion-set",
    description:
      "A pair of linen-blend cushions with a hidden zip and a duck-feather insert. The weave has a slight slub so they look lived-in, not staged.",
    features: [
      "Set of two 50cm cushions",
      "Linen-cotton cover",
      "Feather inserts included",
      "Hidden zip",
    ],
    specifications: {
      Size: "50 × 50cm",
      Cover: "Linen-cotton",
      Insert: "Duck feather",
      Care: "Cover machine wash",
    },
    price: 1899,
    originalPrice: 2499,
    stock: 36,
    image: img("photo-1555041469-a586c61ea9bc"),
    images: [img("photo-1555041469-a586c61ea9bc")],
    rating: 4.5,
    reviewCount: 81,
    featured: false,
    category: "home-living",
    brand: "vesper",
  },
  {
    name: "Aura Vitamin C Serum",
    slug: "aura-vitamin-c-serum",
    description:
      "A stable 15% vitamin C serum in a dark glass dropper. Brightens without the sting. Formulated for Indian humidity — light, fast-absorbing, no pilling under sunscreen.",
    features: [
      "15% ethylated ascorbic acid",
      "Ferulic acid + vitamin E",
      "Fragrance-free",
      "Dermatologically tested",
    ],
    specifications: {
      Size: "30ml",
      Active: "15% vitamin C",
      Texture: "Water-light serum",
      Skin: "All types",
    },
    price: 1299,
    originalPrice: 1699,
    stock: 90,
    image: img("photo-1620916566398-39f1143ab7be"),
    images: [img("photo-1620916566398-39f1143ab7be")],
    rating: 4.7,
    reviewCount: 340,
    featured: true,
    category: "beauty",
    brand: "lumiere",
  },
  {
    name: "Veil Daily Moisturizer",
    slug: "veil-daily-moisturizer",
    description:
      "A gel-cream that layers under SPF without rolling. Ceramides and squalane keep the barrier intact through AC and monsoon alike.",
    features: [
      "Ceramides + squalane",
      "Oil-free gel-cream",
      "Non-comedogenic",
      "AM / PM use",
    ],
    specifications: {
      Size: "50ml",
      Texture: "Gel-cream",
      SPF: "None — pair with sunscreen",
      Skin: "Combination, oily",
    },
    price: 999,
    originalPrice: 1299,
    stock: 75,
    image: img("photo-1611930022073-b7a4ba5fcccd"),
    images: [img("photo-1611930022073-b7a4ba5fcccd")],
    rating: 4.6,
    reviewCount: 256,
    featured: false,
    category: "beauty",
    brand: "lumiere",
  },
  {
    name: "Night Recovery Cream",
    slug: "night-recovery-cream",
    description:
      "A richer night cream with bakuchiol and peptides. The texture melts, then sits. Wake up less tight, not greasy.",
    features: [
      "Bakuchiol 1%",
      "Peptide complex",
      "Shea and mango butters",
      "No retinol, pregnancy-friendly formula",
    ],
    specifications: {
      Size: "50ml",
      Texture: "Rich cream",
      Use: "PM only",
      Skin: "Dry, mature",
    },
    price: 1599,
    originalPrice: 1999,
    stock: 44,
    image: img("photo-1571781926291-c477ebfd024b"),
    images: [img("photo-1571781926291-c477ebfd024b")],
    rating: 4.8,
    reviewCount: 142,
    featured: true,
    category: "beauty",
    brand: "lumiere",
  },
  {
    name: "Soft Focus Foundation",
    slug: "soft-focus-foundation",
    description:
      "A buildable satin foundation in twelve shades developed for South Asian undertones. Medium coverage that does not cake in humidity.",
    features: [
      "12 shade range",
      "Satin, buildable coverage",
      "Humidity-resistant",
      "Spf 20",
    ],
    specifications: {
      Size: "30ml",
      Finish: "Satin",
      Coverage: "Medium",
      SPF: "20",
    },
    price: 1399,
    originalPrice: 1799,
    stock: 50,
    image: img("photo-1596462502278-27bfdc403348"),
    images: [img("photo-1596462502278-27bfdc403348")],
    rating: 4.4,
    reviewCount: 118,
    featured: false,
    category: "beauty",
    brand: "lumiere",
  },
  {
    name: "Bloom Body Oil",
    slug: "bloom-body-oil",
    description:
      "A dry body oil that absorbs in under a minute. Neroli and sandalwood, nothing sweet. Use after the shower while skin is still damp.",
    features: [
      "Dry-oil finish",
      "Neroli and sandalwood",
      "Vitamin E",
      "Pump bottle",
    ],
    specifications: {
      Size: "100ml",
      Base: "Squalane + jojoba",
      Scent: "Neroli, sandalwood",
      Use: "Body",
    },
    price: 1199,
    originalPrice: 1499,
    stock: 38,
    image: img("photo-1608248543803-ba4f8c70ae0b"),
    images: [img("photo-1608248543803-ba4f8c70ae0b")],
    rating: 4.6,
    reviewCount: 91,
    featured: false,
    category: "beauty",
    brand: "lumiere",
  },
  {
    name: "Glow Mini Skincare Set",
    slug: "glow-mini-skincare-set",
    description:
      "A three-step travel set: cleanse, vitamin C, moisturise. Sized for a week away, formulated to work as a simple everyday routine at home too.",
    features: [
      "Cleanser, serum, moisturiser",
      "Travel-compliant sizes",
      "Fragrance-free",
      "Fits a toiletry pouch",
    ],
    specifications: {
      Includes: "3 minis",
      Sizes: "30ml / 15ml / 20ml",
      Routine: "AM + PM",
      Skin: "All types",
    },
    price: 1899,
    originalPrice: 2499,
    stock: 29,
    image: img("photo-1556228720-195a672e8a03"),
    images: [img("photo-1556228720-195a672e8a03")],
    rating: 4.5,
    reviewCount: 67,
    featured: false,
    category: "beauty",
    brand: "vesper",
  },
];

async function main() {
  await prisma.auditLog.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.contact.deleteMany();
  await prisma.product.deleteMany();
  await prisma.category.deleteMany();
  await prisma.brand.deleteMany();
  await prisma.customer.deleteMany();
  await prisma.user.deleteMany();

  const categories = await Promise.all([
    prisma.category.create({
      data: {
        name: "Electronics",
        slug: "electronics",
        image: img("photo-1519389950473-47ba0277781c"),
      },
    }),
    prisma.category.create({
      data: {
        name: "Fashion",
        slug: "fashion",
        image: img("photo-1490481651871-ab68de25d43d"),
      },
    }),
    prisma.category.create({
      data: {
        name: "Home & Living",
        slug: "home-living",
        image: img("photo-1616046229478-9901c5536a45"),
      },
    }),
    prisma.category.create({
      data: {
        name: "Beauty",
        slug: "beauty",
        image: img("photo-1596462502278-27bfdc403348"),
      },
    }),
  ]);

  const brands = await Promise.all([
    prisma.brand.create({
      data: {
        name: "Aether",
        slug: "aether",
        tagline: "Quiet technology, well made.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "Atelier Noir",
        slug: "atelier-noir",
        tagline: "Tailoring with room to move.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "Hearth",
        slug: "hearth",
        tagline: "Objects for slower rooms.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "Lumière",
        slug: "lumiere",
        tagline: "Skin formulas for this climate.",
      },
    }),
    prisma.brand.create({
      data: {
        name: "Vesper",
        slug: "vesper",
        tagline: "Everyday pieces, considered.",
      },
    }),
  ]);

  const categoryBySlug = Object.fromEntries(categories.map((c) => [c.slug, c]));
  const brandBySlug = Object.fromEntries(brands.map((b) => [b.slug, b]));

  for (const product of products) {
    await prisma.product.create({
      data: {
        name: product.name,
        slug: product.slug,
        description: product.description,
        features: product.features,
        specifications: product.specifications,
        price: product.price,
        originalPrice: product.originalPrice,
        stock: product.stock,
        image: product.image,
        images: product.images,
        rating: product.rating,
        reviewCount: product.reviewCount,
        featured: product.featured,
        categoryId: categoryBySlug[product.category].id,
        brandId: brandBySlug[product.brand].id,
      },
    });
  }

  console.log(`Seeded ${categories.length} categories, ${brands.length} brands, ${products.length} products.`);

  const adminEmail = (process.env.ADMIN_EMAIL ?? "admin@slekco.shop").toLowerCase();
  const adminPassword = process.env.ADMIN_PASSWORD;
  if (adminPassword && adminPassword.length >= 8) {
    await prisma.user.create({
      data: {
        name: "Slekco Admin",
        email: adminEmail,
        passwordHash: await bcrypt.hash(adminPassword, 12),
        role: UserRole.ADMIN,
      },
    });
    console.log(`Seeded admin user ${adminEmail}`);
  } else {
    console.warn("ADMIN_PASSWORD missing or too short — skipped admin user.");
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
