# Test Plan

## Storefront

- Home page renders hero, category vault, bestseller products, purpose cards, story section, and footer.
- Shop page renders filters and product grid.
- Product page renders variant/quantity controls and adds products to the cart.
- Cart page updates quantities, removes items, and recalculates subtotal, shipping, GST, and total.
- Checkout page captures India and global address fields and shows order summary.
- Corporate and gift hamper pages render enquiry and curated collections.

## Commerce Backend

- Medusa starts with PostgreSQL and Redis configured.
- Seed script creates starter products.
- Region setup includes India INR and at least one global region.
- Cart creation, line item update, shipping selection, discount code, tax, order completion, and inventory deduction work through Medusa APIs.

## Payments

- Razorpay test order is created server-side.
- Browser checkout receives only public key/order data.
- Webhook signature is verified before marking payment captured.
- Success, failure, abandoned checkout, refund, and duplicate webhook events are handled idempotently.

## CMS

- Sanity Studio opens with landing page, product story, and corporate content schemas.
- Homepage hero and editorial sections can be edited and previewed.
- Product story content can be attached by Medusa product handle.

## Deployment

- Hostinger Node app starts the storefront with production environment variables.
- Medusa API is reachable from the storefront domain.
- Sanity and Razorpay webhooks reach public HTTPS endpoints.
- SSL, redirects, and domain routing work for `abhirashmi.com` and `api.abhirashmi.com`.
