import { z } from "zod";

const slug = z
  .string()
  .trim()
  .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Use lowercase letters, numbers, and hyphens")
  .min(2)
  .max(80);

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  subject: z.string().trim().min(3, "Subject must be at least 3 characters").max(120),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000),
});

export const checkoutSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80),
  email: z.string().trim().email("Enter a valid email address"),
  address: z.string().trim().min(8, "Enter a full street address").max(200),
  city: z.string().trim().min(2, "Enter a city").max(80),
  pincode: z.string().trim().regex(/^\d{6}$/, "Enter a 6-digit PIN code"),
  items: z
    .array(
      z.object({
        productId: z.string().min(1),
        quantity: z.number().int().min(1).max(20),
      }),
    )
    .min(1, "Your cart is empty"),
});

export const productQuerySchema = z.object({
  category: z.string().optional(),
  brand: z.string().optional(),
  search: z.string().optional(),
  sort: z.enum(["popular", "price_asc", "price_desc", "newest"]).optional(),
  minPrice: z.coerce.number().int().nonnegative().optional(),
  maxPrice: z.coerce.number().int().nonnegative().optional(),
});

export const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(8).max(72),
});

export const productWriteSchema = z.object({
  name: z.string().trim().min(2).max(120),
  slug: z.union([slug, z.literal("")]).optional(),
  description: z.string().trim().min(10).max(4000),
  features: z.array(z.string().trim().min(1)).max(20).default([]),
  specifications: z.record(z.string(), z.string()).optional(),
  price: z.coerce.number().int().positive(),
  originalPrice: z.coerce.number().int().positive(),
  stock: z.coerce.number().int().min(0).max(100000),
  image: z.string().trim().url(),
  images: z.array(z.string().trim().url()).max(8).default([]),
  featured: z.coerce.boolean().default(false),
  categoryId: z.string().min(1),
  brandId: z.string().min(1),
  rating: z.coerce.number().min(0).max(5).optional(),
  reviewCount: z.coerce.number().int().min(0).optional(),
});

export const categoryWriteSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.union([slug, z.literal("")]).optional(),
  image: z.string().trim().url(),
});

export const brandWriteSchema = z.object({
  name: z.string().trim().min(2).max(80),
  slug: z.union([slug, z.literal("")]).optional(),
  tagline: z.string().trim().max(160).optional().or(z.literal("")),
});

export const idsSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(200),
});

export const orderStatusEnum = z.enum([
  "PENDING",
  "CONFIRMED",
  "SHIPPED",
  "DELIVERED",
  "CANCELLED",
]);

export const leadStatusEnum = z.enum([
  "NEW",
  "CONTACTED",
  "QUALIFIED",
  "WON",
  "LOST",
]);

export const orderUpdateSchema = z.object({
  status: orderStatusEnum.optional(),
  notes: z.string().trim().max(2000).optional(),
});

export const leadUpdateSchema = z.object({
  status: leadStatusEnum.optional(),
  notes: z.string().trim().max(4000).optional(),
  name: z.string().trim().min(2).max(80).optional(),
  email: z.string().trim().email().optional(),
  subject: z.string().trim().min(3).max(120).optional(),
  message: z.string().trim().min(10).max(2000).optional(),
});

export const leadCreateSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  subject: z.string().trim().min(3).max(120),
  message: z.string().trim().min(10).max(2000),
  notes: z.string().trim().max(4000).optional(),
  status: leadStatusEnum.optional(),
});

export const customerWriteSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email(),
  phone: z.string().trim().max(20).optional().or(z.literal("")),
  city: z.string().trim().max(80).optional().or(z.literal("")),
  notes: z.string().trim().max(4000).optional(),
  tags: z.array(z.string().trim().min(1).max(32)).max(12).optional(),
});

export const bulkOrderStatusSchema = z.object({
  ids: z.array(z.string().min(1)).min(1).max(200),
  status: orderStatusEnum,
});

export type ContactInput = z.infer<typeof contactSchema>;
export type CheckoutInput = z.infer<typeof checkoutSchema>;
