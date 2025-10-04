/* ---------------------------
   Product Data
---------------------------- */
const PRODUCTS = [
  {
    id: "timber-sofa",
    name: "Timber 3-Seater Sofa",
    category: "living",
    price: 89999,
    image: "img/pic1.jpg",
    images: ["img/pic1.jpg", "assets/sofa-timber-2.jpg"],
    desc: "A modern, deep lounge sofa with kiln-dried hardwood frame and removable cushions.",
    tags: ["featured", "top"]
  },
  {
    id: "falco-side-table",
    name: "Falco Side Table",
    category: "living",
    price: 12999,
    image: "img/pic2.jpg",
    images: ["img/pic2.jpg"],
    desc: "Compact side table with smoked oak veneer and soft edges.",
    tags: ["featured"]
  },
  {
    id: "heidi-round-table",
    name: "Heidi Extendable Round Dining Table",
    category: "dining",
    price: 54999,
    image: "img/pic3.jpg",
    images: ["img/pic3.jpg"],
    desc: "White oak round table with smooth extension mechanism for up to six seats.",
    tags: ["featured", "bundle"]
  },
  {
    id: "lenia-king-bed",
    name: "Lenia King Panel Bed",
    category: "bedroom",
    price: 69999,
    image: "img/pic4.jpg",
    images: ["img/pic4.jpg"],
    desc: "Minimal king bed with walnut finish and slatted support, modern lines.",
    tags: ["featured"]
  },
  {
    id: "cooper-dresser",
    name: "Cooper 6-Drawer Dresser",
    category: "bedroom",
    price: 42999,
    image: "img/pic5.jpg",
    images: ["img/pic5.jpg"],
    desc: "Natural oak dresser with smooth glides and ample storage.",
    tags: ["top"]
  },
  {
    id: "rosin-banquette",
    name: "Rosin Left Corner Banquette",
    category: "dining",
    price: 45999,
    image: "img/pic6.jpg",
    images: ["img/pic6.jpg"],
    desc: "Smoked oak frame with Welsh Green upholstery. Cozy corner seating.",
    tags: []
  },
  {
    id: "outdoor-lounge-chair",
    name: "Porto Outdoor Lounge Chair",
    category: "outdoor",
    price: 21999,
    image: "img/pic7.jpg",
    images: ["img/pic7.jpg"],
    desc: "Powder-coated frame with quick-dry foam cushions for all-weather comfort.",
    tags: []
  }
];

/* ---------------------------
   Utilities
---------------------------- */
const formatINR = (value) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0
  }).format(value);

const qs = (sel, root = document) => root.querySelector(sel);
const qsa = (sel, root = document) => Array.from(root.querySelectorAll(sel));

const getParam = (key) => new URLSearchParams(window.location.search).get(key);
const clamp = (n, min, max) => Math.max(min, Math.min(max, n));

/* ---------------------------
   Header / Nav / Newsletter
---------------------------- */
function initHeader() {
  const menuBtn = qs("#menuToggle");
  const nav = qs("#mainNav");
  const cartCount = qs("#cartCount");
  menuBtn?.addEventListener("click", () => nav.classList.toggle("open"));
  if (cartCount) cartCount.textContent = getCartCount();

  const newsletter = qs("#newsletterForm");
  newsletter?.addEventListener("submit", (e) => {
    e.preventDefault();
    alert("Subscribed! Welcome to HomeStyle.");
    newsletter.reset();
  });
}

/* ---------------------------
   Product Card HTML
---------------------------- */
function cardHTML(p) {
  return `
    <div class="product-card">
      <a href="product.html?id=${p.id}">
        <img src="${p.image}" alt="${p.name}" />
      </a>
      <div class="info">
        <div class="title">${p.name}</div>
        <div class="price">${formatINR(p.price)}</div>
        <div class="actions">
          <a class="btn btn-dark" href="product.html?id=${p.id}">View</a>
          <button class="btn btn-outline" onclick="addToCart('${p.id}')">Add</button>
        </div>
      </div>
    </div>`;
}

/* ---------------------------
   Home Page Featured
---------------------------- */
function renderFeatured(selector) {
  const el = qs(selector);
  const featured = PRODUCTS.filter((p) => p.tags.includes("featured")).slice(0, 8);
  el.innerHTML = featured.map(cardHTML).join("");
}

/* ---------------------------
   Products Page
---------------------------- */
function initProductsPage() {
  const grid = qs("#productsGrid");
  const empty = qs("#emptyState");
  const searchInput = qs("#searchInput");
  const categorySelect = qs("#categorySelect");
  const sortSelect = qs("#sortSelect");

  const urlCat = getParam("category");
  const urlTag = getParam("tag");
  if (urlCat) categorySelect.value = urlCat;

  function apply() {
    let items = PRODUCTS.slice();

    if (urlTag) items = items.filter((p) => p.tags.includes(urlTag));

    const cat = categorySelect.value.trim();
    if (cat) items = items.filter((p) => p.category === cat);

    const q = (searchInput.value || "").toLowerCase();
    if (q) {
      items = items.filter((p) => p.name.toLowerCase().includes(q));
    }

    switch (sortSelect.value) {
      case "price-asc":
        items.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        items.sort((a, b) => b.price - a.price);
        break;
      case "name-asc":
        items.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case "name-desc":
        items.sort((a, b) => b.name.localeCompare(a.name));
        break;
      default:
        break;
    }

    grid.innerHTML = items.map(cardHTML).join("");
    empty.hidden = items.length > 0;
  }

  searchInput.addEventListener("input", apply);
  categorySelect.addEventListener("change", apply);
  sortSelect.addEventListener("change", apply);

  apply();
}

/* ---------------------------
   Product Detail Page
---------------------------- */
function renderProductDetail() {
  const id = getParam("id");
  const product = PRODUCTS.find((p) => p.id === id);
  const container = qs("#productDetail");
  if (!product) {
    container.innerHTML = "<p>Product not found.</p>";
    return;
  }

  container.innerHTML = `
    <div class="product-gallery">
      <img src="${product.images[0]}" alt="${product.name}" />
    </div>
    <div class="product-info">
      <h1>${product.name}</h1>
      <p class="desc">${product.desc}</p>
      <div class="price">${formatINR(product.price)}</div>
      <div class="qty-row">
        <label for="qty">Qty:</label>
        <input id="qty" type="number" min="1" value="1" />
      </div>
      <button class="btn btn-dark" id="addBtn">Add to Cart</button>
    </div>
  `;

  qs("#addBtn").addEventListener("click", () => {
    const qty = clamp(parseInt(qs("#qty").value) || 1, 1, 99);
    addToCart(product.id, qty);
    alert("Added to cart!");
  });
}

/* ---------------------------
   Cart Management
---------------------------- */
function getCart() {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  const badge = qs("#cartCount");
  if (badge) badge.textContent = getCartCount();
}
function getCartCount() {
  return getCart().reduce((sum, item) => sum + item.qty, 0);
}
function addToCart(id, qty = 1) {
  const cart = getCart();
  const existing = cart.find((i) => i.id === id);
  if (existing) existing.qty += qty;
  else cart.push({ id, qty });
  saveCart(cart);
}
function updateCartItem(id, qty) {
  let cart = getCart();
  cart = cart.map((i) => (i.id === id ? { ...i, qty } : i)).filter((i) => i.qty > 0);
  saveCart(cart);
}
function removeCartItem(id) {
  let cart = getCart().filter((i) => i.id !== id);
  saveCart(cart);
  renderCart();
}

/* ---------------------------
   Render Cart Page
---------------------------- */
function renderCart() {
  const cart = getCart();
  const itemsEl = qs("#cartItems");
  const summaryEl = qs("#cartSummary");
  const emptyEl = qs("#emptyCart");

  if (!itemsEl) return;

  if (cart.length === 0) {
    itemsEl.innerHTML = "";
    summaryEl.hidden = true;
    emptyEl.hidden = false;
    return;
  }

  emptyEl.hidden = true;
  summaryEl.hidden = false;

  let subtotal = 0;
  itemsEl.innerHTML = cart
    .map((item) => {
      const p = PRODUCTS.find((x) => x.id === item.id);
      if (!p) return "";
      const lineTotal = p.price * item.qty;
      subtotal += lineTotal;
      return `
        <div class="cart-item">
          <img src="${p.image}" alt="${p.name}" />
          <div>
            <div class="title">${p.name}</div>
            <div class="muted">${formatINR(p.price)} each</div>
            <div class="qty">
              <label>Qty:</label>
              <input type="number" min="1" value="${item.qty}" 
                onchange="updateCartItem('${p.id}', clamp(parseInt(this.value)||1,1,99)); renderCart();" />
              <button onclick="removeCartItem('${p.id}')">Remove</button>
            </div>
          </div>
          <div class="price">${formatINR(lineTotal)}</div>
        </div>
      `;
    })
    .join("");

  const shipping = subtotal > 0 ? 1999 : 0; // flat shipping
  const total = subtotal + shipping;

  qs("#subtotal").textContent = formatINR(subtotal);
  qs("#shipping").textContent = formatINR(shipping);
  qs("#total").textContent = formatINR(total);

  qs("#checkoutBtn").onclick = () => {
    alert("Checkout not implemented — integrate with payment gateway here.");
  };
}
