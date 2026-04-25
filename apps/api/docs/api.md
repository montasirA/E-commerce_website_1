# API Overview

## Base URL

`/api`

## Core endpoints

- `POST /auth/login`: issue a JWT for admin or customer sessions
- `POST /auth/register`: create a customer account
- `GET /products`: list products for catalog pages
- `GET /products/featured`: featured merchandising rail
- `GET /products/:slug`: product detail payload
- `GET /orders`: admin order feed
- `GET /orders/:id/tracking`: customer order tracking timeline
- `GET /customers`: admin customer list
- `GET /admin/dashboard`: revenue, AOV, review queue, and inventory health metrics
- `GET /admin/coupons`: coupon management feed
- `POST /payments/stripe/intent`: Stripe intent creation hook
- `POST /payments/sslcommerz/session`: SSLCommerz checkout hook

## Recommended next backend steps

1. Add PostgreSQL query layer or ORM repository implementation.
2. Introduce role-based auth middleware for customer and admin access.
3. Persist carts, wishlists, reviews, and newsletter subscriptions.
4. Add transactional order creation and webhook-based payment reconciliation.
5. Generate OpenAPI docs and client SDKs for frontend consumption.
