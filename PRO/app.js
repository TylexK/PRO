const fallbackProducts = [
  {
    id: "salchipapa",
    name: "Salchipapa clásica",
    category: "Salchipapas",
    description: "Papas crocantes, salchicha, salsas de la casa y ese toque que alegra el día.",
    price: 18000,
    tag: "La favorita",
    featured: true,
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Extra tocineta", price: 3500 }
    ]
  },
  {
    id: "salchipapa-ranchera",
    name: "Salchipapa ranchera",
    category: "Salchipapas",
    description: "Papas crocantes con salchicha, tocineta, maíz dulce y salsa de la casa.",
    price: 24000,
    tag: "Sabor ranchero",
    featured: true,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Carne desmechada", price: 4500 }
    ]
  },
  {
    id: "salchipapa-mixta",
    name: "Salchipapa mixta",
    category: "Salchipapas",
    description: "Una mezcla generosa de salchicha, pollo, papitas y queso fundido.",
    price: 27000,
    tag: "Bien cargada",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Extra pollo", price: 5000 }
    ]
  },
  {
    id: "salchipapa-gratinada",
    name: "Salchipapa gratinada",
    category: "Salchipapas",
    description: "Papas, salchicha y una capa generosa de queso gratinado.",
    price: 26000,
    tag: "Quesito fundido",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Extra tocineta", price: 3500 }
    ]
  },
  {
    id: "salchipapa-familiar",
    name: "Salchipapa para compartir",
    category: "Salchipapas",
    description: "Porción grande con pollo, salchicha, queso y salsas para la mesa.",
    price: 34000,
    tag: "Para compartir",
    image: "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 3000 },
      { name: "Extra pollo", price: 5000 }
    ]
  },
  {
    id: "hamburguesa",
    name: "Hamburguesa de la casa",
    category: "Hamburguesas",
    description: "Carne a la plancha, queso fundido, vegetales frescos y salsa especial.",
    price: 22000,
    tag: "Recomendada",
    featured: true,
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Carne extra", price: 6000 }
    ]
  },
  {
    id: "hamburguesa-doble-queso",
    name: "Doble queso",
    category: "Hamburguesas",
    description: "Doble carne a la plancha, doble queso cheddar y salsa especial.",
    price: 29000,
    tag: "Doble antojo",
    featured: true,
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Tocineta", price: 3500 }
    ]
  },
  {
    id: "hamburguesa-criolla",
    name: "Hamburguesa criolla",
    category: "Hamburguesas",
    description: "Carne jugosa, hogao de la casa, queso y vegetales frescos.",
    price: 26000,
    tag: "De la casa",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Carne extra", price: 6000 }
    ]
  },
  {
    id: "hamburguesa-pollo",
    name: "Pollo crispy",
    category: "Hamburguesas",
    description: "Pollo apanado y crujiente, queso, lechuga y salsa cremosa.",
    price: 25000,
    tag: "Crujiente",
    image: "https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Pollo extra", price: 5000 }
    ]
  },
  {
    id: "hamburguesa-especial",
    name: "Hamburguesa especial",
    category: "Hamburguesas",
    description: "Carne, jamón, queso, huevo, vegetales y salsa de la casa.",
    price: 30000,
    tag: "Bien completa",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Carne extra", price: 6000 }
    ]
  },
  {
    id: "hamburguesa-doble-carne",
    name: "Doble carne",
    category: "Hamburguesas",
    description: "Dos carnes a la plancha, queso cheddar y pan tostado.",
    price: 32000,
    tag: "Doble carne",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Tocineta", price: 3500 }
    ]
  },
  {
    id: "perro",
    name: "Perro caliente",
    category: "Perros calientes",
    description: "Salchicha, papitas, queso y salsas, en pan suave recién calentado.",
    price: 15000,
    tag: "Un clásico",
    image: "https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2000 },
      { name: "Extra tocineta", price: 3000 }
    ]
  },
  {
    id: "perro-especial",
    name: "Perro especial",
    category: "Perros calientes",
    description: "Salchicha, jamón, queso, papitas y salsas en pan suave.",
    price: 19000,
    tag: "Un clásico",
    image: "https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2000 },
      { name: "Extra tocineta", price: 3000 }
    ]
  },
  {
    id: "perro-tocineta",
    name: "Perro con tocineta",
    category: "Perros calientes",
    description: "Salchicha y tocineta crocante con queso y salsa de ajo.",
    price: 21000,
    tag: "Con tocineta",
    image: "https://images.unsplash.com/photo-1613482084286-41f25b486fa2?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2000 },
      { name: "Más tocineta", price: 3000 }
    ]
  },
  {
    id: "papas",
    name: "Papas con todo",
    category: "Adicionales",
    description: "Papas doraditas con queso, salsas y una lluvia de toppings.",
    price: 14000,
    tag: "Para compartir",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Extra tocineta", price: 3500 }
    ]
  },
  {
    id: "picada-mixta",
    name: "Picada mixta",
    category: "Asados",
    description: "Carne a la parrilla, pollo, papa criolla y arepita para compartir.",
    price: 42000,
    tag: "A la parrilla",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Porción extra", price: 7000 }
    ]
  },
  {
    id: "carne-asada",
    name: "Carne asada",
    category: "Asados",
    description: "Carne asada con papas, ensalada fresca y arepa.",
    price: 32000,
    tag: "A la parrilla",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Porción extra", price: 7000 }
    ]
  },
  {
    id: "sandwich-cubano",
    name: "Sándwich cubano",
    category: "Sándwich cubano",
    description: "Jamón, queso, carne, pepinillos y salsa en pan tostado.",
    price: 24000,
    tag: "Pan tostado",
    image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin pepinillos", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Extra jamón", price: 3500 }
    ]
  },
  {
    id: "aplasta-pollo",
    name: "Aplastado de pollo",
    category: "Aplastado",
    description: "Pan crujiente aplastado con pollo, queso y salsas.",
    price: 22000,
    tag: "Crujiente",
    image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2500 },
      { name: "Pollo extra", price: 5000 }
    ]
  },
  {
    id: "arepa-rellena",
    name: "Arepa rellena",
    category: "Arepas",
    description: "Arepa doradita rellena de carne, queso y hogao.",
    price: 17000,
    tag: "Hecha al momento",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Sin cebolla", price: 0 },
      { name: "Extra queso", price: 2000 },
      { name: "Carne extra", price: 4500 }
    ]
  },
  {
    id: "extra-queso",
    name: "Porción de queso",
    category: "Adicionales",
    description: "Una porción extra para acompañar tu pedido.",
    price: 3000,
    tag: "Adicional",
    image: "https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?auto=format&fit=crop&w=900&q=85",
    options: []
  },
  {
    id: "extra-tocineta",
    name: "Porción de tocineta",
    category: "Adicionales",
    description: "Tocineta crocante para agregarle más sabor al antojo.",
    price: 5000,
    tag: "Adicional",
    image: "https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=85",
    options: []
  },
  {
    id: "granizado-maracuya",
    name: "Granizado de maracuyá",
    category: "Granizados",
    description: "Granizado frío de maracuyá, preparado al momento.",
    price: 9000,
    tag: "Bien frío",
    image: "https://images.unsplash.com/photo-1544145945-f90425340c7e?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Tamaño grande", price: 3000 }
    ]
  },
  {
    id: "granizado-fresa",
    name: "Granizado de fresa",
    category: "Granizados",
    description: "Granizado de fresa dulce y refrescante.",
    price: 9000,
    tag: "Bien frío",
    image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=85",
    options: [
      { name: "Tamaño grande", price: 3000 }
    ]
  }
];

let products = fallbackProducts;
let menuCategories = [
  {
    id: "salchipapas",
    name: "Salchipapas",
    icon: "fries",
    description: "Papas crocantes, toppings generosos y salsas de la casa."
  },
  {
    id: "hamburguesas",
    name: "Hamburguesas",
    icon: "burger",
    description: "Clásicas, dobles y bien cargadas para calmar el antojo."
  },
  {
    id: "perros",
    name: "Perros calientes",
    icon: "hotdog",
    description: "Un clásico callejero con todos tus ingredientes favoritos."
  },
  {
    id: "asados",
    name: "Asados",
    icon: "steak",
    description: "A la parrilla y servidos con acompañamientos de la casa."
  },
  {
    id: "sandwich-cubano",
    name: "Sándwich cubano",
    icon: "sandwich",
    description: "Pan tostado con combinaciones llenas de sabor."
  },
  {
    id: "aplastados",
    name: "Aplastado",
    icon: "aplastado",
    description: "Doraditos, crujientes y con relleno generoso."
  },
  {
    id: "arepas",
    name: "Arepas",
    icon: "arepa",
    description: "Arepas doradas, rellenas y hechas al momento."
  },
  {
    id: "adicionales",
    name: "Adicionales",
    icon: "plus",
    description: "Acompañamientos y extras para completar tu pedido."
  },
  {
    id: "granizados",
    name: "Granizados",
    icon: "drink",
    description: "Algo frío y refrescante para acompañar."
  }
];

// Escribe el número del negocio con código de país, solo dígitos (por ejemplo, 57 seguido del número).
const WHATSAPP_PHONE = "";
const cart = [];
const favoriteProducts = new Set();
let activeCategory = "Todos";
let featuredProducts = products.filter((product) => product.featured);
let featuredIndex = 0;
let carouselPaused = false;
const money = new Intl.NumberFormat("es-CO", {
  style: "currency",
  currency: "COP",
  maximumFractionDigits: 0
});
const supabaseSettings = window.LA_ESQUINA_SUPABASE;
const supabaseClient = window.supabase && supabaseSettings && supabaseSettings.url && supabaseSettings.publishableKey
  ? window.supabase.createClient(supabaseSettings.url, supabaseSettings.publishableKey)
  : null;

const productGrid = document.querySelector("#productGrid");
const categoryList = document.querySelector("#categoryList");
const mobileCategoryList = document.querySelector("#mobileCategoryList");
const cartItems = document.querySelector("#cartItems");
const cartEmpty = document.querySelector("#cartEmpty");
const cartTotal = document.querySelector("#cartTotal");
const cartCount = document.querySelector("#cartCount");
const cartPanel = document.querySelector("#cartPanel");
const whatsappButton = document.querySelector("#whatsappButton");
const headerCartCount = document.querySelector("#headerCartCount");
const headerCartButton = document.querySelector("#headerCartButton");
const catalogStatus = document.querySelector("#catalogStatus");
const adminOverlay = document.querySelector("#adminOverlay");
const adminEntryButton = document.querySelector("#adminEntryButton");
const adminLoginForm = document.querySelector("#adminLoginForm");
const adminLoginPanel = document.querySelector("#adminLoginPanel");
const adminLoginMessage = document.querySelector("#adminLoginMessage");
const adminPasswordInput = document.querySelector("#adminPassword");
const adminPasswordToggleButton = document.querySelector("#toggleAdminPassword");
const adminDashboard = document.querySelector("#adminDashboard");
const adminProductList = document.querySelector("#adminProductList");
const adminProductMessage = document.querySelector("#adminProductMessage");
const newProductForm = document.querySelector("#newProductForm");
const newProductCategory = document.querySelector("#newProductCategory");
const heroImage = document.querySelector("#heroImage");
const heroPrice = document.querySelector("#heroPrice");
const heroTag = document.querySelector("#heroTag");
const heroProductName = document.querySelector("#heroProductName");
const heroDots = document.querySelector("#heroDots");
const siteNav = document.querySelector("#siteNav");
const menuToggleButton = document.querySelector("#menuToggleButton");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function renderCategoryIcon(iconName) {
  const paths = {
    all: '<rect x="4" y="4" width="6" height="6" rx="1"/><rect x="14" y="4" width="6" height="6" rx="1"/><rect x="4" y="14" width="6" height="6" rx="1"/><rect x="14" y="14" width="6" height="6" rx="1"/>',
    fries: '<path d="M7 8 6 4m5 4V3m5 5 1-4M5 9h14l-2 11H7L5 9Z"/>',
    burger: '<path d="M4 10a8 8 0 0 1 16 0M3 11h18v3H3zM4 16h16v3H4z"/>',
    hotdog: '<path d="m5 16 10-10a4 4 0 0 1 5 5L10 21a4 4 0 0 1-5-5Z"/><path d="m8 16 8-8"/>',
    steak: '<path d="M3 12c2-6 7-9 13-7 4 1 6 4 5 8-1 5-7 8-12 7-4-1-8-4-6-8Z"/><circle cx="13" cy="12" r="2"/>',
    sandwich: '<path d="m4 8 16-4-4 8-12-4Zm0 0 12 4 4 8-16-4 4-8Z"/>',
    aplastado: '<path d="m4 8 16-4-4 8-12-4Zm0 0 12 4 4 8-16-4 4-8Z"/><path d="m7 10 8 2"/>',
    arepa: '<circle cx="12" cy="12" r="8"/><path d="M8 9c2-2 6-2 8 0m-9 5c3 2 7 2 10 0"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    drink: '<path d="M6 5h12l-1 15H7L6 5Zm3 0-1-2m6 2 1-2M9 10h6"/>'
  };
  return `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${paths[iconName] || paths.all}</svg>`;
}

async function loadSupabaseCatalog() {
  if (!supabaseClient) {
    throw new Error("Falta configurar el cliente público de Supabase.");
  }

  const [categoryResult, productResult, optionResult] = await Promise.all([
    supabaseClient.from("categories")
      .select("id, name, description, display_order")
      .eq("active", true)
      .order("display_order"),
    supabaseClient.from("products")
      .select("id, category_id, name, description, price, tag, image_url, featured, display_order")
      .eq("active", true)
      .order("display_order"),
    supabaseClient.from("product_options")
      .select("product_id, name, extra_price, display_order")
      .eq("active", true)
      .order("display_order")
  ]);

  if (categoryResult.error) throw categoryResult.error;
  if (productResult.error) throw productResult.error;
  if (optionResult.error) throw optionResult.error;
  if (!categoryResult.data.length || !productResult.data.length) {
    throw new Error("Supabase devolvió el catálogo vacío.");
  }

  const iconByCategoryId = {
    salchipapas: "fries",
    hamburguesas: "burger",
    perros: "hotdog",
    asados: "steak",
    "sandwich-cubano": "sandwich",
    aplastados: "aplastado",
    arepas: "arepa",
    adicionales: "plus",
    granizados: "drink"
  };
  const categoryById = new Map(categoryResult.data.map((category) => [category.id, category]));
  const optionsByProduct = new Map();
  optionResult.data.forEach((option) => {
    const options = optionsByProduct.get(option.product_id) || [];
    options.push({ name: option.name, price: option.extra_price });
    optionsByProduct.set(option.product_id, options);
  });
  const nextProducts = productResult.data
    .filter((product) => categoryById.has(product.category_id))
    .map((product) => ({
      id: product.id,
      name: product.name,
      category: categoryById.get(product.category_id).name,
      description: product.description,
      price: product.price,
      tag: product.tag,
      featured: product.featured,
      image: product.image_url,
      options: optionsByProduct.get(product.id) || []
    }));
  const nextFeaturedProducts = nextProducts.filter((product) => product.featured);
  if (!nextProducts.length || !nextFeaturedProducts.length) {
    throw new Error("El catálogo necesita productos y al menos un producto destacado.");
  }

  products = nextProducts;
  menuCategories = categoryResult.data.map((category) => ({
    id: category.id,
    name: category.name,
    description: category.description,
    icon: iconByCategoryId[category.id] || "all"
  }));
  featuredProducts = nextFeaturedProducts;
}

function renderHero() {
  const featuredProduct = featuredProducts[featuredIndex];
  heroImage.src = featuredProduct.image;
  heroImage.alt = featuredProduct.name;
  heroPrice.textContent = money.format(featuredProduct.price);
  heroTag.textContent = featuredProduct.tag.toUpperCase();
  heroProductName.textContent = featuredProduct.name;
  heroDots.innerHTML = featuredProducts.map((product, index) => `
    <button class="hero-dot${index === featuredIndex ? " is-active" : ""}" type="button"
      data-slide-index="${index}" aria-label="Ver ${escapeHtml(product.name)}"
      aria-pressed="${index === featuredIndex}"></button>
  `).join("");
}

function renderCategoryFilters() {
  const filters = [
    { name: "Todos", label: "Todo el menú", icon: "all", count: products.length },
    ...menuCategories.map((category) => ({
      name: category.name,
      label: category.name,
      icon: category.icon,
      count: products.filter((product) => product.category === category.name).length
    }))
  ];

  const markup = filters.map((filter) => `
    <button class="category-button${activeCategory === filter.name ? " is-active" : ""}"
      type="button" data-category="${escapeHtml(filter.name)}"
      aria-pressed="${activeCategory === filter.name}">
      <span class="category-icon">${renderCategoryIcon(filter.icon)}</span>
      <span class="category-label">${escapeHtml(filter.label)}</span>
      <span class="category-count">${filter.count}</span>
    </button>
  `).join("");
  categoryList.innerHTML = markup;
  mobileCategoryList.innerHTML = `<nav class="category-list" aria-label="Filtrar por categoría">${markup}</nav>`;
  document.querySelector("#favoritesLink").classList.toggle("is-active", activeCategory === "Favoritos");
}

function renderProductCard(product) {
  const isFavorite = favoriteProducts.has(product.id);
  return `
    <article class="product-card" data-product-id="${escapeHtml(product.id)}" data-category="${escapeHtml(product.category)}">
      <div class="product-image-wrap">
        <img class="product-image" src="${escapeHtml(product.image)}" alt="${escapeHtml(product.name)}" loading="lazy">
        <span class="product-tag">${escapeHtml(product.tag)}</span>
        <span class="image-price">${money.format(product.price)}</span>
        <button class="favorite-button" type="button" data-action="favorite"
          aria-label="${isFavorite ? "Quitar de" : "Agregar a"} favoritos: ${escapeHtml(product.name)}"
          aria-pressed="${isFavorite}">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20.8 8.8c0 4.1-8.8 10-8.8 10s-8.8-5.9-8.8-10a4.6 4.6 0 0 1 8.8-1.9 4.6 4.6 0 0 1 8.8 1.9Z"/></svg>
        </button>
      </div>
      <div class="product-body">
        <div class="product-title-row">
          <div>
            <span class="product-category">${escapeHtml(product.category)}</span>
            <h3>${escapeHtml(product.name)}</h3>
          </div>
        </div>
        <p class="product-description">${escapeHtml(product.description)}</p>
        <div class="custom-options">
          ${product.options.length ? `
            <fieldset class="option-group">
              <legend>Personaliza tu pedido</legend>
              <div class="option-list">
                ${product.options.map((option, index) => `
                  <label class="option-chip">
                    <input type="checkbox" data-option-index="${index}" aria-label="${escapeHtml(option.name)}">
                    <span>${escapeHtml(option.name)}${option.price ? ` + ${money.format(option.price)}` : ""}</span>
                  </label>
                `).join("")}
              </div>
            </fieldset>
          ` : ""}
          <label class="notes-label">
            ¿Alguna observación?
            <textarea class="notes-input" rows="1" maxlength="160" placeholder="Ej. salsas aparte"></textarea>
          </label>
        </div>
        <button class="add-button" type="button" data-action="add">
          <span aria-hidden="true">＋</span> Agregar al pedido
        </button>
      </div>
    </article>
  `;
}

function renderProducts() {
  const favoriteOnly = activeCategory === "Favoritos";
  const visibleCategories = menuCategories.filter((category) =>
    activeCategory === "Todos" || favoriteOnly || category.name === activeCategory
  );
  const visibleProducts = products.filter((product) =>
    activeCategory === "Todos"
      || (favoriteOnly ? favoriteProducts.has(product.id) : product.category === activeCategory)
  );

  document.querySelector("#menuCount").textContent = `${visibleProducts.length} opciones`;
  document.querySelector("#menu-title").textContent = activeCategory === "Todos"
    ? "¿Qué se te antoja?"
    : activeCategory === "Favoritos" ? "Mis favoritos" : activeCategory;

  if (visibleProducts.length === 0) {
    productGrid.innerHTML = `<div class="empty-menu"><span aria-hidden="true">♡</span><p>Aún no tienes favoritos.</p><span>Guarda un producto tocando el corazón.</span></div>`;
    return;
  }

  productGrid.innerHTML = visibleCategories.map((category) => {
    const categoryProducts = products.filter((product) =>
      product.category === category.name && (!favoriteOnly || favoriteProducts.has(product.id))
    );
    if (categoryProducts.length === 0) return "";

    return `
      <section class="menu-category" aria-labelledby="category-title-${category.id}">
        <div class="category-heading">
          <div>
            <p class="category-kicker">ELIGE TU FAVORITO</p>
            <h3 id="category-title-${category.id}">${escapeHtml(category.label || category.name)}</h3>
            <p class="category-description">${escapeHtml(category.description)}</p>
          </div>
          <span class="category-counter">${categoryProducts.length} ${categoryProducts.length === 1 ? "opción" : "opciones"}</span>
        </div>
        <div class="category-products">${categoryProducts.map(renderProductCard).join("")}</div>
      </section>
    `;
  }).join("");
}

function renderCart() {
  const itemCount = cart.reduce((total, item) => total + item.quantity, 0);
  const total = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);

  cartCount.textContent = String(itemCount);
  headerCartCount.textContent = String(itemCount);
  cartTotal.textContent = money.format(total);
  cartEmpty.hidden = cart.length > 0;
  cartItems.innerHTML = cart.map((item) => {
    const details = [
      ...item.options.map((option) => option.name),
      item.notes ? `Nota: ${item.notes}` : ""
    ].filter(Boolean);

    return `
      <div class="cart-item">
        <div class="cart-item-info">
          <p class="cart-item-name">${escapeHtml(item.name)}</p>
          ${details.length ? `<p class="cart-item-details">${details.map(escapeHtml).join(" · ")}</p>` : ""}
          <div class="quantity-controls" aria-label="Cantidad de ${escapeHtml(item.name)}">
            <button type="button" data-action="decrease" data-key="${escapeHtml(item.key)}" aria-label="Quitar una unidad">−</button>
            <span>${item.quantity}</span>
            <button type="button" data-action="increase" data-key="${escapeHtml(item.key)}" aria-label="Agregar una unidad">+</button>
          </div>
        </div>
        <span class="cart-item-price">${money.format(item.unitPrice * item.quantity)}</span>
      </div>
    `;
  }).join("");
  whatsappButton.disabled = cart.length === 0;
}

function addProduct(card) {
  const product = products.find((entry) => entry.id === card.dataset.productId);
  if (!product) return;

  const options = [...card.querySelectorAll("[data-option-index]:checked")]
    .map((input) => product.options[Number(input.dataset.optionIndex)]);
  const notes = card.querySelector(".notes-input").value.trim();
  const unitPrice = product.price + options.reduce((sum, option) => sum + option.price, 0);
  const key = JSON.stringify([product.id, options.map((option) => option.name), notes]);
  const existingItem = cart.find((item) => item.key === key);

  if (existingItem) {
    existingItem.quantity += 1;
  } else {
    cart.push({ key, name: product.name, unitPrice, options, notes, quantity: 1 });
  }

  renderCart();
}

productGrid.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const card = button.closest(".product-card");
  if (button.dataset.action === "add") addProduct(card);
  if (button.dataset.action === "favorite") {
    const productId = card.dataset.productId;
    if (favoriteProducts.has(productId)) favoriteProducts.delete(productId);
    else favoriteProducts.add(productId);
    renderCategoryFilters();
    renderProducts();
  }
});

categoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  setActiveCategory(button.dataset.category, true);
});
mobileCategoryList.addEventListener("click", (event) => {
  const button = event.target.closest("[data-category]");
  if (!button) return;

  setActiveCategory(button.dataset.category, true);
});

cartItems.addEventListener("click", (event) => {
  const button = event.target.closest("[data-key][data-action]");
  if (!button) return;

  const item = cart.find((entry) => entry.key === button.dataset.key);
  if (!item) return;
  if (button.dataset.action === "increase") item.quantity += 1;
  if (button.dataset.action === "decrease") {
    item.quantity -= 1;
    if (item.quantity === 0) cart.splice(cart.indexOf(item), 1);
  }
  renderCart();
});

function openWhatsApp() {
  if (!/^\d{10,15}$/.test(WHATSAPP_PHONE)) {
    window.alert("Configura el número del negocio en WHATSAPP_PHONE antes de recibir pedidos.");
    return false;
  }

  window.open(`https://wa.me/${WHATSAPP_PHONE}`, "_blank", "noopener,noreferrer");
  return true;
}

whatsappButton.addEventListener("click", () => {
  if (!/^\d{10,15}$/.test(WHATSAPP_PHONE)) {
    window.alert("Configura el número del negocio en WHATSAPP_PHONE antes de recibir pedidos.");
    return;
  }

  const orderLines = cart.map((item) => {
    const line = `${item.quantity} × ${item.name} — ${money.format(item.unitPrice * item.quantity)}`;
    const options = item.options.map((option) =>
      option.price ? `${option.name} (+${money.format(option.price)})` : option.name
    );
    const details = [
      options.length ? `  Opciones: ${options.join(", ")}` : "",
      item.notes ? `  Observación: ${item.notes}` : ""
    ].filter(Boolean);

    return [line, ...details].join("\n");
  });
  const total = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const message = [
    "¡Hola! Quiero hacer este pedido:",
    "",
    ...orderLines,
    "",
    `Total: ${money.format(total)}`,
    "¡Gracias!"
  ].join("\n");
  const whatsappUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(message)}`;
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

function setActiveCategory(category, scrollToMenu = false) {
  activeCategory = category;
  renderCategoryFilters();
  renderProducts();
  if (scrollToMenu) document.querySelector("#menu").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.querySelector("#favoritesLink").addEventListener("click", () => {
  setActiveCategory("Favoritos", true);
});
document.querySelector("#headerWhatsappButton").addEventListener("click", openWhatsApp);
menuToggleButton.addEventListener("click", () => {
  const isOpen = menuToggleButton.getAttribute("aria-expanded") !== "true";
  menuToggleButton.setAttribute("aria-expanded", String(isOpen));
  menuToggleButton.setAttribute("aria-label", isOpen ? "Cerrar navegación" : "Abrir navegación");
  siteNav.classList.toggle("is-open", isOpen);
});
siteNav.addEventListener("click", (event) => {
  if (!event.target.closest("a, button")) return;
  menuToggleButton.setAttribute("aria-expanded", "false");
  menuToggleButton.setAttribute("aria-label", "Abrir navegación");
  siteNav.classList.remove("is-open");
});

function showFeaturedProduct(index) {
  featuredIndex = (index + featuredProducts.length) % featuredProducts.length;
  renderHero();
}

document.querySelector("#heroPrevious").addEventListener("click", () => showFeaturedProduct(featuredIndex - 1));
document.querySelector("#heroNext").addEventListener("click", () => showFeaturedProduct(featuredIndex + 1));
heroDots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slide-index]");
  if (button) showFeaturedProduct(Number(button.dataset.slideIndex));
});
document.querySelector("#heroProductButton").addEventListener("click", () => {
  const featuredProduct = featuredProducts[featuredIndex];
  setActiveCategory(featuredProduct.category);
  productGrid.querySelector(`[data-product-id="${featuredProduct.id}"]`)
    .scrollIntoView({ behavior: "smooth", block: "center" });
});
const heroVisual = document.querySelector(".hero-visual");
heroVisual.addEventListener("mouseenter", () => { carouselPaused = true; });
heroVisual.addEventListener("mouseleave", () => { carouselPaused = false; });
heroVisual.addEventListener("focusin", () => { carouselPaused = true; });
heroVisual.addEventListener("focusout", () => { carouselPaused = false; });
window.setInterval(() => {
  if (document.hidden || carouselPaused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  showFeaturedProduct(featuredIndex + 1);
}, 6000);

function renderOpeningStatus() {
  const now = new Date();
  const day = now.getDay();
  const isOpen = day !== 2 && now.getHours() >= 17 && now.getHours() < 23;
  const message = isOpen
    ? "ABIERTO · RECIBIMOS PEDIDOS"
    : day === 2 ? "CERRADO · VOLVEMOS EL MIÉRCOLES" : "CERRADO · ABRIMOS A LAS 5:00 P. M.";
  const status = document.querySelector("#storeStatus");
  status.innerHTML = `<span class="status-dot"></span> ${message}`;
  status.classList.toggle("is-closed", !isOpen);
}

async function initializeSupabaseCatalog() {
  catalogStatus.hidden = false;
  catalogStatus.classList.remove("is-error");
  catalogStatus.textContent = "Conectando con el menú en línea…";
  try {
    await loadSupabaseCatalog();
    catalogStatus.textContent = "MENÚ CONECTADO";
    renderHero();
    renderCategoryFilters();
    renderProducts();
  } catch (error) {
    console.error("No se pudo cargar el catálogo de Supabase.", error);
    catalogStatus.classList.add("is-error");
    catalogStatus.textContent = "Sin conexión al catálogo. Mostrando menú de respaldo.";
  }
}

function setAdminMessage(element, message, isError = false) {
  element.textContent = message;
  element.classList.toggle("is-error", isError);
}

function setAdminPasswordVisibility(isVisible) {
  adminPasswordInput.type = isVisible ? "text" : "password";
  adminPasswordToggleButton.textContent = isVisible ? "Ocultar" : "Mostrar";
  adminPasswordToggleButton.setAttribute("aria-label", `${isVisible ? "Ocultar" : "Mostrar"} contraseña`);
  adminPasswordToggleButton.setAttribute("aria-pressed", String(isVisible));
}

adminPasswordToggleButton.addEventListener("click", () => {
  setAdminPasswordVisibility(adminPasswordInput.type === "password");
});

function renderAdminProducts() {
  adminProductList.innerHTML = products.map((product) => `
    <div class="admin-product-row" data-product-id="${escapeHtml(product.id)}">
      <div class="admin-product-info">
        <strong>${escapeHtml(product.name)}</strong>
        <span>${escapeHtml(product.category)}</span>
      </div>
      <label class="admin-price-field">
        Precio (COP)
        <input type="number" min="0" step="100" value="${product.price}" data-admin-price-input aria-label="Precio de ${escapeHtml(product.name)}">
      </label>
      <button class="admin-save-price" type="button" data-save-price>Guardar</button>
    </div>
  `).join("");
}

function showAdminDashboard() {
  adminLoginPanel.hidden = true;
  adminDashboard.hidden = false;
  newProductCategory.innerHTML = menuCategories.map((category) => `
    <option value="${escapeHtml(category.id)}">${escapeHtml(category.name)}</option>
  `).join("");
  renderAdminProducts();
  setAdminMessage(adminProductMessage, "");
}

function showAdminLogin() {
  adminLoginPanel.hidden = false;
  adminDashboard.hidden = true;
  adminUsername.focus();
}

async function isStoreAdmin(userId) {
  const { data, error } = await supabaseClient
    .from("store_admins")
    .select("username")
    .eq("user_id", userId)
    .maybeSingle();
  if (error) throw error;
  return Boolean(data && data.username === "ADMIN");
}

async function openAdminPanel() {
  adminOverlay.hidden = false;
  document.body.classList.add("admin-open");
  setAdminPasswordVisibility(false);
  showAdminLogin();
  setAdminMessage(adminLoginMessage, "");

  if (!supabaseClient || !supabaseSettings.adminEmail) {
    setAdminMessage(adminLoginMessage, "No se pudo iniciar el cliente de Supabase.", true);
    return;
  }

  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    if (data.session && await isStoreAdmin(data.session.user.id)) showAdminDashboard();
  } catch (error) {
    console.error("No se pudo verificar la sesión de administración.", error);
    setAdminMessage(adminLoginMessage, "No se pudo verificar la sesión. Intenta de nuevo.", true);
  }
}

function closeAdminPanel() {
  adminOverlay.hidden = true;
  document.body.classList.remove("admin-open");
  setAdminPasswordVisibility(false);
  adminEntryButton.focus();
}

adminEntryButton.addEventListener("click", openAdminPanel);
document.querySelector("#closeAdminButton").addEventListener("click", closeAdminPanel);
adminOverlay.addEventListener("click", (event) => {
  if (event.target === adminOverlay) closeAdminPanel();
});
document.addEventListener("keydown", (event) => {
  if (adminOverlay.hidden) return;
  if (event.key === "Escape") {
    closeAdminPanel();
    return;
  }
  if (event.key !== "Tab") return;

  const focusable = [...adminOverlay.querySelectorAll("button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled)")]
    .filter((element) => !element.closest("[hidden]"));
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

adminLoginForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAdminMessage(adminLoginMessage, "");
  const username = document.querySelector("#adminUsername").value.trim().toUpperCase();
  const password = adminPasswordInput.value;
  if (username !== "ADMIN") {
    setAdminMessage(adminLoginMessage, "El usuario no está autorizado.", true);
    return;
  }

  const submitButton = adminLoginForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  try {
    const { data, error } = await supabaseClient.auth.signInWithPassword({
      email: supabaseSettings.adminEmail,
      password
    });
    if (error) throw error;
    if (!data.user || !(await isStoreAdmin(data.user.id))) {
      await supabaseClient.auth.signOut();
      setAdminMessage(adminLoginMessage, "Esta cuenta no tiene permisos de administración.", true);
      return;
    }

    adminPasswordInput.value = "";
    setAdminPasswordVisibility(false);
    showAdminDashboard();
  } catch (error) {
    console.error("No se pudo iniciar sesión en administración.", error);
    setAdminMessage(adminLoginMessage, "Usuario o contraseña incorrectos. Verifica la cuenta de Supabase Auth.", true);
  } finally {
    submitButton.disabled = false;
  }
});

document.querySelector("#adminSignOutButton").addEventListener("click", async () => {
  try {
    const { error } = await supabaseClient.auth.signOut();
    if (error) throw error;
    showAdminLogin();
    setAdminMessage(adminLoginMessage, "Sesión cerrada.");
  } catch (error) {
    console.error("No se pudo cerrar la sesión de administración.", error);
    setAdminMessage(adminProductMessage, "No se pudo cerrar la sesión. Intenta de nuevo.", true);
  }
});

adminProductList.addEventListener("click", async (event) => {
  const button = event.target.closest("[data-save-price]");
  const row = button && button.closest(".admin-product-row");
  if (!row) return;

  const product = products.find((entry) => entry.id === row.dataset.productId);
  const price = Number(row.querySelector("[data-admin-price-input]").value);
  if (!product || !Number.isSafeInteger(price) || price < 0) {
    setAdminMessage(adminProductMessage, "Ingresa un precio entero válido.", true);
    return;
  }

  button.disabled = true;
  setAdminMessage(adminProductMessage, "");
  try {
    const { error } = await supabaseClient
      .from("products")
      .update({ price })
      .eq("id", product.id);
    if (error) throw error;

    products = products.map((entry) => entry.id === product.id ? { ...entry, price } : entry);
    featuredProducts = featuredProducts.map((entry) => entry.id === product.id ? { ...entry, price } : entry);
    renderAdminProducts();
    renderCategoryFilters();
    renderProducts();
    renderHero();
    setAdminMessage(adminProductMessage, `Precio actualizado: ${product.name}.`);
  } catch (error) {
    console.error("No se pudo guardar el precio del producto.", error);
    setAdminMessage(adminProductMessage, "No se pudo guardar el precio. Verifica tu conexión y permisos.", true);
  } finally {
    button.disabled = false;
  }
});

newProductForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  setAdminMessage(adminProductMessage, "");
  const formData = new FormData(newProductForm);
  const name = String(formData.get("name")).trim();
  const categoryId = String(formData.get("category_id"));
  const category = menuCategories.find((entry) => entry.id === categoryId);
  const price = Number(formData.get("price"));
  if (!category || !name || !Number.isSafeInteger(price) || price < 0) {
    setAdminMessage(adminProductMessage, "Completa nombre, categoría y un precio entero válido.", true);
    return;
  }

  const slug = name.normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
  const suffix = window.crypto && typeof window.crypto.randomUUID === "function"
    ? window.crypto.randomUUID().slice(0, 8)
    : Date.now().toString(36);
  const newProduct = {
    id: `${slug || "producto"}-${suffix}`,
    category_id: category.id,
    name,
    description: String(formData.get("description")).trim(),
    price,
    tag: String(formData.get("tag")).trim() || "Nuevo",
    image_url: String(formData.get("image_url")).trim(),
    featured: false,
    display_order: products.filter((product) => product.category === category.name).length + 1,
    active: true
  };
  const submitButton = newProductForm.querySelector("button[type='submit']");
  submitButton.disabled = true;
  try {
    const { data, error } = await supabaseClient
      .from("products")
      .insert(newProduct)
      .select("id, category_id, name, description, price, tag, image_url, featured")
      .single();
    if (error) throw error;

    products = [...products, {
      id: data.id,
      name: data.name,
      category: category.name,
      description: data.description,
      price: data.price,
      tag: data.tag,
      image: data.image_url,
      featured: data.featured,
      options: []
    }];
    newProductForm.reset();
    renderAdminProducts();
    renderCategoryFilters();
    renderProducts();
    setAdminMessage(adminProductMessage, `${data.name} se agregó al menú.`);
  } catch (error) {
    console.error("No se pudo agregar el producto.", error);
    setAdminMessage(adminProductMessage, "No se pudo agregar el producto. Verifica los datos y permisos.", true);
  } finally {
    submitButton.disabled = false;
  }
});

function setCartOpen(isOpen) {
  document.body.classList.toggle("cart-open", isOpen);
  headerCartButton.setAttribute("aria-expanded", String(isOpen));
  cartPanel.setAttribute("aria-hidden", String(!isOpen));
  if (isOpen) document.querySelector("#closeCartButton").focus();
  else headerCartButton.focus();
}

headerCartButton.addEventListener("click", () => {
  setCartOpen(!document.body.classList.contains("cart-open"));
});
document.querySelector("#closeCartButton").addEventListener("click", () => setCartOpen(false));
document.querySelector("#cartBackdrop").addEventListener("click", () => setCartOpen(false));
document.addEventListener("keydown", (event) => {
  if (!document.body.classList.contains("cart-open")) return;
  if (event.key === "Escape") {
    setCartOpen(false);
    return;
  }
  if (event.key !== "Tab") return;

  const focusable = [...cartPanel.querySelectorAll("button:not(:disabled), input:not(:disabled), textarea:not(:disabled), [href]")];
  if (!focusable.length) return;
  const first = focusable[0];
  const last = focusable[focusable.length - 1];
  if (event.shiftKey && document.activeElement === first) {
    event.preventDefault();
    last.focus();
  } else if (!event.shiftKey && document.activeElement === last) {
    event.preventDefault();
    first.focus();
  }
});

renderHero();
renderCategoryFilters();
renderProducts();
renderCart();
renderOpeningStatus();
cartPanel.setAttribute("aria-hidden", "true");
window.setInterval(renderOpeningStatus, 60000);
void initializeSupabaseCatalog();
