-- DoMyPooja database schema (Neon / PostgreSQL)
-- Safe to run more than once (all statements are idempotent).

create table if not exists users (
  id                  uuid primary key default gen_random_uuid(),
  full_name           text not null,
  email               text not null,
  phone               text not null,
  password_hash       text not null,
  address_line        text,
  area                text,
  city                text not null default 'Bengaluru',
  pincode             text,
  preferred_language  text not null default 'Kannada',
  gotra               text,
  nakshatra           text,
  free_muhurtam_used  boolean not null default false,
  created_at          timestamptz not null default now(),
  last_login_at       timestamptz
);

create unique index if not exists users_email_key on users (lower(email));
create index if not exists users_phone_idx on users (phone);

create table if not exists cart_items (
  id            uuid primary key default gen_random_uuid(),
  user_id       uuid not null references users(id) on delete cascade,
  service_id    text not null,
  service_name  text not null,
  package_name  text,
  price_range   text,
  created_at    timestamptz not null default now(),
  unique (user_id, service_id)
);

create sequence if not exists order_no_seq start 1001;

create table if not exists orders (
  id                       uuid primary key default gen_random_uuid(),
  order_no                 text not null unique,
  user_id                  uuid not null references users(id) on delete cascade,
  status                   text not null default 'requested'
                           check (status in ('requested','confirmed','completed','cancelled')),
  ceremony_date            date,
  ceremony_time            text,
  venue_address            text not null,
  area                     text,
  city                     text not null default 'Bengaluru',
  pincode                  text,
  language                 text not null,
  saamagri_opted           boolean not null default false,
  alankara_opted           boolean not null default false,
  free_muhurtam_requested  boolean not null default false,
  notes                    text,
  created_at               timestamptz not null default now(),
  updated_at               timestamptz not null default now()
);

create index if not exists orders_user_idx on orders (user_id, ceremony_date desc);

create table if not exists order_items (
  id            uuid primary key default gen_random_uuid(),
  order_id      uuid not null references orders(id) on delete cascade,
  service_id    text not null,
  service_name  text not null,
  package_name  text,
  price_range   text
);

create index if not exists order_items_order_idx on order_items (order_id);

-- ===== Shop + admin (physical products) =====

alter table cart_items add column if not exists item_type  text not null default 'service';
alter table cart_items add column if not exists product_id text;
alter table cart_items add column if not exists quantity   int  not null default 1;

alter table orders add column if not exists quoted_amount  int;
alter table orders add column if not exists payment_status text not null default 'pending';

create table if not exists products (
  id               text primary key,
  name             text not null,
  category         text not null,
  description      text not null default '',
  price            int  not null check (price >= 0),
  mrp              int,
  stock            int  not null default 0 check (stock >= 0),
  images           text[] not null default '{}',
  related_service  text,
  featured         boolean not null default false,
  active           boolean not null default true,
  created_at       timestamptz not null default now(),
  updated_at       timestamptz not null default now()
);
create index if not exists products_category_idx on products (category);

create table if not exists product_images (
  id            uuid primary key default gen_random_uuid(),
  content_type  text not null,
  data_b64      text not null,
  created_at    timestamptz not null default now()
);

create sequence if not exists shop_order_seq start 5001;

create table if not exists shop_orders (
  id              uuid primary key default gen_random_uuid(),
  order_no        text not null unique,
  user_id         uuid not null references users(id) on delete cascade,
  status          text not null default 'placed'
                  check (status in ('placed','confirmed','shipped','delivered','cancelled')),
  payment_status  text not null default 'pending'
                  check (payment_status in ('pending','paid','refunded')),
  full_name       text not null,
  phone           text not null,
  address_line    text not null,
  area            text,
  city            text not null,
  state           text,
  pincode         text not null,
  notes           text,
  subtotal        int  not null default 0,
  created_at      timestamptz not null default now(),
  updated_at      timestamptz not null default now()
);
create index if not exists shop_orders_user_idx on shop_orders (user_id, created_at desc);

create table if not exists shop_order_items (
  id           uuid primary key default gen_random_uuid(),
  order_id     uuid not null references shop_orders(id) on delete cascade,
  product_id   text not null,
  name         text not null,
  unit_price   int  not null,
  quantity     int  not null check (quantity > 0),
  image        text
);
create index if not exists shop_order_items_idx on shop_order_items (order_id);

-- Mobile app push notification tokens (Capacitor)
create table if not exists push_tokens (
  token       text primary key,
  user_id     uuid not null references users(id) on delete cascade,
  platform    text not null check (platform in ('ios','android')),
  created_at  timestamptz not null default now(),
  updated_at  timestamptz not null default now()
);
create index if not exists push_tokens_user_idx on push_tokens (user_id);

-- Clerk sign-in: link local users to Clerk accounts
alter table users add column if not exists clerk_user_id text;
create unique index if not exists users_clerk_user_id_key on users (clerk_user_id) where clerk_user_id is not null;
