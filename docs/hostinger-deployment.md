# Hostinger Deployment

This project deploys as two Node.js web apps plus managed services.

## Apps

1. Storefront
   - Hostinger app type: Node.js Web App / Next.js
   - App root: `apps/storefront`
   - Install command: `npm install`
   - Build command: `npm run build`
   - Start command: `npm run start`
   - Entry file: `server.js`
   - Node version: `20.x` or `22.x`

2. Medusa backend
   - Hostinger app type: Node.js Web App / Other or backend Node.js
   - App root: `apps/medusa`
   - Install command: `npm install`
   - Build command: `npm run build`
   - Start command: `npm run start`
   - Node version: `20.x` or `22.x`

If the Hostinger plan allows only one Node.js app, keep the storefront on Hostinger and deploy Medusa to a managed Node host. Medusa must have persistent PostgreSQL and Redis.

If Hostinger forces the GitHub deployment root to `./`, use:

- Build command: `npm --workspace apps/storefront run build`
- Start command: `node server.js`
- Entry file: `server.js`
- Output directory: `apps/storefront/.next`

## Required Managed Services

- PostgreSQL database
- Redis
- Razorpay account
- Email provider: Resend or SendGrid
- WhatsApp Cloud API or WhatsApp provider
- Sanity project for CMS content

## Storefront Environment

Use `apps/storefront/.env.hostinger.example` as the starting point.

Required:

- `NEXT_PUBLIC_MEDUSA_BACKEND_URL`
- `NEXT_PUBLIC_MEDUSA_PUBLISHABLE_KEY`
- `NEXT_PUBLIC_MEDUSA_REGION_ID`

Optional until Sanity goes live:

- `NEXT_PUBLIC_SANITY_PROJECT_ID`
- `NEXT_PUBLIC_SANITY_DATASET`
- `SANITY_API_READ_TOKEN`

## Medusa Environment

Use `apps/medusa/.env.hostinger.example` as the starting point.

Required:

- `DATABASE_URL`
- `REDIS_URL`
- `JWT_SECRET`
- `COOKIE_SECRET`
- `STORE_CORS`
- `ADMIN_CORS`
- `AUTH_CORS`
- `MEDUSA_BACKEND_URL`
- `RAZORPAY_KEY_ID`
- `RAZORPAY_KEY_SECRET`
- `RAZORPAY_WEBHOOK_SECRET`
- `BUSINESS_ORDER_EMAIL`

For live emails:

- `EMAIL_PROVIDER=resend` with `RESEND_API_KEY`
- or `EMAIL_PROVIDER=sendgrid` with `SENDGRID_API_KEY`

For WhatsApp:

- `WHATSAPP_ACCESS_TOKEN`
- `WHATSAPP_PHONE_NUMBER_ID`
- `WHATSAPP_TEMPLATE_NAME`
- `WHATSAPP_TEMPLATE_LANGUAGE`

## Hostinger hPanel Steps

1. Open Hostinger hPanel.
2. Go to Websites.
3. Add Website.
4. Choose Node.js Web App.
5. Import the GitHub repository or upload compressed files.
6. Create the storefront app first.
7. Set app root to `apps/storefront`.
8. Import/paste the storefront env variables.
9. Deploy and confirm the website loads.
10. Create the Medusa backend app if the plan supports another Node app.
11. Set app root to `apps/medusa`.
12. Import/paste Medusa env variables.
13. Deploy and confirm `/health` returns OK.
14. Update storefront `NEXT_PUBLIC_MEDUSA_BACKEND_URL` to the deployed Medusa URL.
15. Redeploy storefront.

## After Deploy

- Run Medusa migrations against production database.
- Seed or import real catalog data.
- Create a new admin user and delete/replace local dev credentials.
- Add live Razorpay webhook URL in Razorpay dashboard.
- Test payment success, failure, abandoned checkout, email, WhatsApp, and admin order view.
