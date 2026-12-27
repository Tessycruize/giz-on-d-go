/* =========================================================
   GIZ ON D GO — ordering logic
   ========================================================= */

/** Business settings */
const CONFIG = {
  // WhatsApp number in international format, digits only (+2349078155591 -> 2349078155591 for wa.me)
  whatsappNumber: "2349078155591",
  displayPhone: "+2349078155591",
  currency: "₦",
  storageKey: "giz-on-d-go-cart-v1",
  customerKey: "giz-on-d-go-customer-v1",
  maxPackQty: 999,
  maxAddonQty: 999,
};

/** Menu data (₦). Prices researched against Lagos 2026 market. */
const DISHES = [
  {
    id: "gizdodo",
    name: "GIZDODO",
    img: "assets/gizdodo.jpg",
    blurb: "Giz + dodo + pepper sauce",
    recommended: true,
    prices: { mini: 3000, regular: 4500, bigboy: 7500, party: 25000 },
  },
  {
    id: "peppered",
    name: "Peppered Giz",
    img: "assets/peppered-gizzard.jpg",
    blurb: "Classic hot & saucy",
    prices: { mini: 2500, regular: 4000, bigboy: 6500, party: 22000 },
  },
  {
    id: "suya",
    name: "Suya Giz Sticks",
    img: "assets/suya-giz-sticks.jpg",
    blurb: "Yaji-spiced skewers",
    prices: { mini: 2000, regular: 4000, bigboy: 6500, party: 22000 },
    sizeNotes: { mini: "2 sticks", regular: "4 sticks", bigboy: "7 sticks", party: "25 sticks" },
  },
  {
    id: "combo",
    name: "Giz Jollof Combo",
    img: "assets/giz-jollof-combo.jpg",
    blurb: "Jollof + GIZDODO + zobo",
    prices: { mini: 5000, regular: 6500, bigboy: 9500, party: 30000 },
  },
];

const SIZES = [
  { id: "mini", name: "Mini", note: "Quick bite" },
  { id: "regular", name: "Regular", note: "Fills one person" },
  { id: "bigboy", name: "Big Boy", note: "For serious hunger" },
  { id: "party", name: "Party Tray", note: "Feeds 8–10 · 24h notice" },
];

const SPICES = [
  { id: "mild", name: "Mild", chili: "🌶️", note: "Light warmth" },
  { id: "normal", name: "Normal", chili: "🌶️🌶️", note: "Classic Naija heat" },
  { id: "wahala", name: "Wahala", chili: "🌶️🌶️🌶️", note: "Scotch bonnet fire" },
];

const ADDONS = [
  { id: "dodo", name: "Extra dodo", price: 800, group: "sides" },
  { id: "jollof", name: "Party jollof rice", price: 1500, group: "sides" },
  { id: "friedrice", name: "Fried rice", price: 1500, group: "sides" },
  { id: "egg", name: "Boiled egg", price: 300, group: "sides" },
  { id: "shaki", name: "Shaki (tripe)", price: 1200, group: "sides" },
  { id: "coleslaw", name: "Coleslaw", price: 700, group: "sides" },
  { id: "sauce", name: "Extra pepper sauce", price: 500, group: "sides" },
  { id: "zobo", name: "Zobo (50cl)", price: 800, group: "drinks" },
  { id: "chapman", name: "Chapman", price: 1500, group: "drinks" },
  { id: "soda", name: "Chilled soft drink", price: 600, group: "drinks" },
];

const ADDON_GROUPS = [
  { id: "sides", label: "Sides & Proteins" },
  { id: "drinks", label: "Chilled Drinks" },
];

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const naira = (n) => CONFIG.currency + Math.round(n).toLocaleString("en-NG");
const dishById = (id) => DISHES.find((d) => d.id === id);
const sizeById = (id) => SIZES.find((s) => s.id === id);
const spiceById = (id) => SPICES.find((s) => s.id === id);
const addonById = (id) => ADDONS.find((a) => a.id === id);
const minPrice = (d) => Math.min(...Object.values(d.prices));

/* ---------- builder state ---------- */
const state = {
  dish: "gizdodo",
  size: "regular",
  spice: "normal",
  addons: {}, // id -> qty
  qty: 1,
};

function unitPrice(s = state) {
  const base = dishById(s.dish).prices[s.size];
  const extras = Object.entries(s.addons).reduce((sum, [id, q]) => {
    const a = addonById(id);
    return a ? sum + a.price * q : sum;
  }, 0);
  return base + extras;
}

/* ---------- render builder ---------- */
function renderDishOptions() {
  $("#dish-options").innerHTML = DISHES.map(
    (d) => `
    <div class="choice dish-choice">
      <input type="radio" name="dish" id="dish-${d.id}" value="${d.id}" ${d.id === state.dish ? "checked" : ""}/>
      <label for="dish-${d.id}">
        <img src="${d.img}" alt="" loading="lazy" width="56" height="56"/>
        <span class="c-title">${d.name}${d.recommended ? '<span class="rec">Top pick</span>' : ""}</span>
        <span class="c-sub">${d.blurb}</span>
        <span class="c-price">from ${naira(minPrice(d))}</span>
      </label>
    </div>`
  ).join("");
}

function renderSizeOptions() {
  const d = dishById(state.dish);
  $("#size-options").innerHTML = SIZES.map((s) => {
    const note = d.sizeNotes?.[s.id] ? `${d.sizeNotes[s.id]} · ${s.note}` : s.note;
    return `
    <div class="choice">
      <input type="radio" name="size" id="size-${s.id}" value="${s.id}" ${s.id === state.size ? "checked" : ""}/>
      <label for="size-${s.id}">
        <span class="c-title">${s.name}</span>
        <span class="c-sub">${note}</span>
        <span class="c-price">${naira(d.prices[s.id])}</span>
      </label>
    </div>`;
  }).join("");
}

function renderSpiceOptions() {
  $("#spice-options").innerHTML = SPICES.map(
    (s) => `
    <div class="choice">
      <input type="radio" name="spice" id="spice-${s.id}" value="${s.id}" ${s.id === state.spice ? "checked" : ""}/>
      <label for="spice-${s.id}">
        <span class="chili" aria-hidden="true">${s.chili}</span>
        <span class="c-title">${s.name}</span>
        <span class="c-sub">${s.note}</span>
      </label>
    </div>`
  ).join("");
}

function renderAddonOptions() {
  $("#addon-options").innerHTML = ADDON_GROUPS.map((g) => {
    const items = ADDONS.filter((a) => a.group === g.id).map((a) => {
      const q = state.addons[a.id] || 0;
      return `
      <div class="addon ${q ? "active" : ""}" data-addon="${a.id}">
        <div class="addon-info"><b>${a.name}</b><span>+${naira(a.price)}</span></div>
        <div class="stepper sm">
          <button type="button" id="addon-${a.id}-minus" data-addon-step="-1" aria-label="Remove ${a.name}" ${q ? "" : "disabled"}>−</button>
          <output aria-label="${a.name} quantity">${q}</output>
          <button type="button" id="addon-${a.id}-plus" data-addon-step="1" aria-label="Add ${a.name}" ${q >= CONFIG.maxAddonQty ? "disabled" : ""}>+</button>
        </div>
      </div>`;
    }).join("");
    return `<div><p class="addon-group-label">${g.label}</p><div class="addon-list">${items}</div></div>`;
  }).join("");
}

function renderSummary() {
  const d = dishById(state.dish);
  const size = sizeById(state.size);
  const img = $("#summary-img");
  if (!img.src.endsWith(d.img)) {
    img.style.opacity = 0;
    setTimeout(() => { img.src = d.img; img.alt = d.name; img.style.opacity = 1; }, 150);
  }
  $("#summary-title").textContent = d.name;
  $("#summary-size").textContent = `${size.name} · ${spiceById(state.spice).name} heat`;

  const lines = [`<li><span>${d.name} (${size.name})</span><span>${naira(d.prices[state.size])}</span></li>`];
  Object.entries(state.addons).forEach(([id, q]) => {
    const a = addonById(id);
    if (!a) return;
    lines.push(`<li><span>${a.name} × ${q}</span><span>${naira(a.price * q)}</span></li>`);
  });
  $("#summary-lines").innerHTML = lines.join("");
  $("#qty-value").textContent = state.qty;
  $("#qty-minus").disabled = state.qty <= 1;
  $("#qty-plus").disabled = state.qty >= CONFIG.maxPackQty;
  const totalFormatted = naira(unitPrice() * state.qty);
  $("#summary-total").textContent = totalFormatted;
  $("#add-to-pack-btn").textContent = `Add to my pack · ${totalFormatted}`;
}

function selectDish(id, { scroll = false } = {}) {
  state.dish = id;
  renderDishOptions();
  renderSizeOptions();
  renderSummary();
  if (scroll) $("#build").scrollIntoView({ behavior: "smooth", block: "start" });
}

function resetBuilderExtras() {
  state.addons = {};
  state.qty = 1;
  $("#item-note").value = "";
  renderAddonOptions();
  renderSummary();
}

/* ---------- cart ---------- */
let cart = loadCart();

function loadCart() {
  try {
    const parsed = JSON.parse(localStorage.getItem(CONFIG.storageKey));
    if (!Array.isArray(parsed)) return [];
    return parsed.filter((i) => i && dishById(i.dish) && sizeById(i.size) && spiceById(i.spice) && i.qty > 0);
  } catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch { /* storage blocked */ }
}

function loadCustomer() {
  try { return JSON.parse(localStorage.getItem(CONFIG.customerKey)) || {}; }
  catch { return {}; }
}
function saveCustomer() {
  try {
    const data = {
      name: $("#cust-name").value.trim(),
      phone: $("#cust-phone").value.trim(),
      fulfil: $('input[name="fulfil"]:checked')?.value || "Delivery",
      address: $("#cust-address").value.trim(),
    };
    localStorage.setItem(CONFIG.customerKey, JSON.stringify(data));
  } catch { /* storage blocked */ }
}
function hydrateCustomer() {
  const c = loadCustomer();
  if (c.name) $("#cust-name").value = c.name;
  if (c.phone) $("#cust-phone").value = c.phone;
  if (c.address) $("#cust-address").value = c.address;
  if (c.fulfil === "Pickup") {
    $("#fulfil-pickup").checked = true;
    $("#address-field").hidden = true;
  }
}

const cartTotal = () => cart.reduce((s, i) => s + unitPrice(i) * i.qty, 0);
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);

function pushCartItem(item) {
  cart.push(item);
  saveCart();
  renderCart();
  const btn = $("#cart-open-btn");
  btn.classList.remove("bump"); void btn.offsetWidth; btn.classList.add("bump");
  toast(`✅ ${dishById(item.dish).name} added`, { actionLabel: "View pack →", onAction: openCart });
}

function addToCart() {
  pushCartItem({
    key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    dish: state.dish,
    size: state.size,
    spice: state.spice,
    addons: { ...state.addons },
    qty: state.qty,
    note: $("#item-note").value.trim(),
  });
  resetBuilderExtras();
}

function quickAddDish(dishId) {
  if (!dishById(dishId)) return;
  pushCartItem({
    key: Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
    dish: dishId,
    size: "regular",
    spice: "normal",
    addons: {},
    qty: 1,
    note: "",
  });
}

function describeItem(i) {
  const parts = [`${sizeById(i.size).name}`, `${spiceById(i.spice).name} heat`];
  const extras = Object.entries(i.addons)
    .filter(([id]) => addonById(id))
    .map(([id, q]) => `${addonById(id).name}${q > 1 ? " ×" + q : ""}`);
  if (extras.length) parts.push(extras.join(", "));
  return parts.join(" · ");
}

function renderCart() {
  const list = $("#cart-items");
  const has = cart.length > 0;
  $("#empty-cart").hidden = has;
  $("#checkout-form").hidden = !has;
  const clearBtn = $("#cart-clear-btn");
  if (clearBtn) clearBtn.hidden = !has;
  if (!has && $("#wa-preview")) $("#wa-preview").hidden = true;

  list.innerHTML = cart.map((i) => {
    const d = dishById(i.dish);
    return `
    <li class="cart-item" data-key="${i.key}">
      <img src="${d.img}" alt="" width="64" height="64"/>
      <div>
        <div class="ci-top"><b>${d.name}</b><strong>${naira(unitPrice(i) * i.qty)}</strong></div>
        <p class="ci-meta">${describeItem(i)}${i.note ? `<br/>📝 ${escapeHtml(i.note)}` : ""}</p>
        <div class="ci-actions">
          <div class="stepper sm">
            <button type="button" data-cart-step="-1" id="ci-${i.key}-minus" aria-label="Decrease">−</button>
            <output>${i.qty}</output>
            <button type="button" data-cart-step="1" id="ci-${i.key}-plus" aria-label="Increase" ${i.qty >= CONFIG.maxPackQty ? "disabled" : ""}>+</button>
          </div>
          <button type="button" class="ci-remove" data-cart-remove id="ci-${i.key}-remove">Remove</button>
        </div>
      </div>
    </li>`;
  }).join("");

  const total = naira(cartTotal());
  $("#cart-count").textContent = cartCount();
  $("#drawer-total").textContent = total;
  $("#mobile-bar-total").textContent = total;
  $("#mobile-bar").classList.toggle("show", has);
  $("#send-whatsapp-btn").disabled = !has;
}

function escapeHtml(s) {
  return s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/* ---------- drawer ---------- */
let lastFocus = null;
function openCart() {
  lastFocus = document.activeElement;
  $("#cart-drawer").classList.add("open");
  $("#scrim").classList.add("open");
  $("#cart-drawer").setAttribute("aria-hidden", "false");
  $("#cart-open-btn").setAttribute("aria-expanded", "true");
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#cart-close-btn").focus(), 50);
}
function closeCart() {
  $("#cart-drawer").classList.remove("open");
  $("#scrim").classList.remove("open");
  $("#cart-drawer").setAttribute("aria-hidden", "true");
  $("#cart-open-btn").setAttribute("aria-expanded", "false");
  document.body.style.overflow = "";
  lastFocus?.focus?.();
}

/* ---------- WhatsApp checkout ---------- */
function buildWhatsAppMessage({ name, phone, fulfil, address }) {
  const lines = ["*New order: GIZ ON D GO* 🔥", ""];
  cart.forEach((i, n) => {
    const d = dishById(i.dish);
    lines.push(`*${n + 1}. ${d.name}* (${sizeById(i.size).name}) × ${i.qty}: ${naira(unitPrice(i) * i.qty)}`);
    lines.push(`   Heat: ${spiceById(i.spice).name}`);
    const extras = Object.entries(i.addons).filter(([id]) => addonById(id));
    if (extras.length) lines.push(`   Extras: ${extras.map(([id, q]) => `${addonById(id).name}${q > 1 ? " ×" + q : ""}`).join(", ")}`);
    if (i.note) lines.push(`   Note: ${i.note}`);
  });
  lines.push("", `*Subtotal: ${naira(cartTotal())}*`);
  lines.push(`${fulfil === "Delivery" ? "🛵" : "🏃"} ${fulfil}`);
  lines.push("", `Name: ${name}`, `Phone: ${phone}`);
  if (fulfil === "Delivery") lines.push(`Address: ${address}`);
  lines.push("", "Please confirm my order and delivery fee. Thank you!");
  return lines.join("\n");
}

function sendOrder() {
  const name = $("#cust-name").value.trim();
  const phone = $("#cust-phone").value.trim();
  const fulfil = $('input[name="fulfil"]:checked').value;
  const address = $("#cust-address").value.trim();
  const err = $("#form-error");

  if (!cart.length) { err.textContent = "Your pack is empty."; return; }
  if (!name) { err.textContent = "Please add your name."; $("#cust-name").focus(); return; }
  const digits = phone.replace(/[\s()-]/g, "");
  if (!/^\+?\d{10,15}$/.test(digits)) { err.textContent = "Please add a valid phone number (e.g. +2349078155591)."; $("#cust-phone").focus(); return; }
  if (fulfil === "Delivery" && address.length < 6) { err.textContent = "Please add your delivery address."; $("#cust-address").focus(); return; }
  err.textContent = "";
  saveCustomer();

  const msg = buildWhatsAppMessage({ name, phone, fulfil, address });
  const url = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;

  const preview = $("#wa-preview");
  if (preview) {
    $("#wa-preview-text").textContent = msg;
    $("#wa-direct-link").href = url;
    preview.hidden = false;
    preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
  window.open(url, "_blank", "noopener");
}

/* ---------- toast ---------- */
let toastTimer;
function toast(msg, { actionLabel, onAction } = {}) {
  const t = $("#toast");
  t.innerHTML = "";
  const span = document.createElement("span");
  span.textContent = msg;
  t.appendChild(span);
  if (actionLabel && typeof onAction === "function") {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = actionLabel;
    btn.addEventListener("click", () => {
      t.classList.remove("show");
      onAction();
    });
    t.appendChild(btn);
  }
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => t.classList.remove("show"), actionLabel ? 3600 : 2400);
}

/* ---------- events ---------- */
function bindEvents() {
  // Builder radios
  $("#builder-form").addEventListener("change", (e) => {
    const { name, value } = e.target;
    if (name === "dish") selectDish(value);
    if (name === "size") { state.size = value; renderSummary(); }
    if (name === "spice") { state.spice = value; renderSummary(); }
  });

  // Add-on steppers
  $("#addon-options").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-addon-step]");
    if (!btn) return;
    const id = btn.closest("[data-addon]").dataset.addon;
    const next = Math.max(0, Math.min(CONFIG.maxAddonQty, (state.addons[id] || 0) + Number(btn.dataset.addonStep)));
    if (next) state.addons[id] = next; else delete state.addons[id];
    renderAddonOptions();
    renderSummary();
    $(`#${btn.id}`)?.focus();
  });

  // Pack qty
  $("#qty-minus").addEventListener("click", () => { state.qty = Math.max(1, state.qty - 1); renderSummary(); });
  $("#qty-plus").addEventListener("click", () => { state.qty = Math.min(CONFIG.maxPackQty, state.qty + 1); renderSummary(); });

  // Add to pack
  $("#builder-form").addEventListener("submit", (e) => { e.preventDefault(); addToCart(); });

  // Pick & Quick Add CTAs
  document.addEventListener("click", (e) => {
    const quick = e.target.closest("[data-quick-add]");
    if (quick) {
      quickAddDish(quick.dataset.quickAdd);
      return;
    }
    const pick = e.target.closest("[data-pick]");
    if (!pick) return;
    if ($("#cart-drawer").classList.contains("open")) closeCart();
    selectDish(pick.dataset.pick, { scroll: true });
  });

  // Cart item actions
  $("#cart-items").addEventListener("click", (e) => {
    const li = e.target.closest(".cart-item");
    if (!li) return;
    const item = cart.find((i) => i.key === li.dataset.key);
    if (!item) return;
    const step = e.target.closest("[data-cart-step]");
    if (step) {
      item.qty = Math.min(CONFIG.maxPackQty, item.qty + Number(step.dataset.cartStep));
      if (item.qty < 1) cart = cart.filter((i) => i !== item);
    } else if (e.target.closest("[data-cart-remove]")) {
      cart = cart.filter((i) => i !== item);
    } else return;
    saveCart();
    renderCart();
  });

  // Clear entire pack
  $("#cart-clear-btn")?.addEventListener("click", () => {
    cart = [];
    saveCart();
    renderCart();
    toast("🗑️ Pack cleared");
  });

  // Drawer
  $("#cart-open-btn").addEventListener("click", openCart);
  $("#mobile-bar-btn").addEventListener("click", openCart);
  $("#cart-close-btn").addEventListener("click", closeCart);
  $("#scrim").addEventListener("click", closeCart);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && $("#cart-drawer").classList.contains("open")) closeCart(); });

  // Fulfilment toggle & persist customer inputs
  $$('input[name="fulfil"]').forEach((r) => r.addEventListener("change", () => {
    $("#address-field").hidden = $('input[name="fulfil"]:checked').value !== "Delivery";
    saveCustomer();
  }));
  ["#cust-name", "#cust-phone", "#cust-address"].forEach((sel) => {
    $(sel).addEventListener("input", saveCustomer);
  });

  $("#send-whatsapp-btn").addEventListener("click", sendOrder);
  $("#wa-copy-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#wa-preview-text").textContent);
      toast("📋 Order copied — paste in WhatsApp");
    } catch { toast("Select and copy the order text above"); }
  });

  // WhatsApp direct chat links
  $$("[data-wa-link]").forEach((a) => {
    a.href = `https://wa.me/${CONFIG.whatsappNumber}`;
    a.target = "_blank";
    a.rel = "noopener";
  });

  // Header shadow on scroll
  const header = $("#site-header");
  const onScroll = () => header.classList.toggle("scrolled", window.scrollY > 10);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Reveal on scroll
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
  $$(".reveal").forEach((el) => io.observe(el));
}

/* ---------- init ---------- */
function init() {
  $("#year").textContent = new Date().getFullYear();
  renderDishOptions();
  renderSizeOptions();
  renderSpiceOptions();
  renderAddonOptions();
  renderSummary();
  hydrateCustomer();
  renderCart();
  bindEvents();
}
init();
