-- Branded Bangru Clothing - Supabase Schema
-- Run these in the Supabase SQL Editor. Keep service_role keys secret; never expose them in the frontend.

-- Enable extensions
create extension if not exists "pgcrypto";

-- Profiles (extends auth.users)
create table public.profiles (
  id uuid references auth.users on delete cascade primary key,
  full_name text,
  email text,
  avatar_url text,
  role text default 'customer' check (role in ('customer', 'admin')),
  created_at timestamptz default now()
);

alter table public.profiles enable row level security;

create policy "Public profiles are viewable by everyone"
  on public.profiles for select using ( true );

create policy "Users can update own profile"
  on public.profiles for update using ( auth.uid() = id );

-- Categories
create table public.categories (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  slug text not null unique,
  description text,
  created_at timestamptz default now()
);

alter table public.categories enable row level security;
create policy "Categories are viewable by everyone" on public.categories for select using ( true );
create policy "Admins manage categories" on public.categories for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Products
create table public.products (
  id uuid default gen_random_uuid() primary key,
  name text not null,
  description text,
  price numeric not null check (price >= 0),
  discount_price numeric check (discount_price >= 0 and discount_price < price),
  category_id uuid references public.categories(id),
  gender text check (gender in ('men', 'women', 'unisex')),
  stock_quantity integer default 0 check (stock_quantity >= 0),
  rating numeric default 0 check (rating >= 0 and rating <= 5),
  reviews_count integer default 0 check (reviews_count >= 0),
  new_arrival boolean default false,
  best_seller boolean default false,
  fabric text,
  care_instructions text,
  delivery_info text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.products enable row level security;
create policy "Products are viewable by everyone" on public.products for select using ( true );
create policy "Admins manage products" on public.products for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Product variants (size/color combinations)
create table public.product_variants (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade,
  size text not null,
  color text not null,
  stock_quantity integer default 0 check (stock_quantity >= 0),
  sku text unique,
  unique (product_id, size, color)
);

alter table public.product_variants enable row level security;
create policy "Variants are viewable by everyone" on public.product_variants for select using ( true );
create policy "Admins manage variants" on public.product_variants for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Product images
create table public.product_images (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade,
  url text not null,
  alt text,
  position integer default 0,
  is_primary boolean default false,
  created_at timestamptz default now()
);

alter table public.product_images enable row level security;
create policy "Product images are viewable by everyone" on public.product_images for select using ( true );
create policy "Admins manage product images" on public.product_images for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Carts
create table public.carts (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id) on delete cascade,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.carts enable row level security;
create policy "Users manage own cart" on public.carts for all using ( auth.uid() = user_id );

create table public.cart_items (
  id uuid default gen_random_uuid() primary key,
  cart_id uuid references public.carts(id) on delete cascade,
  product_id uuid references public.products(id) on delete cascade,
  variant_id uuid references public.product_variants(id),
  quantity integer default 1 check (quantity > 0),
  created_at timestamptz default now()
);

alter table public.cart_items enable row level security;
create policy "Users manage own cart items" on public.cart_items for all using (
  exists (select 1 from public.carts where id = cart_id and user_id = auth.uid())
);

-- Orders
create table public.orders (
  id uuid default gen_random_uuid() primary key,
  user_id uuid references auth.users(id),
  order_number text unique,
  customer_name text,
  customer_email text,
  customer_phone text,
  shipping_address text,
  city text,
  pincode text,
  subtotal numeric not null,
  shipping numeric default 0,
  tax numeric default 0,
  total numeric not null,
  payment_status text default 'pending' check (payment_status in ('pending', 'paid', 'failed', 'refunded')),
  order_status text default 'pending' check (order_status in ('pending', 'processing', 'shipped', 'delivered', 'cancelled')),
  payment_method text,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

alter table public.orders enable row level security;
create policy "Users view own orders" on public.orders for select using ( auth.uid() = user_id );
create policy "Admins manage orders" on public.orders for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Order items
create table public.order_items (
  id uuid default gen_random_uuid() primary key,
  order_id uuid references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  variant_id uuid references public.product_variants(id),
  name text not null,
  price numeric not null,
  quantity integer not null check (quantity > 0),
  size text,
  color text
);

alter table public.order_items enable row level security;
create policy "Users view own order items" on public.order_items for select using (
  exists (select 1 from public.orders where id = order_id and user_id = auth.uid())
);
create policy "Admins manage order items" on public.order_items for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Reviews
create table public.reviews (
  id uuid default gen_random_uuid() primary key,
  product_id uuid references public.products(id) on delete cascade,
  user_id uuid references auth.users(id),
  rating integer not null check (rating >= 1 and rating <= 5),
  title text,
  comment text,
  created_at timestamptz default now()
);

alter table public.reviews enable row level security;
create policy "Reviews are viewable by everyone" on public.reviews for select using ( true );
create policy "Users manage own reviews" on public.reviews for all using ( auth.uid() = user_id );

-- Coupons
create table public.coupons (
  id uuid default gen_random_uuid() primary key,
  code text unique not null,
  discount_type text check (discount_type in ('percentage', 'fixed')),
  discount_value numeric not null check (discount_value > 0),
  min_order numeric default 0,
  max_uses integer,
  used_count integer default 0,
  expires_at timestamptz,
  is_active boolean default true,
  created_at timestamptz default now()
);

alter table public.coupons enable row level security;
create policy "Active coupons are viewable by everyone" on public.coupons for select using ( is_active = true );
create policy "Admins manage coupons" on public.coupons for all using (
  exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
);

-- Storage bucket for product images (create via Supabase Dashboard -> Storage)
-- insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true);
