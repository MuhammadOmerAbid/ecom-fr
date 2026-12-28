<div align="center">

# 🛋️ Decor — Storefront & Admin UI

**Customer-facing storefront and internal admin panel for the Decor home décor e-commerce platform.**

[![CI](https://github.com/MuhammadOmerAbid/ecom-fr/actions/workflows/ci.yml/badge.svg)](https://github.com/MuhammadOmerAbid/ecom-fr/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)
[![Next.js](https://img.shields.io/badge/Next.js-14-black?logo=next.js&logoColor=white)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Node](https://img.shields.io/badge/Node.js-%3E%3D18.x-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?logo=tailwind-css&logoColor=white)](https://tailwindcss.com)

[Report Bug](https://github.com/MuhammadOmerAbid/ecom-fr/issues/new?template=bug_report.md) · [Request Feature](https://github.com/MuhammadOmerAbid/ecom-fr/issues/new?template=feature_request.md) · [Backend Repo](https://github.com/MuhammadOmerAbid/ecom-br)

</div>

---

## Table of Contents

- [About](#about)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
  - [Environment Variables](#environment-variables)
  - [Running Locally](#running-locally)
- [Pages and Routes](#pages-and-routes)
- [Design System](#design-system)
- [Scripts](#scripts)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

---

## About

Decor is a full-stack e-commerce platform for a home décor business. This repository — `ecom-fr` — is the **presentation layer**: it hosts the public-facing storefront that customers use to browse and buy products, and the internal admin panel that staff and administrators use to manage inventory, orders, and analytics.

The platform is built as a Next.js 14 App Router application with React Server Components for maximum performance. Authentication and role-based access control gate the admin routes from the storefront at the server middleware level.

> **Related repository:** [`ecom-br`](https://github.com/MuhammadOmerAbid/ecom-br) — API layer, Prisma schema, and business logic services.

---

## Features

### Storefront
- **Homepage** — Configurable hero banner, featured collections, and category navigation
- **Product Catalogue** — Grid listing with multi-filter panel (price, color, material, size, availability) and sort options
- **Product Detail** — Image gallery with pinch-to-zoom, variant swatches (color / size / material), live stock status
- **Cart** — Persistent for authenticated users (database-backed); cookie session for guests with auto-merge on login
- **Checkout** — Three-step single-page flow with Stripe Elements; guest checkout supported; discount code input
- **Customer Account** — Order history with status timeline, wishlist, and multi-address address book

### Admin Panel
- **Dashboard** — Revenue summary cards, recent orders widget, low-stock alerts widget
- **Product Management** — Rich product editor with variant builder, drag-and-drop image uploader, draft → publish → archive workflow
- **Inventory** — Per-SKU stock table, manual adjustments with reason codes, reorder thresholds, bulk CSV import with preview
- **Order Management** — Filterable order queue, status pipeline advancement, cancellation and refund flow
- **Discounts** — Percentage and fixed-amount code builder with usage limits, expiry dates, and usage analytics
- **Reports** — Revenue chart (day / week / month), category breakdown, bestsellers, inventory turnover, CSV export

---

## Tech Stack

| Category         | Technology                     | Purpose                                            |
|------------------|--------------------------------|----------------------------------------------------|
| Framework        | Next.js 14 (App Router)        | SSR / SSG, routing, React Server Components        |
| Language         | TypeScript 5.x                 | End-to-end type safety                             |
| Styling          | Tailwind CSS 3.x               | Utility-first CSS                                  |
| UI Components    | shadcn/ui                      | Accessible, composable component primitives        |
| Authentication   | NextAuth.js v5                 | JWT sessions, Google OAuth, RBAC middleware        |
| Forms            | React Hook Form + Zod          | Schema-validated forms with real-time feedback     |
| Payments UI      | Stripe Elements                | Hosted card UI — no card data on our servers       |
| State            | React Context + Server State   | Cart, wishlist, session state                      |

---

## Project Structure

```text
ecom-fr/
├── .github/
│   ├── ISSUE_TEMPLATE/
│   │   ├── bug_report.md
│   │   ├── feature_request.md
│   │   └── config.yml
│   ├── PULL_REQUEST_TEMPLATE.md
│   └── workflows/
│       └── ci.yml
├── app/
│   ├── (storefront)/               # Public customer routes
│   │   ├── page.tsx                # Homepage
│   │   ├── shop/
│   │   │   ├── page.tsx            # All-products listing
│   │   │   └── [category]/page.tsx # Category listing
│   │   ├── product/[slug]/page.tsx # Product detail
│   │   ├── cart/page.tsx
│   │   ├── checkout/page.tsx
│   │   └── account/
│   │       ├── page.tsx            # Customer dashboard
│   │       ├── orders/page.tsx
│   │       └── wishlist/page.tsx
│   ├── (admin)/                    # Role-gated admin routes
│   │   └── admin/
│   │       ├── page.tsx            # Dashboard
│   │       ├── products/
│   │       │   ├── page.tsx
│   │       │   └── new/page.tsx
│   │       ├── inventory/page.tsx
│   │       ├── orders/page.tsx
│   │       ├── customers/page.tsx  # Admin only
│   │       └── reports/page.tsx    # Admin only
│   ├── layout.tsx
│   └── globals.css
├── components/
│   ├── ui/                         # shadcn/ui base primitives
│   ├── storefront/                 # Storefront-specific components
│   └── admin/                      # Admin-specific components
├── hooks/                          # Custom React hooks
├── lib/
│   ├── auth.ts                     # NextAuth config
│   └── utils.ts
├── types/                          # Shared TypeScript types
├── public/
├── middleware.ts                   # Server-side RBAC
├── CHANGELOG.md
├── CODE_OF_CONDUCT.md
├── CONTRIBUTING.md
├── LICENSE
└── SECURITY.md
```

---

## Getting Started

### Prerequisites

- **Node.js** >= 18.x — [Download](https://nodejs.org)
- **npm** >= 9.x or **yarn** >= 1.22
- **Backend running** — follow setup in [`ecom-br`](https://github.com/MuhammadOmerAbid/ecom-br)

### Installation

```bash
git clone https://github.com/MuhammadOmerAbid/ecom-fr.git
cd ecom-fr
npm install
```

### Environment Variables

Copy the example file and fill in your values:

```bash
cp .env.example .env.local
```

| Variable                              | Required | Description                                     |
|---------------------------------------|----------|-------------------------------------------------|
| `NEXT_PUBLIC_APP_URL`                 | Yes      | Public URL of this app (e.g. `http://localhost:3000`) |
| `NEXTAUTH_URL`                        | Yes      | Same as `NEXT_PUBLIC_APP_URL`                   |
| `NEXTAUTH_SECRET`                     | Yes      | Random 32-char string — `openssl rand -base64 32` |
| `GOOGLE_CLIENT_ID`                    | Yes      | Google OAuth client ID                          |
| `GOOGLE_CLIENT_SECRET`                | Yes      | Google OAuth client secret                      |
| `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`  | Yes      | Stripe publishable key (`pk_test_...`)          |
| `NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME`   | Yes      | Cloudinary cloud name (for image display)       |
| `NEXT_PUBLIC_API_URL`                 | Yes      | Backend API base URL (`http://localhost:3001/api`) |

> **Never commit `.env.local`.** All production secrets are managed in Vercel environment variables.

### Running Locally

```bash
# Start development server with hot reload
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

---

## Pages and Routes

### Customer Storefront (public)

| Route                  | Page                    | Auth         |
|------------------------|-------------------------|--------------|
| `/`                    | Homepage                | –            |
| `/shop`                | All Products            | –            |
| `/shop/[category]`     | Category Listing        | –            |
| `/product/[slug]`      | Product Detail          | –            |
| `/cart`                | Shopping Cart           | –            |
| `/checkout`            | Checkout (Stripe)       | Guest OK     |
| `/account`             | Customer Dashboard      | Customer     |
| `/account/orders`      | Order History           | Customer     |
| `/account/wishlist`    | Wishlist                | Customer     |

### Admin Panel (role-gated — server middleware)

| Route                  | Page                    | Minimum Role |
|------------------------|-------------------------|--------------|
| `/admin`               | Dashboard Overview      | Staff        |
| `/admin/products`      | Product List            | Staff        |
| `/admin/products/new`  | Create Product          | Staff        |
| `/admin/inventory`     | Inventory Management    | Staff        |
| `/admin/orders`        | Order Queue             | Staff        |
| `/admin/customers`     | Customer List           | Admin        |
| `/admin/reports`       | Analytics and Reports   | Admin        |

---

## Design System

Built on **Tailwind CSS + shadcn/ui**:

- **Mobile-first** — minimum supported viewport 320 px (storefront); 1024 px (admin)
- **Touch targets** — all interactive elements ≥ 44 × 44 px
- **Accessibility** — WCAG 2.1 AA target; shadcn/ui components are keyboard-navigable
- **Performance** — Lighthouse score ≥ 80 on mobile for Performance, Accessibility, and SEO
- **Theming** — CSS custom properties in `globals.css`; Tailwind config in `tailwind.config.ts`

---

## Scripts

| Command           | Description                              |
|-------------------|------------------------------------------|
| `npm run dev`     | Start development server (port 3000)     |
| `npm run build`   | Production build                         |
| `npm start`       | Start production server                  |
| `npm run lint`    | Run ESLint                               |
| `npm run format`  | Run Prettier formatter                   |
| `npm run test`    | Run unit and integration tests           |
| `npm run typecheck` | Run TypeScript compiler check          |

---

## Deployment

The app is deployed to **Vercel** via Git integration.

| Branch  | Environment | URL                          |
|---------|-------------|------------------------------|
| `main`  | Production  | `https://decor.yourdomain.com` |
| `dev`   | Staging     | `https://staging.decor.yourdomain.com` |
| `feat/*`| Preview     | Auto-generated per PR        |

```bash
# Manual deploy via Vercel CLI
npx vercel --prod
```

Ensure all environment variables are configured in the Vercel project dashboard before deploying.

---

## Contributing

We welcome contributions! Please read [CONTRIBUTING.md](CONTRIBUTING.md) for the development workflow, branch naming conventions, commit message format, and pull request process.

**Quick links:**
- [Open a bug report](https://github.com/MuhammadOmerAbid/ecom-fr/issues/new?template=bug_report.md)
- [Request a feature](https://github.com/MuhammadOmerAbid/ecom-fr/issues/new?template=feature_request.md)
- [Code of Conduct](CODE_OF_CONDUCT.md)

---

## License

Distributed under the MIT License. See [LICENSE](LICENSE) for details.

---

<div align="center">
  <sub>Built for Muhammad Omer Abid · Powered by Next.js + Vercel</sub>
</div>
