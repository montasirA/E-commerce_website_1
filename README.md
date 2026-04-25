# Atelier Noir

Atelier Noir is a premium full-stack fashion commerce starter designed to feel editorial, modern, and production-oriented from day one.

## Stack

- Frontend: Next.js App Router, React, Tailwind CSS, TypeScript
- Backend: Node.js, Express.js, TypeScript
- Database: PostgreSQL-ready schema and seed contract
- Auth: JWT-ready API contracts
- Payments: Stripe / SSLCommerz service adapters

## Structure

- `apps/web`: storefront, account area, and admin dashboard UI
- `apps/api`: REST API, auth/product/order/customer modules, and PostgreSQL schema

## Local setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Start the frontend:

   ```bash
   npm run dev:web
   ```

3. Start the backend:

   ```bash
   npm run dev:api
   ```

## Environment

Use these files as a starting point:

- `apps/web/.env.example`
- `apps/api/.env.example`

## Included experience

- Premium homepage with hero storytelling, editorial lookbook, journal, and newsletter
- Product listing, filters, product detail, cart, checkout, account, and tracking-oriented surfaces
- Admin dashboard for analytics, orders, inventory, reviews, banners, and customers
- Reusable commerce data model and API contracts
- SEO metadata, responsive layouts, motion polish, and image optimization-ready setup

