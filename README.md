# Studio Commerce

Full-stack modern eCommerce web application built with Next.js App Router, Tailwind CSS, MongoDB, Mongoose, Stripe test checkout, JWT admin auth, Framer Motion, and Three.js.

## Features

- Landing page with hero, categories, featured products, and motion-rich UI
- Product catalog with category, brand, and price filters
- Product detail page with image gallery, 3D preview, rating, and add-to-cart
- Persistent cart with checkout form and Stripe Checkout test flow
- Floating WhatsApp contact button
- JWT-protected admin panel for product CRUD and order management
- Product image upload support through admin forms
- MongoDB seed script that creates 360 catalog products
- Ready for Vercel deployment after environment setup

## Folder Structure

```text
src/
  app/                 App Router pages and route handlers
  components/          UI, storefront, cart, checkout, admin components
  lib/                 Database, auth, Stripe, queries, utilities
  models/              Mongoose models
  scripts/             Seed script
  store/               Zustand cart store
  types/               Shared TypeScript types
```

## Setup

1. Install dependencies:

```bash
npm install
```

2. Copy the environment template and update values:

```bash
cp .env.example .env.local
```

3. Required variables:

- `MONGODB_URI`
- `JWT_SECRET`
- `ADMIN_EMAIL`
- `ADMIN_PASSWORD`
- `NEXT_PUBLIC_APP_URL`
- `NEXT_PUBLIC_WHATSAPP_NUMBER`
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`
- `STRIPE_SECRET_KEY`

4. Seed the database:

```bash
npm run seed
```

5. Start development:

```bash
npm run dev
```

6. Open the app:

- Storefront: `http://localhost:3000`
- Admin login: `http://localhost:3000/admin/login`

## Stripe Test Checkout

- Card number: `4242 4242 4242 4242`
- Expiry: any future date
- CVC: any 3 digits
- ZIP: any valid value

## Deploy to Vercel

1. Push the repository to GitHub.
2. Import it into Vercel.
3. Add all environment variables from `.env.example`.
4. Set `NEXT_PUBLIC_APP_URL` to your production URL.
5. Deploy.
