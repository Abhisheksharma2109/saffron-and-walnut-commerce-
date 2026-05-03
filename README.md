# Saffron & Walnut Ecommerce

Production-ready implementation scaffold for the Saffron & Walnut gourmet gifting store.

## Apps

- `apps/storefront`: Next.js storefront matching the supplied design pack.
- `apps/medusa`: Medusa commerce backend skeleton for products, cart, orders, regions, fulfillment, and Razorpay payments.
- `apps/studio`: Sanity Studio schemas for editorial and merchandising content.

## Local Setup

Install Node.js 20+, then run:

```bash
npm install
npm run dev
```

Copy `.env.example` to each app as needed and fill the real service credentials before deployment.

For local storefront-only development:

```bash
cd apps/storefront
npm install --workspaces=false
npm run dev
```

For Medusa, provide a PostgreSQL `DATABASE_URL` in `apps/medusa/.env` first. Redis can be omitted for local development; Medusa will use in-memory session storage.

## Hostinger Deployment Shape

Hostinger without VPS should run the storefront as a Node.js app. If the plan supports a second Node app, run Medusa separately on Hostinger too. PostgreSQL, Redis, Sanity, and Razorpay should be managed external services.
# Deployment

Hostinger setup notes are in `docs/hostinger-deployment.md`.
