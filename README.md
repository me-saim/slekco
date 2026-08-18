# Slekco

Curated marketplace for electronics, fashion, home, and beauty — plus a staff admin CRM.

The storefront is a Next.js App Router app: server-rendered catalogue, URL-driven filters, and a persisted cart. Operations live at `/admin` with cookie auth, full CRUD, CSV import, and an audit log. One repo, one deploy.

```
Storefront                  Admin CRM                 Data
─────────                   ─────────                 ────
Browse / search / filter    Catalogue CRUD            PostgreSQL (Supabase)
Product pages + SEO         Orders & fulfilment       Prisma
Cart (Zustand)              Customers & leads         Zod on every write
Guest checkout              CSV bulk upload/delete    JWT staff sessions
Contact form                Audit trail
```

## Stack

| Layer | Choice |
| --- | --- |
| App | Next.js 16 (App Router), React 19, TypeScript |
| UI | Tailwind CSS 4, custom components |
| API | Route Handlers |
| DB | PostgreSQL + Prisma |
| Validation | Zod |
| Cart | Zustand + `localStorage` |
| Auth (admin) | httpOnly JWT (`jose`), bcryptjs |
| Hosting | Vercel + Supabase |

## Features

**Storefront**
- Homepage with categories, featured products, and brands
- Product listing: search, category, brand, price, sort — all in the URL
- Product detail: gallery, specs, related products
- Cart with quantity controls, persisted across refresh
- Guest checkout (creates a pending order, no payment provider)
- Contact form stored as a CRM lead
- Responsive layout, skeletons, empty and error states
- `sitemap.xml`, `robots.txt`, per-page metadata

**Admin (`/admin`)**
- Dashboard: 30-day revenue, orders, customers, low stock, new leads
- Products: create / edit / delete, CSV template, import, export, bulk delete
- Categories and brands: CRUD + bulk delete (blocked while products still reference them)
- Orders: search, status workflow, internal notes
- Customers: notes, tags, order history (checkout upserts by email)
- Leads: pipeline (`NEW` → `WON` / `LOST`), convert to customer, bulk delete
- Audit log of staff actions
- `/admin` is noindexed; mutations check request origin; login is rate-limited

## Quick start

**Requirements:** Node 20+, a PostgreSQL database (Supabase is what this project uses).

```bash
git clone https://github.com/me-saim/slekco.git
cd slekco
cp .env.example .env
```

Fill `.env` (see [Environment](#environment)), then:

```bash
npm install
npx prisma generate
npx prisma db push
npx prisma db seed
npm run db:seed-admin
npm run dev
```

| URL | |
| --- | --- |
| Storefront | [http://localhost:3000](http://localhost:3000) |
| Admin | [http://localhost:3000/admin](http://localhost:3000/admin) |

Sign in with `ADMIN_EMAIL` / `ADMIN_PASSWORD` from `.env`. Rotate that password before any public deploy.

`db seed` loads 4 categories, 5 brands, and 24 products. It wipes catalogue and order tables. To create or reset **only** the admin user:

```bash
npm run db:seed-admin
```

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `DATABASE_URL` | yes | Pooled Postgres URI (Supabase transaction pooler, port **6543**, `?pgbouncer=true`) |
| `DIRECT_URL` | yes | Direct Postgres URI (port **5432**) for `prisma db push` |
| `NEXT_PUBLIC_SITE_URL` | yes | Canonical origin (`http://localhost:3000` locally) |
| `AUTH_SECRET` | yes | ≥ 32 characters; signs admin JWTs |
| `ADMIN_EMAIL` | yes | Staff login email (seeded by `db:seed-admin`) |
| `ADMIN_PASSWORD` | yes | Staff login password, min 8 characters; stored as a bcrypt hash |

Supabase → **Project Settings → Database**. Special characters in the password must be URL-encoded (`@` → `%40`).

## Scripts

```bash
npm run dev              # Next.js dev server
npm run build            # prisma generate + production build
npm run start            # serve the production build
npm run lint

npm run db:push          # sync schema to Postgres
npm run db:seed          # reset catalogue seed data
npm run db:seed-admin    # upsert admin user (does not wipe products)
npm run db:studio        # Prisma Studio
npm run db:reset         # force-reset schema + seed
```

## Architecture

Store pages live in `app/(store)` so they keep the public header/footer. Admin uses its own shell. Shared Prisma queries power both RSC pages and REST handlers.

```
app/
  (store)/                 # public marketplace
  admin/                   # staff UI (login + panel)
  api/                     # public HTTP API
  api/admin/               # authenticated CRM API
components/
  home/ products/ cart/    # storefront
  admin/                   # tables, forms, CSV upload
lib/
  prisma.ts queries.ts     # data access
  auth/                    # session, password, rate limit
  admin/                   # CSV, audit, slug helpers
  validations.ts           # Zod schemas
prisma/
  schema.prisma
  seed.ts
  seed-admin.ts
store/cart-store.ts        # Zustand cart
```

**Cart.** Client-only. Zustand + persist middleware, key `slekco-cart`. Server components never read the cart; product cards, header badge, and checkout do.

**Admin auth.** `POST /api/admin/auth/login` verifies bcrypt, then sets an httpOnly JWT cookie (`slekco_session`, 7 days, `SameSite=lax`). Middleware gates `/admin` and `/api/admin/*`. Roles: `ADMIN` and `STAFF` may sign in.

**Checkout.** Guest. Upserts `Customer` by email, writes `Order` + `OrderItem`, decrements stock. Payment is intentionally omitted; orders start as `PENDING`.

## Storefront routes

| Path | Description |
| --- | --- |
| `/` | Home |
| `/products` | Catalogue. Query: `search`, `category`, `brand`, `sort`, `minPrice`, `maxPrice` |
| `/products/[slug]` | Product detail |
| `/cart` | Cart |
| `/checkout` | Guest checkout |
| `/checkout/success` | Confirmation |
| `/contact` | Lead form |

Sort: `popular` · `price_asc` · `price_desc` · `newest`

## Admin routes

| Path | Description |
| --- | --- |
| `/admin/login` | Staff sign-in |
| `/admin` | Overview |
| `/admin/products` | Catalogue + CSV |
| `/admin/products/new` | Create product |
| `/admin/products/[id]` | Edit product |
| `/admin/categories` | Categories |
| `/admin/brands` | Brands |
| `/admin/orders` | Orders |
| `/admin/orders/[id]` | Fulfilment + notes |
| `/admin/customers` | CRM |
| `/admin/customers/[id]` | Customer file |
| `/admin/leads` | Lead pipeline |
| `/admin/audit` | Audit log |

## Public API

Envelope: `{ "success": true, "data": ... }` or `{ "success": false, "error": "...", "details": ... }`.

| Method | Path | |
| --- | --- | --- |
| `GET` | `/api/products` | Filters: `category`, `brand`, `search`, `sort`, `minPrice`, `maxPrice` |
| `GET` | `/api/products/[slug]` | Single product |
| `GET` | `/api/categories` | Categories + product counts |
| `GET` | `/api/brands` | Brands |
| `POST` | `/api/contact` | Lead capture (Zod) |
| `POST` | `/api/orders` | Guest checkout (Zod); decrements stock |

```http
GET /api/products?category=electronics&sort=price_asc&search=headphones
```

## Admin API

All routes except `POST /api/admin/auth/login` require a valid session cookie. Unsafe methods also require a same-origin `Origin` header.

| Method | Path | |
| --- | --- | --- |
| `POST` | `/api/admin/auth/login` | Sign in |
| `POST` | `/api/admin/auth/logout` | Sign out |
| `GET` | `/api/admin/stats` | Dashboard counts |
| `GET/POST` | `/api/admin/products` | List / create |
| `GET/PATCH/DELETE` | `/api/admin/products/[id]` | Read / update / delete |
| `POST` | `/api/admin/products/bulk-upload` | CSV (`multipart/form-data`, field `file`) |
| `POST` | `/api/admin/products/bulk-delete` | `{ "ids": [...] }` — skips SKUs on orders |
| `GET` | `/api/admin/products/export` | CSV download |
| `GET` | `/api/admin/products/template` | CSV template |
| `GET/POST` | `/api/admin/categories` | List / create |
| `PATCH/DELETE` | `/api/admin/categories/[id]` | |
| `POST` | `/api/admin/categories/bulk-delete` | |
| `GET/POST` | `/api/admin/brands` | List / create |
| `PATCH/DELETE` | `/api/admin/brands/[id]` | |
| `POST` | `/api/admin/brands/bulk-delete` | |
| `GET/PATCH` | `/api/admin/orders` | List / bulk status |
| `GET/PATCH` | `/api/admin/orders/[id]` | Detail / status + notes |
| `GET/POST` | `/api/admin/customers` | List / create |
| `GET/PATCH/DELETE` | `/api/admin/customers/[id]` | |
| `POST` | `/api/admin/customers/bulk-delete` | Skips customers with orders |
| `GET/POST` | `/api/admin/leads` | List / create |
| `GET/PATCH/DELETE` | `/api/admin/leads/[id]` | |
| `POST` | `/api/admin/leads/[id]/convert` | Lead → customer (`WON`) |
| `POST` | `/api/admin/leads/bulk-delete` | |
| `GET` | `/api/admin/audit` | Paginated audit log |

### Product CSV

Columns: `name`, `slug`, `description`, `price`, `originalPrice`, `stock`, `image`, `images`, `categorySlug`, `brandSlug`, `featured`, `features`.

`images` and `features` are pipe-separated. `categorySlug` / `brandSlug` must already exist. Max 200 rows / 1MB per upload. Row-level errors are returned; valid rows still import.

## Data model

```
User (ADMIN | STAFF | CUSTOMER)
Customer ──< Order ──< OrderItem >── Product
                                      ├─ Category
                                      └─ Brand
Contact (leads)
AuditLog
```

Order status: `PENDING` → `CONFIRMED` → `SHIPPED` → `DELIVERED`, or `CANCELLED`.  
Lead status: `NEW` · `CONTACTED` · `QUALIFIED` · `WON` · `LOST`.

Deletes that would break orders are rejected (HTTP 409) or skipped in bulk operations.

## Deploy

1. Push the repo to GitHub and import it in Vercel.
2. Set the same environment variables as local. `NEXT_PUBLIC_SITE_URL` must be the production origin. `AUTH_SECRET` must be unique and long.
3. Deploy. `postinstall` runs `prisma generate`. The schema targets `rhel-openssl-3.0.x` for Vercel.
4. Against that database, once: `npx prisma db push`, `npx prisma db seed`, `npm run db:seed-admin`.

Do not commit `.env`.

## Out of scope

Customer accounts, payment capture (Razorpay/Stripe), and warehouse/inventory sync are not wired. The schema leaves room for them: attach `userId` on login, take payment on `PENDING` orders, then mark `CONFIRMED` from a webhook before treating stock as sold in a live payments flow.
