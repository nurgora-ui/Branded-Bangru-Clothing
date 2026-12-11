# Supabase Setup - Branded Bangru Clothing

## 1. Create a Supabase project
- Go to https://supabase.com and create a new project.
- Note your Project URL and anon public key.

## 2. Environment variables
Copy `.env.example` to `.env` and fill in your values:

```
VITE_SUPABASE_URL=https://your-project-ref.supabase.co
VITE_SUPABASE_ANON_KEY=your-anon-public-key
```

Never commit `.env`. Never expose the `service_role` key in frontend code.

## 3. Database schema
Run `supabase/schema.sql` in the Supabase SQL Editor. This creates:
- `profiles` (extends auth.users, with role for admin/customer)
- `categories`, `products`, `product_variants`, `product_images`
- `carts`, `cart_items`, `orders`, `order_items`
- `reviews`, `coupons`
- Row Level Security (RLS) policies on all tables

## 4. Storage
Create a public bucket named `product-images` in Supabase Storage for product image uploads (admin panel).

## 5. Admin access
The admin panel (`/admin`) restricts access to `admin@brandeddangru.com`. Insert a profile with `role = 'admin'` for that email after signup, or update the `ADMIN_EMAIL` constant in `src/pages/Admin.jsx`.

## 6. Payments
Checkout is a frontend flow. Order data is persisted to localStorage in this build. Connect a payment provider (Stripe/Razorpay) and Supabase edge functions to process live payments. Keep secret keys server-side only.

## 7. Run locally
```
npm install
npm run dev
```

Then open `http://localhost:5173`.

## Scripts
- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run preview` — preview production build
