# Deployment Guide

## Hostinger Without VPS

1. Use a Hostinger Business Web Hosting or Cloud plan with Node.js app support.
2. Deploy `apps/storefront` as the public Node.js app.
3. If the plan supports multiple Node.js apps, deploy `apps/medusa` as the API/admin app.
4. If only one Node.js app is available, keep the storefront on Hostinger and run Medusa on a managed Node host, or upgrade the Hostinger plan.
5. Use external managed PostgreSQL and Redis for Medusa.
6. Keep Sanity hosted by Sanity.
7. Point DNS:
   - `abhirashmi.com` to the storefront
   - `api.abhirashmi.com` to Medusa
   - optional `studio.abhirashmi.com` to Sanity Studio

## Environment Variables

Use `.env.example` as the source of truth. Never commit real Razorpay, database, Redis, JWT, or Sanity tokens.

## Payment Verification

Razorpay must be verified server-side through signed webhooks before marking orders as paid. Do not trust only the browser callback.

## References

- Medusa config docs: https://docs.medusajs.com/learn/configurations/medusa-config
- Medusa payment provider docs: https://docs.medusajs.com/resources/commerce-modules/payment/payment-provider
- Sanity config docs: https://www.sanity.io/docs/config-api-reference
- Razorpay docs: https://razorpay.com/docs/
