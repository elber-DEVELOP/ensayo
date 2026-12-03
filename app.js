const products = [
  { id: 1, brand: "Samsung", name: "Samsung Galaxy S24 256 GB Negro", price: 899.99, oldPrice: 1099.99, discount: 18, category: "Tecnologia", image: "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=700&q=85" },
  { id: 2, brand: "Sony", name: "Audifonos Sony WH-1000XM5 Noise Cancelling", price: 289.99, oldPrice: 349.99, discount: 17, category: "Tecnologia", image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85" },
  { id: 3, brand: "Nike", name: "Zapatillas Nike Air Zoom Running Hombre", price: 124.99, oldPrice: 159.99, discount: 22, category: "Deportes", image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=700&q=85" },
  { id: 4, brand: "Apple", name: "Apple Watch Series 9 45 mm Medianoche", price: 379.99, oldPrice: 429.99, discount: 12, category: "Tecnologia", image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?auto=format&fit=crop&w=700&q=85" },
  { id: 5, brand: "Xiaomi", name: "Robot Aspiradora Xiaomi S10+ con Base", price: 249.99, oldPrice: 299.99, discount: 17, category: "Hogar", image: "https://images.unsplash.com/photo-1558317374-067fb5f30001?auto=format&fit=crop&w=700&q=85" },
  { id: 6, brand: "LG", name: "Smart TV LG OLED 55 pulgadas 4K HDR", price: 799.99, oldPrice: 999.99, discount: 20, category: "Tecnologia", image: "https://images.unsplash.com/photo-1593359677879-a4bb92f829d1?auto=format&fit=crop&w=700&q=85" },
  { id: 7, brand: "Adidas", name: "Camiseta Adidas Essentials Hombre", price: 34.99, oldPrice: 49.99, discount: 30, category: "Moda", image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=700&q=85" },
  { id: 8, brand: "Philips", name: "Freidora de Aire Philips Airfryer XL", price: 139.99, oldPrice: 179.99, discount: 22, category: "Hogar", image: "https://images.unsplash.com/photo-1585515320310-259814833e62?auto=format&fit=crop&w=700&q=85" },
  { id: 9, brand: "Canon", name: "Camara Canon EOS R50 Kit 18-45 mm", price: 749.99, oldPrice: 849.99, discount: 12, category: "Tecnologia", image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=700&q=85" },
  { id: 10, brand: "Hummel", name: "Mochila Urbana Resistente al Agua", price: 44.99, oldPrice: 59.99, discount: 25, category: "Moda", image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=700&q=85" }
];

const ordersKey = "store-market-orders";
const storedOrders = JSON.parse(localStorage.getItem(ordersKey) || "[]");
if (!Array.isArray(storedOrders)) throw new Error("Los pedidos guardados tienen un formato invalido.");
const state = { favorites: new Set(), cart: [], category: "Todos", orders: storedOrders };
const grid = document.getElementById("productGrid");
const formatPrice = value => "$" + value.toLocaleString("es-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const escapeHTML = value => String(value).replace(/[&<>"']/g, character => ({
  "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
})[character]);

function saveOrders() {
  localStorage.setItem(ordersKey, JSON.stringify(state.orders));
}

function renderProducts(list = products) {
  grid.innerHTML = list.map(product => `
    <article class="product-card" data-id="${product.id}">
      <div class="product-image">
        ${product.discount ? `<span class="discount-tag">${product.discount}% OFF</span>` : ""}
        <button class="favorite-button ${state.favorites.has(product.id) ? "active" : ""}" data-favorite="${product.id}" aria-label="Agregar a favoritos">
          <svg viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z"/></svg>
        </button>
        <img src="${product.image}" alt="${product.name}" loading="lazy" />
      </div>
      <div class="product-info">
        <span class="product-brand">${product.brand}</span>
        <h3 class="product-name">${product.name}</h3>
        <div class="price-row"><span class="price">${formatPrice(product.price)}</span><span class="old-price">${formatPrice(product.oldPrice)}</span></div>
        <span class="installments">Hasta 12 cuotas sin interes</span>
        <button class="add-cart" data-add="${product.id}">Agregar al carrito</button>
      </div>
    </article>
  `).join("");
  if (!list.length) grid.innerHTML = '<p style="grid-column:1/-1;text-align:center;color:#777783;padding:40px">No encontramos productos con esa busqueda.</p>';
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.remove("show"), 1800);
}

function updateBadges() {
  document.getElementById("favoriteCount").textContent = state.favorites.size;
  document.getElementById("cartCount").textContent = state.cart.length;
}

function filterCategory(category) {
  state.category = category;
  const title = document.getElementById("sectionTitle");
  title.textContent = category === "Todos" || category === "Ofertas" ? "Productos destacados" : category;
  let list = category === "Todos" ? products : category === "Ofertas" ? products.filter(p => p.discount >= 20) : products.filter(p => p.category === category);
  renderProducts(list);
  document.querySelector(".product-section").scrollIntoView({ behavior: "smooth", block: "start" });
}

document.addEventListener("click", event => {
  const favorite = event.target.closest("[data-favorite]");
  const add = event.target.closest("[data-add]");
  const category = event.target.closest("[data-category]");
  const action = event.target.closest("[data-action]");

  if (favorite) {
    const id = Number(favorite.dataset.favorite);
    state.favorites.has(id) ? state.favorites.delete(id) : state.favorites.add(id);
    favorite.classList.toggle("active");
    updateBadges();
    showToast(state.favorites.has(id) ? "Agregado a favoritos" : "Eliminado de favoritos");
  }
  if (add) {
    const id = Number(add.dataset.add);
    const product = products.find(item => item.id === id);
    state.cart.push(product);
    updateBadges();
    showToast("Producto agregado al carrito");
  }
  if (category) filterCategory(category.dataset.category);
  if (action) {
    if (action.dataset.action === "cart") document.getElementById("cartDrawer").classList.add("open");
    if (action.dataset.action === "closeCart") document.getElementById("cartDrawer").classList.remove("open");
    if (action.dataset.action === "closeCheckout") document.getElementById("checkoutModal").hidden = true;
    if (action.dataset.action === "admin") {
      renderAdmin();
      document.getElementById("adminModal").hidden = false;
    }
    if (action.dataset.action === "closeAdmin") document.getElementById("adminModal").hidden = true;
    if (action.dataset.action === "favorites") {
      const list = products.filter(p => state.favorites.has(p.id));
      document.getElementById("sectionTitle").textContent = "Mis favoritos";
      renderProducts(list);
      document.querySelector(".product-section").scrollIntoView({ behavior: "smooth" });
    }
    if (action.dataset.action === "home") window.scrollTo({ top: 0, behavior: "smooth" });
    if (action.dataset.action === "sell") showToast("Publica tus productos desde tu cuenta");
  }
});

document.getElementById("searchForm").addEventListener("submit", event => {
  event.preventDefault();
  const query = document.getElementById("searchInput").value.trim().toLowerCase();
  const list = query ? products.filter(p => `${p.name} ${p.brand} ${p.category}`.toLowerCase().includes(query)) : products;
  document.getElementById("sectionTitle").textContent = query ? `Resultados para "${query}"` : "Productos destacados";
  renderProducts(list);
  document.querySelector(".product-section").scrollIntoView({ behavior: "smooth" });
});

document.getElementById("categoryMenu").addEventListener("click", () => {
  document.getElementById("categoryLinks").scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
});

function renderCart() {
  const container = document.getElementById("cartItems");
  if (!state.cart.length) {
    container.innerHTML = '<div class="empty-cart">Tu carrito esta vacio</div>';
  } else {
    container.innerHTML = state.cart.map((product, index) => `
      <div class="cart-item">
        <img src="${product.image}" alt="" />
        <div><span class="product-brand">${product.brand}</span><strong>${product.name}</strong><span class="cart-price">${formatPrice(product.price)}</span></div>
        <button data-remove="${index}" aria-label="Eliminar">&times;</button>
      </div>
    `).join("");
  }
  const total = state.cart.reduce((sum, product) => sum + product.price, 0);
  document.getElementById("cartTotal").textContent = formatPrice(total);
}

document.getElementById("cartDrawer").addEventListener("click", event => {
  const remove = event.target.closest("[data-remove]");
  if (remove) {
    state.cart.splice(Number(remove.dataset.remove), 1);
    updateBadges();
    renderCart();
  }
});
document.querySelector('[data-action="cart"]').addEventListener("click", renderCart);
document.getElementById("customerPhone").addEventListener("input", event => event.currentTarget.setCustomValidity(""));
document.getElementById("checkoutButton").addEventListener("click", () => {
  if (!state.cart.length) showToast("Tu carrito esta vacio");
  else {
    document.getElementById("cartDrawer").classList.remove("open");
    document.getElementById("checkoutItemCount").textContent = `${state.cart.length} ${state.cart.length === 1 ? "producto" : "productos"}`;
    document.getElementById("checkoutTotal").textContent = formatPrice(state.cart.reduce((sum, product) => sum + product.price, 0));
    document.getElementById("checkoutModal").hidden = false;
    document.getElementById("customerName").focus();
  }
});

document.getElementById("checkoutForm").addEventListener("submit", event => {
  event.preventDefault();
  if (!state.cart.length) {
    document.getElementById("checkoutModal").hidden = true;
    showToast("Tu carrito esta vacio");
    return;
  }
  const formData = new FormData(event.currentTarget);
  const phone = formData.get("phone").trim();
  const phoneInput = document.getElementById("customerPhone");
  if (!/^[+0-9(). -]{7,20}$/.test(phone)) {
    phoneInput.setCustomValidity("Ingresa un telefono valido.");
    phoneInput.reportValidity();
    return;
  }
  phoneInput.setCustomValidity("");
  const order = {
    id: `SM-${Date.now().toString().slice(-8)}`,
    customer: {
      name: formData.get("name").trim(),
      address: formData.get("address").trim(),
      phone
    },
    items: [...state.cart],
    total: state.cart.reduce((sum, product) => sum + product.price, 0),
    status: "Pendiente",
    createdAt: new Date().toISOString()
  };
  state.orders.unshift(order);
  saveOrders();
  state.cart = [];
  updateBadges();
  renderCart();
  event.currentTarget.reset();
  phoneInput.setCustomValidity("");
  document.getElementById("checkoutModal").hidden = true;
  showToast(`Pedido ${order.id} confirmado`);
});

function renderAdmin() {
  const orders = state.orders;
  document.getElementById("adminOrderCount").textContent = orders.length;
  document.getElementById("adminRevenue").textContent = formatPrice(orders.reduce((sum, order) => sum + order.total, 0));
  document.getElementById("adminPending").textContent = orders.filter(order => order.status === "Pendiente").length;
  const container = document.getElementById("adminOrders");
  if (!orders.length) {
    container.innerHTML = '<div class="admin-empty">Aun no hay pedidos. Los nuevos pedidos apareceran aqui.</div>';
    return;
  }
  const statuses = ["Pendiente", "Preparando", "Enviado", "Entregado", "Cancelado"];
  container.innerHTML = orders.map(order => `
    <article class="order-card">
      <div class="order-topline">
        <div><strong>${escapeHTML(order.id)}</strong><span>${escapeHTML(new Date(order.createdAt).toLocaleString("es"))}</span></div>
        <strong class="order-total">${formatPrice(order.total)}</strong>
      </div>
      <div class="order-customer">
        <div><span>Cliente</span><strong>${escapeHTML(order.customer.name)}</strong></div>
        <div><span>Telefono</span><strong>${escapeHTML(order.customer.phone)}</strong></div>
        <div class="address-field"><span>Direccion de envio</span><strong>${escapeHTML(order.customer.address)}</strong></div>
      </div>
      <div class="order-bottomline">
        <span>${order.items.length} ${order.items.length === 1 ? "producto" : "productos"}: ${order.items.map(item => escapeHTML(item.name)).join(", ")}</span>
        <label>Estado
          <select data-order-status="${escapeHTML(order.id)}" aria-label="Estado del pedido ${escapeHTML(order.id)}">
            ${statuses.map(status => `<option value="${status}" ${order.status === status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </label>
      </div>
    </article>
  `).join("");
}

document.getElementById("adminOrders").addEventListener("change", event => {
  const select = event.target.closest("[data-order-status]");
  if (!select) return;
  const order = state.orders.find(item => item.id === select.dataset.orderStatus);
  const validStatuses = ["Pendiente", "Preparando", "Enviado", "Entregado", "Cancelado"];
  if (!order || !validStatuses.includes(select.value)) return;
  order.status = select.value;
  saveOrders();
  renderAdmin();
});
document.getElementById("refreshOrders").addEventListener("click", renderAdmin);

let heroIndex = 0;
const slides = [...document.querySelectorAll(".hero-slide")];
const dots = [...document.querySelectorAll("#heroDots button")];
function showHero(index) {
  heroIndex = (index + slides.length) % slides.length;
  slides.forEach((slide, i) => slide.classList.toggle("active", i === heroIndex));
  dots.forEach((dot, i) => dot.classList.toggle("active", i === heroIndex));
}
document.getElementById("heroPrev").addEventListener("click", () => showHero(heroIndex - 1));
document.getElementById("heroNext").addEventListener("click", () => showHero(heroIndex + 1));
dots.forEach((dot, i) => dot.addEventListener("click", () => showHero(i)));
setInterval(() => showHero(heroIndex + 1), 7000);

renderProducts();
