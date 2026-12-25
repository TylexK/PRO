-- Esquema para el menu y los pedidos de La Esquina.
-- Ejecutar en Supabase Dashboard > SQL Editor.

create table if not exists public.categories (
  id text primary key,
  name text not null unique,
  description text not null default '',
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.products (
  id text primary key,
  category_id text not null references public.categories(id) on update cascade,
  name text not null,
  description text not null default '',
  price integer not null check (price >= 0),
  tag text not null default '',
  image_url text not null default '',
  featured boolean not null default false,
  display_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.store_admins (
  user_id uuid primary key references auth.users(id) on delete cascade,
  username text not null unique check (username = 'ADMIN'),
  created_at timestamptz not null default now()
);

create table if not exists public.product_options (
  id uuid primary key default gen_random_uuid(),
  product_id text not null references public.products(id) on delete cascade,
  name text not null,
  extra_price integer not null default 0 check (extra_price >= 0),
  display_order integer not null default 0,
  active boolean not null default true,
  unique (product_id, name)
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text,
  customer_phone text,
  delivery_address text,
  customer_notes text not null default '',
  status text not null default 'pending'
    check (status in ('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled')),
  subtotal integer not null check (subtotal >= 0),
  total integer not null check (total >= 0),
  source text not null default 'whatsapp'
    check (source in ('whatsapp', 'website', 'phone', 'in_person')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id text references public.products(id) on delete set null,
  product_name text not null,
  quantity integer not null check (quantity > 0),
  base_price integer not null check (base_price >= 0),
  unit_price integer not null check (unit_price >= 0),
  line_total integer not null check (line_total >= 0),
  notes text not null default ''
);

create table if not exists public.order_item_options (
  id uuid primary key default gen_random_uuid(),
  order_item_id uuid not null references public.order_items(id) on delete cascade,
  option_name text not null,
  extra_price integer not null default 0 check (extra_price >= 0)
);

create index if not exists products_category_active_order_idx
  on public.products (category_id, active, display_order);
create index if not exists product_options_product_active_order_idx
  on public.product_options (product_id, active, display_order);
create index if not exists orders_created_at_idx on public.orders (created_at desc);
create index if not exists orders_status_created_at_idx on public.orders (status, created_at desc);
create index if not exists order_items_order_id_idx on public.order_items (order_id);

insert into public.categories (id, name, description, display_order) values
  ('salchipapas', 'Salchipapas', 'Papas crocantes, toppings generosos y salsas de la casa.', 1),
  ('hamburguesas', 'Hamburguesas', 'Clásicas, dobles y bien cargadas para calmar el antojo.', 2),
  ('perros', 'Perros calientes', 'Un clásico callejero con todos tus ingredientes favoritos.', 3),
  ('asados', 'Asados', 'A la parrilla y servidos con acompañamientos de la casa.', 4),
  ('sandwich-cubano', 'Sándwich cubano', 'Pan tostado con combinaciones llenas de sabor.', 5),
  ('aplastados', 'Aplastado', 'Doraditos, crujientes y con relleno generoso.', 6),
  ('arepas', 'Arepas', 'Arepas doradas, rellenas y hechas al momento.', 7),
  ('adicionales', 'Adicionales', 'Acompañamientos y extras para completar tu pedido.', 8),
  ('granizados', 'Granizados', 'Algo frío y refrescante para acompañar.', 9)
on conflict (id) do update set
  name = excluded.name,
  description = excluded.description,
  display_order = excluded.display_order;

insert into public.products
  (id, category_id, name, description, price, tag, image_url, featured, display_order)
values
  ('salchipapa', 'salchipapas', 'Salchipapa clásica', 'Papas crocantes, salchicha, salsas de la casa y ese toque que alegra el día.', 18000, 'La favorita', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', true, 1),
  ('salchipapa-ranchera', 'salchipapas', 'Salchipapa ranchera', 'Papas crocantes con salchicha, tocineta, maíz dulce y salsa de la casa.', 24000, 'Sabor ranchero', 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85', true, 2),
  ('salchipapa-mixta', 'salchipapas', 'Salchipapa mixta', 'Una mezcla generosa de salchicha, pollo, papitas y queso fundido.', 27000, 'Bien cargada', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 3),
  ('salchipapa-gratinada', 'salchipapas', 'Salchipapa gratinada', 'Papas, salchicha y una capa generosa de queso gratinado.', 26000, 'Quesito fundido', 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85', false, 4),
  ('salchipapa-familiar', 'salchipapas', 'Salchipapa para compartir', 'Porción grande con pollo, salchicha, queso y salsas para la mesa.', 34000, 'Para compartir', 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85', false, 5),
  ('hamburguesa', 'hamburguesas', 'Hamburguesa de la casa', 'Carne a la plancha, queso fundido, vegetales frescos y salsa especial.', 22000, 'Recomendada', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', true, 1),
  ('hamburguesa-doble-queso', 'hamburguesas', 'Doble queso', 'Doble carne a la plancha, doble queso cheddar y salsa especial.', 29000, 'Doble antojo', 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85', true, 2),
  ('hamburguesa-criolla', 'hamburguesas', 'Hamburguesa criolla', 'Carne jugosa, hogao de la casa, queso y vegetales frescos.', 26000, 'De la casa', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 3),
  ('hamburguesa-pollo', 'hamburguesas', 'Pollo crispy', 'Pollo apanado y crujiente, queso, lechuga y salsa cremosa.', 25000, 'Crujiente', 'https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85', false, 4),
  ('hamburguesa-especial', 'hamburguesas', 'Hamburguesa especial', 'Carne, jamón, queso, huevo, vegetales y salsa de la casa.', 30000, 'Bien completa', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', false, 5),
  ('hamburguesa-doble-carne', 'hamburguesas', 'Doble carne', 'Dos carnes a la plancha, queso cheddar y pan tostado.', 32000, 'Doble carne', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 6),
  ('perro', 'perros', 'Perro caliente', 'Salchicha, papitas, queso y salsas, en pan suave recién calentado.', 15000, 'Un clásico', 'https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85', false, 1),
  ('perro-especial', 'perros', 'Perro especial', 'Salchicha, jamón, queso, papitas y salsas en pan suave.', 19000, 'Un clásico', 'https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85', false, 2),
  ('perro-tocineta', 'perros', 'Perro con tocineta', 'Salchicha y tocineta crocante con queso y salsa de ajo.', 21000, 'Con tocineta', 'https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85', false, 3),
  ('papas', 'adicionales', 'Papas con todo', 'Papas doraditas con queso, salsas y una lluvia de toppings.', 14000, 'Para compartir', 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85', false, 1),
  ('picada-mixta', 'asados', 'Picada mixta', 'Carne a la parrilla, pollo, papa criolla y arepita para compartir.', 42000, 'A la parrilla', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 1),
  ('carne-asada', 'asados', 'Carne asada', 'Carne asada con papas, ensalada fresca y arepa.', 32000, 'A la parrilla', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 2),
  ('sandwich-cubano', 'sandwich-cubano', 'Sándwich cubano', 'Jamón, queso, carne, pepinillos y salsa en pan tostado.', 24000, 'Pan tostado', 'https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85', false, 1),
  ('aplasta-pollo', 'aplastados', 'Aplastado de pollo', 'Pan crujiente aplastado con pollo, queso y salsas.', 22000, 'Crujiente', 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85', false, 1),
  ('arepa-rellena', 'arepas', 'Arepa rellena', 'Arepa doradita rellena de carne, queso y hogao.', 17000, 'Hecha al momento', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 1),
  ('extra-queso', 'adicionales', 'Porción de queso', 'Una porción extra para acompañar tu pedido.', 3000, 'Adicional', 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85', false, 2),
  ('extra-tocineta', 'adicionales', 'Porción de tocineta', 'Tocineta crocante para agregarle más sabor al antojo.', 5000, 'Adicional', 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85', false, 3),
  ('granizado-maracuya', 'granizados', 'Granizado de maracuyá', 'Granizado frío de maracuyá, preparado al momento.', 9000, 'Bien frío', 'https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85', false, 1),
  ('granizado-fresa', 'granizados', 'Granizado de fresa', 'Granizado de fresa dulce y refrescante.', 9000, 'Bien frío', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85', false, 2)
on conflict (id) do update set
  category_id = excluded.category_id,
  name = excluded.name,
  description = excluded.description,
  price = excluded.price,
  tag = excluded.tag,
  image_url = excluded.image_url,
  featured = excluded.featured,
  display_order = excluded.display_order;

insert into public.product_options (product_id, name, extra_price, display_order)
values
  ('salchipapa', 'Sin cebolla', 0, 1), ('salchipapa', 'Extra queso', 2500, 2), ('salchipapa', 'Extra tocineta', 3500, 3),
  ('salchipapa-ranchera', 'Sin cebolla', 0, 1), ('salchipapa-ranchera', 'Extra queso', 2500, 2), ('salchipapa-ranchera', 'Carne desmechada', 4500, 3),
  ('salchipapa-mixta', 'Sin cebolla', 0, 1), ('salchipapa-mixta', 'Extra queso', 2500, 2), ('salchipapa-mixta', 'Extra pollo', 5000, 3),
  ('salchipapa-gratinada', 'Sin cebolla', 0, 1), ('salchipapa-gratinada', 'Extra queso', 2500, 2), ('salchipapa-gratinada', 'Extra tocineta', 3500, 3),
  ('salchipapa-familiar', 'Sin cebolla', 0, 1), ('salchipapa-familiar', 'Extra queso', 3000, 2), ('salchipapa-familiar', 'Extra pollo', 5000, 3),
  ('hamburguesa', 'Sin cebolla', 0, 1), ('hamburguesa', 'Extra queso', 2500, 2), ('hamburguesa', 'Carne extra', 6000, 3),
  ('hamburguesa-doble-queso', 'Sin cebolla', 0, 1), ('hamburguesa-doble-queso', 'Extra queso', 2500, 2), ('hamburguesa-doble-queso', 'Tocineta', 3500, 3),
  ('hamburguesa-criolla', 'Sin cebolla', 0, 1), ('hamburguesa-criolla', 'Extra queso', 2500, 2), ('hamburguesa-criolla', 'Carne extra', 6000, 3),
  ('hamburguesa-pollo', 'Sin cebolla', 0, 1), ('hamburguesa-pollo', 'Extra queso', 2500, 2), ('hamburguesa-pollo', 'Pollo extra', 5000, 3),
  ('hamburguesa-especial', 'Sin cebolla', 0, 1), ('hamburguesa-especial', 'Extra queso', 2500, 2), ('hamburguesa-especial', 'Carne extra', 6000, 3),
  ('hamburguesa-doble-carne', 'Sin cebolla', 0, 1), ('hamburguesa-doble-carne', 'Extra queso', 2500, 2), ('hamburguesa-doble-carne', 'Tocineta', 3500, 3),
  ('perro', 'Sin cebolla', 0, 1), ('perro', 'Extra queso', 2000, 2), ('perro', 'Extra tocineta', 3000, 3),
  ('perro-especial', 'Sin cebolla', 0, 1), ('perro-especial', 'Extra queso', 2000, 2), ('perro-especial', 'Extra tocineta', 3000, 3),
  ('perro-tocineta', 'Sin cebolla', 0, 1), ('perro-tocineta', 'Extra queso', 2000, 2), ('perro-tocineta', 'Más tocineta', 3000, 3),
  ('papas', 'Sin cebolla', 0, 1), ('papas', 'Extra queso', 2500, 2), ('papas', 'Extra tocineta', 3500, 3),
  ('picada-mixta', 'Sin cebolla', 0, 1), ('picada-mixta', 'Porción extra', 7000, 2),
  ('carne-asada', 'Sin cebolla', 0, 1), ('carne-asada', 'Porción extra', 7000, 2),
  ('sandwich-cubano', 'Sin pepinillos', 0, 1), ('sandwich-cubano', 'Extra queso', 2500, 2), ('sandwich-cubano', 'Extra jamón', 3500, 3),
  ('aplasta-pollo', 'Sin cebolla', 0, 1), ('aplasta-pollo', 'Extra queso', 2500, 2), ('aplasta-pollo', 'Pollo extra', 5000, 3),
  ('arepa-rellena', 'Sin cebolla', 0, 1), ('arepa-rellena', 'Extra queso', 2000, 2), ('arepa-rellena', 'Carne extra', 4500, 3),
  ('granizado-maracuya', 'Tamaño grande', 3000, 1), ('granizado-fresa', 'Tamaño grande', 3000, 1)
on conflict (product_id, name) do update set
  extra_price = excluded.extra_price,
  display_order = excluded.display_order;

alter table public.categories enable row level security;
alter table public.products enable row level security;
alter table public.store_admins enable row level security;
alter table public.product_options enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.order_item_options enable row level security;

drop policy if exists "Public can read active categories" on public.categories;
create policy "Public can read active categories"
  on public.categories for select to anon, authenticated using (active);

drop policy if exists "Public can read active products" on public.products;
create policy "Public can read active products"
  on public.products for select to anon, authenticated using (active);

drop policy if exists "Admins can read their store role" on public.store_admins;
create policy "Admins can read their store role"
  on public.store_admins for select to authenticated using (user_id = auth.uid());

drop policy if exists "Store admins can read all products" on public.products;
create policy "Store admins can read all products"
  on public.products for select to authenticated
  using (exists (select 1 from public.store_admins where user_id = auth.uid()));

drop policy if exists "Store admins can add products" on public.products;
create policy "Store admins can add products"
  on public.products for insert to authenticated
  with check (exists (select 1 from public.store_admins where user_id = auth.uid()));

drop policy if exists "Store admins can update products" on public.products;
create policy "Store admins can update products"
  on public.products for update to authenticated
  using (exists (select 1 from public.store_admins where user_id = auth.uid()))
  with check (exists (select 1 from public.store_admins where user_id = auth.uid()));

drop policy if exists "Public can read active product options" on public.product_options;
create policy "Public can read active product options"
  on public.product_options for select to anon, authenticated using (active);

grant usage on schema public to anon, authenticated;
grant select on public.categories, public.products, public.product_options to anon, authenticated;
grant select on public.store_admins to authenticated;
grant insert, update on public.products to authenticated;

-- Order tables intentionally have no public policies. Create orders through a
-- trusted Edge Function or other server-side endpoint, never with a service key in the browser.
