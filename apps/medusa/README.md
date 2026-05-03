# Medusa Backend

This app owns commerce operations: products, variants, inventory, customers, carts, orders, discounts, regions, tax, fulfillment, and Medusa Admin.

## Required Managed Services

- PostgreSQL
- Redis
- Razorpay account with test and live keys

## Commands

```bash
npm --workspace apps/medusa install
npm --workspace apps/medusa run dev
npm --workspace apps/medusa run seed
```

## Notes

The Razorpay provider module is a focused starting point. Before live payments, finish webhook signature verification, map Razorpay payment states to Medusa order states, and run Razorpay test-mode success/failure cases.
