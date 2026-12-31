/* =========================================================
   GIZ ON D GO — ordering logic
   ========================================================= */

/** Business settings (edit here to update phone, pickup hub, socials, thresholds) */
const CONFIG = {
  // WhatsApp number in international format, digits only (+2349078155591 -> 2349078155591 for wa.me)
  whatsappNumber: "2349078155591",
  displayPhone: "+2349078155591",
  currency: "₦",
  siteUrl: "https://tessycruize.github.io/giz-on-d-go",
  pickupHub: {
    area: "Lagos Mainland Pickup Hub",
    note: "Exact pickup street & Google Maps pin sent immediately when we confirm your order on WhatsApp.",
  },
  // Populate with full https:// URLs once official social accounts are live
  socials: {
    instagram: "",
    tiktok: "",
  },
  storageKey: "giz-on-d-go-cart-v1",
  customerKey: "giz-on-d-go-customer-v1",
  lastOrderKey: "giz-on-d-go-last-order-v1",
  maxPackQty: 999,
  maxAddonQty: 999,
  deliveryCutoffMinutes: 45,
  deliveryDiscountThreshold: 15000,
  deliveryDiscountAmount: 500,
  depositThreshold: 20000,
  bulkPackThreshold: 10,
  waMaxUrlLength: 1800,
};

/** Menu data (₦). Flip soldOut: true on any dish or add-on to pause ordering instantly. */
const DISHES = [
  {
    id: "gizdodo",
    name: "GIZDODO",
    imgBase: "assets/gizdodo",
    img: "assets/gizdodo.jpg",
    imgW: 1100,
    imgH: 825,
    blurb: "Giz + dodo + pepper sauce",
    recommended: true,
    soldOut: false,
    prices: { mini: 3000, regular: 4500, bigboy: 7500, party: 25000 },
  },
  {
    id: "peppered",
    name: "Peppered Giz",
    imgBase: "assets/peppered-gizzard",
    img: "assets/peppered-gizzard.jpg",
    imgW: 1024,
    imgH: 1024,
    blurb: "Classic hot & saucy",
    soldOut: false,
    prices: { mini: 2500, regular: 4000, bigboy: 6500, party: 22000 },
  },
  {
    id: "suya",
    name: "Suya Giz Sticks",
    imgBase: "assets/suya-giz-sticks",
    img: "assets/suya-giz-sticks.jpg",
    imgW: 1024,
    imgH: 1024,
    blurb: "Yaji-spiced skewers",
    soldOut: false,
    prices: { mini: 2000, regular: 3800, bigboy: 6500, party: 22000 },
    sizeNotes: {
      mini: "2 sticks · light bite",
      regular: "4 sticks · 1 person (save ₦200)",
      bigboy: "7 sticks · 1–2 people",
      party: "25 sticks · feeds 8–10 (24h)",
    },
  },
  {
    id: "combo",
    name: "Giz Jollof Combo",
    imgBase: "assets/giz-jollof-combo",
    img: "assets/giz-jollof-combo.jpg",
    imgW: 1024,
    imgH: 1024,
    blurb: "Jollof + GIZDODO + zobo",
    soldOut: false,
    prices: { mini: 5000, regular: 6500, bigboy: 9500, party: 30000 },
    sizeNotes: {
      mini: "750ml combo + zobo · 1 light",
      regular: "1L combo + zobo · 1 person",
      bigboy: "1.5L loaded + zobo · 1–2 people",
      party: "4L jollof + gizdodo · drinks separate",
    },
  },
];

/** Same-day Squad / Sharing Bundles */
const BUNDLES = [
  {
    id: "duo",
    name: "Duo Gizdodo Pack",
    dish: "gizdodo",
    imgBase: "assets/gizdodo",
    img: "assets/gizdodo.jpg",
    desc: "2× Regular GIZDODO + 2× Chilled Zobo (50cl)",
    price: 10000,
    regularPrice: 10600,
    saving: 600,
    soldOut: false,
  },
  {
    id: "squad",
    name: "Squad Hangout Box",
    dish: "gizdodo",
    imgBase: "assets/gizdodo",
    img: "assets/gizdodo.jpg",
    desc: "2× Big Boy GIZDODO + 1× Regular Suya Giz + 4× Chilled Zobo (50cl)",
    price: 21000,
    regularPrice: 22000,
    saving: 1000,
    soldOut: false,
  },
];

const SIZES = [
  {
    id: "mini",
    name: "Mini",
    note: "500ml · ~8–10 pcs · 1 light serving",
    packBadge: "500ml pack",
    suyaBadge: "2 sticks",
    packImgBase: "assets/pack-mini",
    packImg: "assets/pack-mini.jpg",
    suyaImgBase: "assets/suya-mini",
    suyaImg: "assets/suya-mini.jpg",
  },
  {
    id: "regular",
    name: "Regular",
    note: "750ml · ~15–18 pcs · 1 person",
    popular: true,
    packBadge: "750ml pack",
    suyaBadge: "4 sticks",
    packImgBase: "assets/pack-regular",
    packImg: "assets/pack-regular.jpg",
    suyaImgBase: "assets/suya-regular",
    suyaImg: "assets/suya-regular.jpg",
  },
  {
    id: "bigboy",
    name: "Big Boy",
    note: "1L bowl · ~25+ pcs · 1–2 people",
    packBadge: "1L bowl",
    suyaBadge: "7 sticks",
    packImgBase: "assets/pack-bigboy",
    packImg: "assets/pack-bigboy.jpg",
    suyaImgBase: "assets/suya-bigboy",
    suyaImg: "assets/suya-bigboy.jpg",
  },
  {
    id: "party",
    name: "Party Tray",
    note: "4L tray · feeds 8–10 (24h notice)",
    packBadge: "4L foil tray",
    suyaBadge: "25 sticks",
    packImgBase: "assets/pack-party",
    packImg: "assets/pack-party.jpg",
    suyaImgBase: "assets/suya-party",
    suyaImg: "assets/suya-party.jpg",
  },
];

const SPICES = [
  { id: "mild", name: "Mild", chili: "🌶️", note: "Light warmth" },
  { id: "normal", name: "Normal", chili: "🌶️🌶️", note: "Classic Naija heat" },
  { id: "wahala", name: "Wahala", chili: "🌶️🌶️🌶️", note: "Scotch bonnet fire" },
];

const ADDONS = [
  { id: "dodo", name: "Extra dodo", price: 800, group: "sides", soldOut: false },
  { id: "jollof", name: "Party jollof rice", price: 1500, group: "sides", soldOut: false },
  { id: "friedrice", name: "Fried rice", price: 1500, group: "sides", soldOut: false },
  { id: "egg", name: "Boiled egg", price: 300, group: "sides", soldOut: false },
  { id: "shaki", name: "Shaki (beef tripe)", price: 1200, group: "sides", soldOut: false },
  { id: "coleslaw", name: "Coleslaw", price: 700, group: "sides", soldOut: false },
  { id: "sauce", name: "Extra pepper sauce", price: 500, group: "sides", soldOut: false },
  { id: "zobo", name: "Zobo (50cl)", price: 800, group: "drinks", soldOut: false },
  { id: "chapman", name: "Chapman", price: 1500, group: "drinks", soldOut: false },
  { id: "coke", name: "Coke (50cl)", price: 600, group: "drinks", soldOut: false },
  { id: "fanta_sprite", name: "Fanta / Sprite (50cl)", price: 600, group: "drinks", soldOut: false },
  { id: "malt", name: "Malt (33cl)", price: 800, group: "drinks", soldOut: false },
  { id: "water", name: "Bottled Water (75cl)", price: 300, group: "drinks", soldOut: false },
  { id: "zobo_5l", name: "5L Chilled Zobo Jug", price: 6500, group: "party", soldOut: false },
  { id: "chapman_5l", name: "5L Chapman Jug", price: 10000, group: "party", soldOut: false },
  { id: "dodo_2l", name: "2L Extra Dodo Tray", price: 4500, group: "party", soldOut: false },
];

const ADDON_GROUPS = [
  { id: "sides", label: "Sides & Proteins" },
  { id: "drinks", label: "Chilled Drinks" },
  { id: "party", label: "Party Extras" },
];

const UPSELL_IDS = ["zobo", "dodo", "sauce", "water"];

/** Upfront Lagos delivery fee & ETA estimates to prevent checkout surprises. */
const DELIVERY_ZONES = [
  { id: "mainland_central", label: "Mainland Central (Yaba, Surulere, Ikeja, Gbagada)", fee: 1500, eta: "~35–50 mins" },
  { id: "island_core", label: "Island (VI, Ikoyi, Lekki Phase 1)", fee: 2500, eta: "~60–90 mins" },
  { id: "outer_lagos", label: "Ajah, Chevron, Festac, Ikorodu, Outer Lagos", fee: 3000, eta: "~60–90 mins" },
  { id: "other", label: "Other area (confirm exact fee on WhatsApp)", fee: null, eta: "Confirm on chat" },
];

/* ---------- helpers ---------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const SAFE_KEY_RE = /^[a-z0-9_-]{1,32}$/i;
const makeKey = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
const naira = (n) => CONFIG.currency + Math.round(Number(n) || 0).toLocaleString("en-NG");
const dishById = (id) => DISHES.find((d) => d.id === id);
const bundleById = (id) => BUNDLES.find((b) => b.id === id);
const sizeById = (id) => SIZES.find((s) => s.id === id);
const spiceById = (id) => SPICES.find((s) => s.id === id);
const addonById = (id) => ADDONS.find((a) => a.id === id);
const zoneById = (id) => DELIVERY_ZONES.find((z) => z.id === id) || DELIVERY_ZONES[0];
const minPrice = (d) => Math.min(...Object.values(d.prices));
const clampQty = (val, min = 1, max = CONFIG.maxPackQty) => {
  const n = parseInt(val, 10);
  return Number.isFinite(n) ? Math.max(min, Math.min(max, n)) : min;
};

function escapeHtml(s) {
  return String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
}

/** Strip spaces, parens, dots, hyphens, and invisible Unicode bidi marks pasted from WhatsApp/iOS Contacts */
function cleanPhone(raw) {
  return String(raw ?? "").replace(/[\s().\-\u200E\u200F\u202A-\u202E\u2066-\u2069\uFEFF]/g, "");
}

/** Sanitize customer text so control chars/WhatsApp formatting markers can't spoof pricing lines */
function sanitizeWaField(raw, maxLen = 280) {
  return String(raw ?? "")
    .replace(/[\r\n\t]+/g, " ")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/[*_~`]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim()
    .slice(0, maxLen);
}

/* ---------- Lagos (WAT) kitchen hours & delivery cutoff ---------- */
function getKitchenStatus() {
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat("en-US", {
      timeZone: "Africa/Lagos",
      weekday: "short",
      hour: "numeric",
      minute: "numeric",
      hour12: false,
    }).formatToParts(now);
    const weekday = parts.find((p) => p.type === "weekday")?.value;
    const hour = parseInt(parts.find((p) => p.type === "hour")?.value || "12", 10) % 24;
    const minute = parseInt(parts.find((p) => p.type === "minute")?.value || "0", 10);
    const isSunday = weekday === "Sun";
    const openHour = isSunday ? 14 : 11;
    const closeHour = isSunday ? 20 : 21;
    const closeLabel = isSunday ? "8pm" : "9pm";
    const nowMins = hour * 60 + minute;
    const openMins = openHour * 60;
    const closeMins = closeHour * 60;
    const cutoffMins = closeMins - CONFIG.deliveryCutoffMinutes;
    const isOpen = nowMins >= openMins && nowMins < closeMins;
    const deliveryCutoff = isOpen && nowMins >= cutoffMins;
    return {
      isOpen,
      deliveryCutoff,
      closeLabel,
      label: isOpen ? `Open · till ${closeLabel}` : "Pre-order",
      detail: isOpen
        ? `Kitchen is open now (closes ${closeLabel} WAT).`
        : `Kitchen is currently closed (Mon–Sat 11am–9pm, Sun 2pm–8pm WAT). Send your pre-order now and we'll confirm for next opening.`,
    };
  } catch {
    return { isOpen: true, deliveryCutoff: false, closeLabel: "9pm", label: "Open · till 9pm", detail: "" };
  }
}

function updateKitchenStatusUI() {
  const status = getKitchenStatus();
  const dot = $("#kitchen-dot");
  const title = $("#kitchen-status-title");
  if (dot) dot.classList.toggle("closed", !status.isOpen);
  if (title) title.textContent = status.label;

  const banner = $("#kitchen-drawer-note");
  if (!banner) return;
  const hasPartyTray = cart.some((i) => i.size === "party");
  const isBulkCount = cartCount() >= CONFIG.bulkPackThreshold;
  const messages = [];
  if (!status.isOpen) {
    messages.push(`⏰ ${status.detail}`);
  } else if (status.deliveryCutoff) {
    messages.push(`🛵 Last same-day dispatch cutoff (${CONFIG.deliveryCutoffMinutes} mins before ${status.closeLabel} WAT close) has passed — pick Pickup or Schedule delivery for next opening.`);
  }
  if (hasPartyTray || isBulkCount) {
    messages.push("🎉 Party Tray or 10+ packs in your order — please schedule at least 24 hours ahead (50% deposit confirms booking; 5% off 10+ packs).");
  }
  banner.hidden = messages.length === 0;
  banner.textContent = messages.join(" ");
}

/* ---------- builder state ---------- */
const state = {
  dish: DISHES.find((d) => !d.soldOut)?.id || "gizdodo",
  size: "regular",
  spice: "normal",
  addons: {}, // id -> qty
  qty: 1,
  editingKey: null,
  activeAddonTab: "sides",
};

let summaryImgTimer = null;
let inBuilderSection = false;
let lastClearedCart = null;
let autoScheduledForBulk = false;

function unitPrice(s = state) {
  const bundle = s.bundle ? bundleById(s.bundle) : null;
  const base = bundle ? bundle.price : (dishById(s.dish)?.prices?.[s.size] || 0);
  const addonsObj = s.addons && typeof s.addons === "object" ? s.addons : {};
  const extras = Object.entries(addonsObj).reduce((sum, [id, q]) => {
    const a = addonById(id);
    const n = parseInt(q, 10);
    return a && Number.isFinite(n) && n > 0 ? sum + a.price * n : sum;
  }, 0);
  return base + extras;
}

/* ---------- render builder (focus-preserving) ---------- */
function renderDishOptions() {
  $("#dish-options").innerHTML = DISHES.map(
    (d) => `
    <div class="choice dish-choice ${d.soldOut ? "sold-out" : ""}">
      <input type="radio" name="dish" id="dish-${d.id}" value="${d.id}" ${d.id === state.dish ? "checked" : ""} ${d.soldOut ? "disabled" : ""}/>
      <label for="dish-${d.id}">
        <picture style="display:contents">
          <source type="image/webp" srcset="${d.imgBase}-480.webp" />
          <img src="${d.img}" alt="" loading="lazy" decoding="async" width="56" height="56"/>
        </picture>
        <span class="c-title">${escapeHtml(d.name)}${d.soldOut ? '<span class="rec">Sold out</span>' : (d.recommended ? '<span class="rec">Top pick</span>' : "")}</span>
        <span class="c-sub">${escapeHtml(d.blurb)}</span>
        <span class="c-price">Reg ${naira(d.prices.regular)} · Mini ${naira(minPrice(d))}</span>
      </label>
    </div>`
  ).join("");
}

function syncMenuSoldOut() {
  DISHES.forEach((d) => {
    const card = $(`[data-dish-card="${d.id}"]`);
    if (!card) return;
    card.classList.toggle("sold-out", Boolean(d.soldOut));
    $$("button", card).forEach((b) => { b.disabled = Boolean(d.soldOut); });
    if (d.soldOut) {
      let badge = $(".dish-badge", card);
      if (!badge) {
        badge = document.createElement("span");
        badge.className = "dish-badge";
        card.prepend(badge);
      }
      badge.textContent = "Sold out";
    }
  });
  BUNDLES.forEach((b) => {
    const btn = $(`[data-bundle-add="${b.id}"]`);
    if (!btn) return;
    const dishSoldOut = Boolean(b.soldOut || dishById(b.dish)?.soldOut);
    btn.disabled = dishSoldOut;
    btn.closest(".bundle-card")?.classList.toggle("sold-out", dishSoldOut);
    if (dishSoldOut) btn.textContent = "Sold out";
  });
  $$("#portions [data-pick]").forEach((btn) => {
    const d = dishById(btn.dataset.pick);
    if (!d) return;
    btn.disabled = Boolean(d.soldOut);
    btn.closest(".portion-card")?.classList.toggle("sold-out", Boolean(d.soldOut));
  });
}

function renderSizeOptions() {
  const container = $("#size-options");
  const d = dishById(state.dish);
  const isSuya = state.dish === "suya";
  if (!container.children.length) {
    container.innerHTML = SIZES.map((s) => {
      const note = d.sizeNotes?.[s.id] || s.note;
      const imgBase = isSuya ? s.suyaImgBase : s.packImgBase;
      const img = isSuya ? s.suyaImg : s.packImg;
      const badge = isSuya ? s.suyaBadge : s.packBadge;
      return `
      <div class="choice size-choice">
        <input type="radio" name="size" id="size-${s.id}" value="${s.id}" ${s.id === state.size ? "checked" : ""}/>
        <label for="size-${s.id}">
          <span class="size-thumb">
            <picture style="display:contents">
              <source data-size-webp="${s.id}" type="image/webp" srcset="${imgBase}-480.webp" />
              <img data-size-img="${s.id}" src="${img}" alt="" loading="lazy" decoding="async" width="240" height="180" />
            </picture>
            <span class="size-badge" data-size-badge="${s.id}">${escapeHtml(badge)}</span>
          </span>
          <span class="c-title">${escapeHtml(s.name)}${s.popular ? '<span class="size-pop">Popular</span>' : ""}</span>
          <span class="c-sub" data-size-note="${s.id}">${escapeHtml(note)}</span>
          <span class="c-price" data-size-price="${s.id}">${naira(d.prices[s.id])}</span>
        </label>
      </div>`;
    }).join("");
    return;
  }
  SIZES.forEach((s) => {
    const imgBase = isSuya ? s.suyaImgBase : s.packImgBase;
    const img = isSuya ? s.suyaImg : s.packImg;
    const badge = isSuya ? s.suyaBadge : s.packBadge;
    const radio = $(`#size-${s.id}`, container);
    if (radio) radio.checked = s.id === state.size;
    const webpEl = $(`[data-size-webp="${s.id}"]`, container);
    if (webpEl) webpEl.srcset = `${imgBase}-480.webp`;
    const imgEl = $(`[data-size-img="${s.id}"]`, container);
    if (imgEl && imgEl.getAttribute("src") !== img) imgEl.setAttribute("src", img);
    const badgeEl = $(`[data-size-badge="${s.id}"]`, container);
    if (badgeEl) badgeEl.textContent = badge;
    const noteEl = $(`[data-size-note="${s.id}"]`, container);
    if (noteEl) noteEl.textContent = d.sizeNotes?.[s.id] || s.note;
    const priceEl = $(`[data-size-price="${s.id}"]`, container);
    if (priceEl) priceEl.textContent = naira(d.prices[s.id]);
  });
}

function renderSpiceOptions() {
  const container = $("#spice-options");
  if (!container.children.length) {
    container.innerHTML = SPICES.map(
      (s) => `
      <div class="choice">
        <input type="radio" name="spice" id="spice-${s.id}" value="${s.id}" ${s.id === state.spice ? "checked" : ""}/>
        <label for="spice-${s.id}">
          <span class="chili" aria-hidden="true">${s.chili}</span>
          <span class="c-title">${escapeHtml(s.name)}</span>
          <span class="c-sub">${escapeHtml(s.note)}</span>
        </label>
      </div>`
    ).join("");
    return;
  }
  SPICES.forEach((s) => {
    const radio = $(`#spice-${s.id}`, container);
    if (radio) radio.checked = s.id === state.spice;
  });
}

function renderAddonOptions() {
  const root = $("#addon-options");
  const tabsHtml = ADDON_GROUPS.map((g) => {
    const active = g.id === state.activeAddonTab;
    return `<button type="button" class="addon-tab" role="tab" id="tab-${g.id}" aria-controls="panel-${g.id}" aria-selected="${active ? "true" : "false"}" tabindex="${active ? "0" : "-1"}" data-addon-tab="${g.id}">${escapeHtml(g.label)}<span class="addon-tab-count" data-tab-count="${g.id}" hidden></span></button>`;
  }).join("");

  const panelsHtml = ADDON_GROUPS.map((g) => {
    const active = g.id === state.activeAddonTab;
    const items = ADDONS.filter((a) => a.group === g.id).map((a) => {
      const q = state.addons[a.id] || 0;
      const disabledAll = Boolean(a.soldOut);
      return `
      <div class="addon ${q ? "active" : ""} ${disabledAll ? "sold-out" : ""}" data-addon="${a.id}">
        <div class="addon-info"><b>${escapeHtml(a.name)}${disabledAll ? " · Sold out" : ""}</b><span>+${naira(a.price)}</span></div>
        <div class="stepper sm">
          <button type="button" id="addon-${a.id}-minus" data-addon-step="-1" aria-label="Remove ${escapeHtml(a.name)}" ${q && !disabledAll ? "" : "disabled"}>−</button>
          <output id="addon-${a.id}-out" aria-label="${escapeHtml(a.name)} quantity">${q}</output>
          <button type="button" id="addon-${a.id}-plus" data-addon-step="1" aria-label="Add ${escapeHtml(a.name)}" ${disabledAll || q >= CONFIG.maxAddonQty ? "disabled" : ""}>+</button>
        </div>
      </div>`;
    }).join("");
    return `<div class="addon-panel" role="tabpanel" id="panel-${g.id}" aria-labelledby="tab-${g.id}" ${active ? "" : "hidden"}><div class="addon-list">${items}</div></div>`;
  }).join("");

  root.innerHTML = `<div class="addon-tabs" role="tablist" aria-label="Add-on categories">${tabsHtml}</div>${panelsHtml}`;
  syncAddonUI();
}

/** Update add-on rows and tab counters in place so keyboard focus is never wiped. */
function syncAddonUI() {
  ADDONS.forEach((a) => {
    const row = $(`[data-addon="${a.id}"]`);
    if (!row) return;
    const q = state.addons[a.id] || 0;
    const soldOut = Boolean(a.soldOut);
    row.classList.toggle("active", q > 0);
    row.classList.toggle("sold-out", soldOut);
    const out = $(`#addon-${a.id}-out`, row);
    if (out) out.textContent = String(q);
    const minus = $(`#addon-${a.id}-minus`, row);
    const plus = $(`#addon-${a.id}-plus`, row);
    if (minus) minus.disabled = soldOut || q <= 0;
    if (plus) plus.disabled = soldOut || q >= CONFIG.maxAddonQty;
  });

  ADDON_GROUPS.forEach((g) => {
    const count = ADDONS.filter((a) => a.group === g.id).reduce((sum, a) => sum + (state.addons[a.id] || 0), 0);
    const badge = $(`[data-tab-count="${g.id}"]`);
    if (badge) {
      badge.hidden = count === 0;
      badge.textContent = count > 0 ? ` (${count})` : "";
    }
  });
}

function setActiveAddonTab(tabId, { focus = false } = {}) {
  if (!ADDON_GROUPS.some((g) => g.id === tabId)) return;
  state.activeAddonTab = tabId;
  ADDON_GROUPS.forEach((g) => {
    const active = g.id === tabId;
    const tab = $(`#tab-${g.id}`);
    const panel = $(`#panel-${g.id}`);
    if (tab) {
      tab.setAttribute("aria-selected", active ? "true" : "false");
      tab.tabIndex = active ? 0 : -1;
      if (active && focus) tab.focus();
    }
    if (panel) panel.hidden = !active;
  });
}

function renderDeliveryZones() {
  const select = $("#cust-zone");
  if (!select) return;
  select.innerHTML = DELIVERY_ZONES.map(
    (z) => `<option value="${z.id}">${escapeHtml(z.label)}${z.fee !== null ? ` — est. ${naira(z.fee)} (${escapeHtml(z.eta)})` : ""}</option>`
  ).join("");
}

function renderUpsells() {
  const list = $("#upsell-list");
  if (!list) return;
  list.innerHTML = UPSELL_IDS.map((id) => addonById(id))
    .filter((a) => a && !a.soldOut)
    .map(
      (a) => `<button type="button" class="upsell-chip" data-upsell-id="${a.id}">+ ${escapeHtml(a.name)} · ${naira(a.price)}</button>`
    )
    .join("");
}

function renderFooterSocials() {
  const list = $("#footer-social-list");
  const heading = $("#footer-social-heading");
  if (!list) return;
  const links = [];
  if (CONFIG.socials.instagram) {
    links.push({ href: CONFIG.socials.instagram, label: "Instagram", external: true });
  }
  if (CONFIG.socials.tiktok) {
    links.push({ href: CONFIG.socials.tiktok, label: "TikTok", external: true });
  }
  if (links.length) {
    if (heading) heading.textContent = "Follow";
    list.innerHTML = links
      .map((l) => `<li><a href="${escapeHtml(l.href)}" target="_blank" rel="noopener">${escapeHtml(l.label)}</a></li>`)
      .join("");
  } else {
    if (heading) heading.textContent = "Order Desk";
    list.innerHTML = `
      <li><a href="https://wa.me/${CONFIG.whatsappNumber}" id="footer-desk-wa" data-wa-link>WhatsApp Desk: ${escapeHtml(CONFIG.displayPhone)}</a></li>
      <li><a href="#bulk">Owambe &amp; Office Catering</a></li>`;
  }
}

function renderSummary() {
  const d = dishById(state.dish);
  const size = sizeById(state.size);
  const isSuya = state.dish === "suya";
  const isGizdodo = state.dish === "gizdodo";
  const targetImg = isSuya ? size.suyaImg : (isGizdodo ? size.packImg : d.img);
  const targetImgBase = isSuya ? size.suyaImgBase : (isGizdodo ? size.packImgBase : d.imgBase);
  const targetW = (isSuya || isGizdodo) ? 800 : d.imgW;
  const targetH = (isSuya || isGizdodo) ? 600 : d.imgH;

  const img = $("#summary-img");
  const webp = $("#summary-img-webp");
  if (img && img.getAttribute("src") !== targetImg) {
    clearTimeout(summaryImgTimer);
    if (webp) webp.srcset = `${targetImgBase}-480.webp 480w, ${targetImgBase}-800.webp 800w`;
    img.setAttribute("src", targetImg);
    img.width = targetW;
    img.height = targetH;
    img.style.opacity = "1";
  }
  const sizeBadge = $("#summary-size-badge");
  if (sizeBadge) sizeBadge.textContent = isSuya ? size.suyaBadge : size.packBadge;

  $("#summary-title").textContent = d.name;
  $("#summary-size").textContent = `${size.name} · ${spiceById(state.spice).name} heat`;

  const lines = [`<li><span>${escapeHtml(d.name)} (${escapeHtml(size.name)})</span><span>${naira(d.prices[state.size])}</span></li>`];
  Object.entries(state.addons).forEach(([id, q]) => {
    const a = addonById(id);
    const qty = parseInt(q, 10);
    if (!a || !Number.isFinite(qty) || qty < 1) return;
    lines.push(`<li><span>${escapeHtml(a.name)} × ${qty}</span><span>${naira(a.price * qty)}</span></li>`);
  });
  $("#summary-lines").innerHTML = lines.join("");
  const qtyInput = $("#qty-value");
  if (document.activeElement !== qtyInput) qtyInput.value = String(state.qty);
  $("#qty-minus").disabled = state.qty <= 1;
  $("#qty-plus").disabled = state.qty >= CONFIG.maxPackQty;

  const totalFormatted = naira(unitPrice() * state.qty);
  $("#summary-total").textContent = totalFormatted;

  const isEditing = Boolean(state.editingKey);
  $("#edit-banner").hidden = !isEditing;
  const addBtn = $("#add-to-pack-btn");
  addBtn.disabled = Boolean(d.soldOut);
  addBtn.textContent = d.soldOut
    ? `${d.name} is sold out`
    : (isEditing ? `Save changes · ${totalFormatted}` : `Add to my pack · ${totalFormatted}`);
  updateMobileBar();
}

function selectDish(id, { scroll = false, focus = false, size = null, clearEdit = false } = {}) {
  const dish = dishById(id);
  if (!dish || dish.soldOut) return;
  if (clearEdit && state.editingKey) {
    resetBuilderExtras();
    renderReorderUI();
  }
  state.dish = id;
  if (size && sizeById(size)) state.size = size;

  // Sync dish radio checked state WITHOUT destroying #dish-options DOM (preserves arrow-key focus!)
  const radio = $(`#dish-${id}`);
  if (radio && !radio.checked) radio.checked = true;
  renderSizeOptions();
  renderSummary();

  if (scroll) $("#build").scrollIntoView({ behavior: "smooth", block: "start" });
  if (focus && radio) {
    try { radio.focus({ preventScroll: true }); } catch { radio.focus(); }
  }
}

function resetBuilderExtras() {
  state.addons = {};
  state.qty = 1;
  state.editingKey = null;
  $("#item-note").value = "";
  $("#qty-value").value = "1";
  syncAddonUI();
  renderSummary();
}

function startEditingCartItem(key) {
  const item = cart.find((i) => i.key === key);
  if (!item || item.bundle) return;
  state.editingKey = key;
  state.dish = item.dish;
  state.size = item.size;
  state.spice = item.spice;
  state.addons = { ...item.addons };
  state.qty = item.qty;
  $("#item-note").value = item.note || "";
  $("#qty-value").value = String(item.qty);
  $("#edit-banner-text").textContent = `Editing ${dishById(item.dish).name} (${sizeById(item.size).name}). Update below and save.`;

  const dishRadio = $(`#dish-${item.dish}`);
  if (dishRadio) dishRadio.checked = true;
  renderSizeOptions();
  renderSpiceOptions();
  syncAddonUI();
  renderSummary();
  renderReorderUI();

  closeCart({ restoreFocus: false });
  $("#build").scrollIntoView({ behavior: "smooth", block: "start" });
  const editBanner = $("#edit-banner");
  if (editBanner) {
    try { editBanner.focus({ preventScroll: true }); } catch { editBanner.focus(); }
  }
}

/* ---------- cart & persistence (hardened schema normalization) ---------- */
function sanitizeItems(parsed) {
  if (!Array.isArray(parsed)) return [];
  const usedKeys = new Set();
  const clean = [];
  for (const raw of parsed) {
    if (!raw || typeof raw !== "object" || Array.isArray(raw)) continue;
    const bundle = typeof raw.bundle === "string" && bundleById(raw.bundle) ? raw.bundle : null;
    if (!dishById(raw.dish) || !sizeById(raw.size) || !spiceById(raw.spice)) continue;
    const parsedQty = parseInt(raw.qty, 10);
    if (!Number.isFinite(parsedQty) || parsedQty < 1) continue;
    const qty = Math.min(CONFIG.maxPackQty, parsedQty);

    const addons = {};
    if (raw.addons && typeof raw.addons === "object" && !Array.isArray(raw.addons)) {
      for (const [id, val] of Object.entries(raw.addons)) {
        if (!addonById(id)) continue;
        const n = parseInt(val, 10);
        if (Number.isFinite(n) && n >= 1) addons[id] = Math.min(CONFIG.maxAddonQty, n);
      }
    }

    let key = typeof raw.key === "string" && SAFE_KEY_RE.test(raw.key) ? raw.key : makeKey();
    while (usedKeys.has(key)) key = makeKey();
    usedKeys.add(key);

    const note = typeof raw.note === "string" ? raw.note.trim().slice(0, 500) : "";
    const item = { key, dish: raw.dish, size: raw.size, spice: raw.spice, addons, qty, note };
    if (bundle) item.bundle = bundle;
    clean.push(item);
  }
  return clean;
}

let cart = loadCart();

function loadCart() {
  try { return sanitizeItems(JSON.parse(localStorage.getItem(CONFIG.storageKey))); }
  catch { return []; }
}
function saveCart() {
  try { localStorage.setItem(CONFIG.storageKey, JSON.stringify(cart)); } catch { /* storage blocked */ }
}

function loadLastOrder() {
  try { return sanitizeItems(JSON.parse(localStorage.getItem(CONFIG.lastOrderKey))); }
  catch { return []; }
}
function saveLastOrder(items) {
  try { localStorage.setItem(CONFIG.lastOrderKey, JSON.stringify(items)); } catch { /* storage blocked */ }
}

function invalidateWaPreview() {
  const preview = $("#wa-preview");
  if (preview) preview.hidden = true;
  const hint = $("#wa-preview-hint");
  if (hint) {
    hint.hidden = true;
    hint.textContent = "";
  }
}

function itemDisplayName(i) {
  const b = i.bundle ? bundleById(i.bundle) : null;
  return b ? b.name : dishById(i.dish).name;
}

function renderReorderUI() {
  const last = loadLastOrder();
  const hasLast = last.length > 0;
  const banner = $("#reorder-banner");
  const emptyBtn = $("#empty-reorder-btn");
  if (emptyBtn) emptyBtn.hidden = !hasLast;
  if (!banner) return;
  banner.hidden = !hasLast || Boolean(state.editingKey);
  if (hasLast) {
    const label = last
      .map((i) => (i.bundle ? `${i.qty}× ${itemDisplayName(i)}` : `${i.qty}× ${dishById(i.dish).name} (${sizeById(i.size).name})`))
      .join(", ");
    const total = last.reduce((s, i) => s + unitPrice(i) * i.qty, 0);
    $("#reorder-summary").textContent = `${label} · ${naira(total)}`;
  }
}

function reorderLastPack() {
  const last = loadLastOrder();
  if (!last.length) return;
  last.forEach((i) => {
    cart.push({
      ...i,
      key: makeKey(),
      addons: { ...i.addons },
    });
  });
  saveCart();
  invalidateWaPreview();
  renderCart();
  toast("✅ Last pack added", { actionLabel: "View pack →", onAction: openCart });
}

function loadCustomer() {
  try {
    const raw = JSON.parse(localStorage.getItem(CONFIG.customerKey));
    return raw && typeof raw === "object" && !Array.isArray(raw) ? raw : {};
  } catch { return {}; }
}
function saveCustomer() {
  try {
    const data = {
      name: $("#cust-name").value.trim().slice(0, 80),
      phone: $("#cust-phone").value.trim().slice(0, 25),
      altPhone: $("#cust-alt-phone")?.value.trim().slice(0, 25) || "",
      fulfil: $('input[name="fulfil"]:checked')?.value || "Delivery",
      zone: $("#cust-zone")?.value || DELIVERY_ZONES[0].id,
      timing: $('input[name="timing"]:checked')?.value || "ASAP",
      schedule: $("#cust-schedule")?.value.trim().slice(0, 100) || "",
      pay: $('input[name="pay"]:checked')?.value || "Bank transfer",
      address: $("#cust-address").value.trim().slice(0, 280),
    };
    localStorage.setItem(CONFIG.customerKey, JSON.stringify(data));
  } catch { /* storage blocked */ }
}
function hydrateCustomer() {
  const c = loadCustomer();
  if (typeof c.name === "string") $("#cust-name").value = c.name;
  if (typeof c.phone === "string") $("#cust-phone").value = c.phone;
  if (typeof c.altPhone === "string" && $("#cust-alt-phone")) $("#cust-alt-phone").value = c.altPhone;
  if (typeof c.address === "string") $("#cust-address").value = c.address;
  if (typeof c.zone === "string" && $("#cust-zone") && DELIVERY_ZONES.some((z) => z.id === c.zone)) $("#cust-zone").value = c.zone;
  if (typeof c.schedule === "string" && $("#cust-schedule")) $("#cust-schedule").value = c.schedule;
  if (c.fulfil === "Pickup") $("#fulfil-pickup").checked = true;
  if (c.timing === "Scheduled") $("#timing-later").checked = true;
  if (typeof c.pay === "string") {
    const payRadio = $$(`input[name="pay"]`).find((r) => r.value === c.pay);
    if (payRadio) payRadio.checked = true;
  }
  const hubArea = $("#pickup-hub-area");
  const hubNote = $("#pickup-hub-note");
  if (hubArea) hubArea.textContent = CONFIG.pickupHub.area;
  if (hubNote) hubNote.textContent = CONFIG.pickupHub.note;
  syncCheckoutVisibility();
}

const cartSubtotal = () => cart.reduce((s, i) => s + unitPrice(i) * i.qty, 0);
const cartCount = () => cart.reduce((s, i) => s + i.qty, 0);

function getDeliveryEstimate() {
  const isDelivery = $('input[name="fulfil"]:checked')?.value === "Delivery";
  if (!isDelivery) {
    return { fee: 0, rawFee: 0, discount: 0, label: "Free (Pickup)", eta: "~20–25 mins", isDelivery: false, zone: null };
  }
  const zone = zoneById($("#cust-zone")?.value);
  const sub = cartSubtotal();
  const qualifies = sub >= CONFIG.deliveryDiscountThreshold;
  if (zone.fee === null) {
    return {
      fee: null,
      rawFee: null,
      discount: qualifies ? CONFIG.deliveryDiscountAmount : 0,
      label: "Confirm on chat",
      eta: zone.eta,
      isDelivery: true,
      zone,
    };
  }
  const discount = qualifies ? Math.min(zone.fee, CONFIG.deliveryDiscountAmount) : 0;
  return {
    fee: zone.fee - discount,
    rawFee: zone.fee,
    discount,
    label: `~${naira(zone.fee)}`,
    eta: zone.eta,
    isDelivery: true,
    zone,
  };
}

function syncCheckoutVisibility() {
  const isDelivery = $('input[name="fulfil"]:checked')?.value === "Delivery";
  const isScheduled = $('input[name="timing"]:checked')?.value === "Scheduled";
  const hasPartyTray = cart.some((i) => i.size === "party");
  const sub = cartSubtotal();
  const requiresDeposit = hasPartyTray || sub >= CONFIG.depositThreshold;
  const transferOnly = isDelivery || requiresDeposit;

  $("#address-field").hidden = !isDelivery;
  if ($("#zone-field")) $("#zone-field").hidden = !isDelivery;
  if ($("#pickup-hub-box")) $("#pickup-hub-box").hidden = isDelivery;
  if ($("#schedule-field")) $("#schedule-field").hidden = !isScheduled;

  const del = getDeliveryEstimate();
  const asapSub = $("#asap-eta-sub");
  if (asapSub) asapSub.textContent = del.eta;

  const posRadio = $("#pay-pos");
  const cashRadio = $("#pay-cash");
  const transferRadio = $("#pay-transfer");
  if (posRadio) posRadio.disabled = transferOnly;
  if (cashRadio) cashRadio.disabled = transferOnly;
  if (transferOnly && transferRadio) transferRadio.checked = true;

  const payNote = $("#pay-policy-note");
  if (payNote) {
    if (requiresDeposit) {
      payNote.textContent = "Bank transfer deposit (50%–100%) required for Party Trays & orders ₦20,000+. Kitchen starts frying once transfer alert is confirmed.";
    } else if (isDelivery) {
      payNote.textContent = "Delivery orders are prepaid by Bank transfer after WhatsApp confirmation. Kitchen starts frying once transfer alert is confirmed.";
    } else {
      payNote.textContent = "Pay via Bank transfer, POS, or Cash on pickup — only after we confirm your order on WhatsApp.";
    }
  }

  const nudge = $("#discount-nudge");
  if (nudge) {
    const showNudge = cart.length > 0 && isDelivery;
    const unlocked = showNudge && sub >= CONFIG.deliveryDiscountThreshold;
    nudge.hidden = !showNudge;
    nudge.classList.toggle("unlocked", unlocked);
    if (showNudge) {
      if (unlocked) {
        nudge.textContent = `🎉 ${naira(CONFIG.deliveryDiscountAmount)} delivery discount unlocked on your order!`;
      } else {
        nudge.textContent = `🛵 Add ${naira(CONFIG.deliveryDiscountThreshold - sub)} more food for ${naira(CONFIG.deliveryDiscountAmount)} off delivery!`;
      }
    }
  }

  renderTotals();
}

function renderTotals() {
  const sub = cartSubtotal();
  const del = getDeliveryEstimate();
  const has = cart.length > 0;
  if ($("#fee-breakdown")) $("#fee-breakdown").hidden = !has;
  if ($("#drawer-subtotal")) $("#drawer-subtotal").textContent = naira(sub);
  if ($("#drawer-delivery-label")) $("#drawer-delivery-label").textContent = del.isDelivery ? "Est. delivery" : "Pickup";
  if ($("#drawer-delivery")) $("#drawer-delivery").textContent = has ? del.label : "₦0";

  const discountRow = $("#fee-discount-row");
  const discountVal = $("#drawer-discount");
  if (discountRow && discountVal) {
    const showDiscount = has && del.isDelivery && del.discount > 0;
    discountRow.hidden = !showDiscount;
    if (showDiscount) discountVal.textContent = `−${naira(del.discount)}`;
  }

  const etaRow = $("#drawer-eta-row");
  const etaVal = $("#drawer-eta");
  if (etaRow && etaVal) {
    const isScheduled = $('input[name="timing"]:checked')?.value === "Scheduled";
    etaVal.textContent = isScheduled ? "Scheduled slot" : del.eta;
  }

  const estTotal = del.fee === null ? sub : sub + del.fee;
  const totalText = has
    ? (del.fee === null ? `${naira(sub)} + rider` : naira(estTotal))
    : "₦0";
  if ($("#drawer-total-label")) {
    $("#drawer-total-label").textContent = del.isDelivery ? "Estimated total" : "Total";
  }
  $("#drawer-total").textContent = totalText;
  updateMobileBar();
}

function pushCartItem(item, customToastMsg) {
  cart.push(item);
  saveCart();
  invalidateWaPreview();
  renderCart();
  const btn = $("#cart-open-btn");
  btn.classList.remove("bump");
  void btn.offsetWidth;
  btn.classList.add("bump");
  const msg = customToastMsg || `✅ ${itemDisplayName(item)} (${naira(unitPrice(item) * item.qty)}) added`;
  toast(msg, { actionLabel: "View pack →", onAction: openCart });
}

function saveBuilderToCart() {
  const d = dishById(state.dish);
  if (!d || d.soldOut) {
    toast("That dish is currently sold out");
    return;
  }
  // Always read directly from #qty-value so cleared/zero + Enter never submits stale state.qty
  const qty = clampQty($("#qty-value").value);
  state.qty = qty;

  const payload = {
    dish: state.dish,
    size: state.size,
    spice: state.spice,
    addons: { ...state.addons },
    qty,
    note: $("#item-note").value.trim().slice(0, 500),
  };

  if (state.editingKey) {
    const idx = cart.findIndex((i) => i.key === state.editingKey);
    if (idx !== -1) {
      cart[idx] = { ...cart[idx], ...payload };
      saveCart();
      invalidateWaPreview();
      renderCart();
      resetBuilderExtras();
      renderReorderUI();
      toast(`✅ ${d.name} updated`, { actionLabel: "View pack →", onAction: openCart });
      return;
    }
  }

  const newItem = { key: makeKey(), ...payload };
  pushCartItem(newItem, `✅ ${sizeById(payload.size).name} ${d.name} (${naira(unitPrice(newItem) * payload.qty)}) added`);
  resetBuilderExtras();
}

function quickAddDish(dishId) {
  const d = dishById(dishId);
  if (!d || d.soldOut) return;
  const item = {
    key: makeKey(),
    dish: dishId,
    size: "regular",
    spice: "normal",
    addons: {},
    qty: 1,
    note: "",
  };
  pushCartItem(item, `✅ Regular ${d.name} (${naira(unitPrice(item))}) added`);
}

function addBundle(bundleId) {
  const b = bundleById(bundleId);
  if (!b || b.soldOut || dishById(b.dish)?.soldOut) return;
  const item = {
    key: makeKey(),
    bundle: b.id,
    dish: b.dish,
    size: "regular",
    spice: "normal",
    addons: {},
    qty: 1,
    note: "",
  };
  pushCartItem(item, `✅ ${b.name} (${naira(b.price)}) added`);
}

function addUpsellAddon(addonId) {
  const a = addonById(addonId);
  if (!a || a.soldOut || !cart.length) return;
  const target = [...cart].reverse().find((i) => i.qty === 1) || cart[cart.length - 1];
  const prev = target.addons[addonId] || 0;
  const next = Math.min(CONFIG.maxAddonQty, prev + 1);
  if (next === prev) return;
  target.addons[addonId] = next;
  saveCart();
  invalidateWaPreview();
  renderCart();
  const delta = a.price * target.qty;
  const qtySuffix = target.qty > 1 ? ` ×${target.qty} packs` : "";
  toast(`✅ Added ${a.name}${qtySuffix} (+${naira(delta)})`);
}

function describeItem(i) {
  const b = i.bundle ? bundleById(i.bundle) : null;
  const parts = b
    ? [b.desc, `${spiceById(i.spice).name} heat`]
    : [`${sizeById(i.size).name}`, `${spiceById(i.spice).name} heat`];
  const extras = Object.entries(i.addons || {})
    .filter(([id, q]) => addonById(id) && Number(q) > 0)
    .map(([id, q]) => `${addonById(id).name}${q > 1 ? " ×" + q : ""}`);
  if (extras.length) parts.push(extras.join(", "));
  return parts.join(" · ");
}

/** Build each cart row via DOM APIs (zero unescaped innerHTML from storage) */
function createCartItemEl(i) {
  const b = i.bundle ? bundleById(i.bundle) : null;
  const d = dishById(i.dish);
  const name = b ? b.name : d.name;
  const labelCtx = b ? b.name : `${d.name} (${sizeById(i.size).name})`;
  const safeKey = SAFE_KEY_RE.test(i.key) ? i.key : makeKey();

  const li = document.createElement("li");
  li.className = "cart-item";
  li.dataset.key = safeKey;

  const pic = document.createElement("picture");
  pic.style.display = "contents";
  const srcWebp = document.createElement("source");
  srcWebp.type = "image/webp";
  srcWebp.srcset = `${b ? b.imgBase : d.imgBase}-480.webp`;
  const img = document.createElement("img");
  img.src = b ? b.img : d.img;
  img.alt = "";
  img.width = 64;
  img.height = 64;
  img.loading = "lazy";
  img.decoding = "async";
  pic.append(srcWebp, img);

  const body = document.createElement("div");

  const top = document.createElement("div");
  top.className = "ci-top";
  const titleEl = document.createElement("b");
  titleEl.textContent = name;
  const priceEl = document.createElement("strong");
  priceEl.textContent = naira(unitPrice(i) * i.qty);
  top.append(titleEl, priceEl);

  const meta = document.createElement("p");
  meta.className = "ci-meta";
  meta.append(document.createTextNode(describeItem(i)));
  if (i.note) {
    meta.append(document.createElement("br"), document.createTextNode(`📝 ${i.note}`));
  }

  const actions = document.createElement("div");
  actions.className = "ci-actions";

  const stepper = document.createElement("div");
  stepper.className = "stepper sm";

  const minusBtn = document.createElement("button");
  minusBtn.type = "button";
  minusBtn.dataset.cartStep = "-1";
  minusBtn.id = `ci-${safeKey}-minus`;
  minusBtn.setAttribute("aria-label", `Decrease ${labelCtx} quantity`);
  minusBtn.textContent = "−";

  const qtyOut = document.createElement("output");
  qtyOut.setAttribute("aria-label", `${labelCtx} quantity`);
  qtyOut.textContent = String(i.qty);

  const plusBtn = document.createElement("button");
  plusBtn.type = "button";
  plusBtn.dataset.cartStep = "1";
  plusBtn.id = `ci-${safeKey}-plus`;
  plusBtn.setAttribute("aria-label", `Increase ${labelCtx} quantity`);
  plusBtn.disabled = i.qty >= CONFIG.maxPackQty;
  plusBtn.textContent = "+";

  stepper.append(minusBtn, qtyOut, plusBtn);

  const links = document.createElement("div");
  links.className = "ci-links";

  if (!b) {
    const editBtn = document.createElement("button");
    editBtn.type = "button";
    editBtn.className = "ci-edit";
    editBtn.dataset.cartEdit = "";
    editBtn.id = `ci-${safeKey}-edit`;
    editBtn.setAttribute("aria-label", `Edit ${labelCtx}`);
    editBtn.textContent = "Edit";
    links.append(editBtn);
  }

  const removeBtn = document.createElement("button");
  removeBtn.type = "button";
  removeBtn.className = "ci-remove";
  removeBtn.dataset.cartRemove = "";
  removeBtn.id = `ci-${safeKey}-remove`;
  removeBtn.setAttribute("aria-label", `Remove ${labelCtx}`);
  removeBtn.textContent = "Remove";
  links.append(removeBtn);

  actions.append(stepper, links);
  body.append(top, meta, actions);
  li.append(pic, body);
  return li;
}

function renderCart() {
  const list = $("#cart-items");
  const has = cart.length > 0;
  $("#empty-cart").hidden = has;
  $("#checkout-form").hidden = !has;
  if ($("#clear-pack-row")) $("#clear-pack-row").hidden = !has;
  if ($("#upsell-box")) $("#upsell-box").hidden = !has;
  if (!has) invalidateWaPreview();

  // Auto-suggest Schedule when Party Tray or 10+ packs enters the cart
  const needsAdvanceSchedule = cart.some((i) => i.size === "party") || cartCount() >= CONFIG.bulkPackThreshold;
  if (needsAdvanceSchedule && !autoScheduledForBulk && $("#timing-later")) {
    $("#timing-later").checked = true;
    autoScheduledForBulk = true;
  } else if (!needsAdvanceSchedule) {
    autoScheduledForBulk = false;
  }

  list.textContent = "";
  const frag = document.createDocumentFragment();
  cart.forEach((i) => frag.appendChild(createCartItemEl(i)));
  list.appendChild(frag);

  const count = cartCount();
  $("#cart-count").textContent = String(count);
  $("#cart-open-btn").setAttribute("aria-label", `Your pack, ${count} ${count === 1 ? "item" : "items"}`);
  $("#send-whatsapp-btn").disabled = !has;

  syncCheckoutVisibility();
  updateKitchenStatusUI();
}

function restoreClearedCart() {
  if (!lastClearedCart || !lastClearedCart.length) return;
  cart = sanitizeItems(lastClearedCart);
  lastClearedCart = null;
  saveCart();
  invalidateWaPreview();
  renderCart();
  toast("✅ Pack restored");
}

/* ---------- contextual mobile bar ---------- */
const mobileMq = window.matchMedia("(max-width: 899px)");

function updateMobileBar() {
  const bar = $("#mobile-bar");
  if (!bar) return;
  const drawerOpen = $("#cart-drawer").classList.contains("open");
  if (!mobileMq.matches) {
    bar.classList.remove("show", "builder-mode");
    bar.inert = true;
    return;
  }
  const label = $("#mobile-bar-label");
  const total = $("#mobile-bar-total");
  const btn = $("#mobile-bar-btn");

  if (inBuilderSection) {
    const d = dishById(state.dish);
    const s = sizeById(state.size);
    bar.classList.add("show", "builder-mode");
    bar.inert = drawerOpen;
    if (label) label.textContent = state.editingKey ? `Editing · ${d.name} (${s.name})` : `${d.name} · ${s.name}`;
    if (total) total.textContent = naira(unitPrice() * state.qty);
    if (btn) {
      btn.textContent = state.editingKey ? "Save changes" : "Add to pack";
      btn.dataset.mode = "builder";
      btn.disabled = Boolean(d.soldOut);
    }
    return;
  }

  const has = cart.length > 0;
  bar.classList.remove("builder-mode");
  bar.classList.toggle("show", has);
  bar.inert = !has || drawerOpen;
  if (label) label.textContent = has ? `Your pack (${cartCount()})` : "Your pack";
  if (total) total.textContent = naira(cartSubtotal());
  if (btn) {
    btn.textContent = "View order";
    btn.dataset.mode = "cart";
    btn.disabled = false;
  }
}

/* ---------- drawer (WCAG 2.1 AA focus trap + inert background) ---------- */
let lastFocus = null;
const bgRegions = () => [$("#site-header"), $("main"), $(".site-footer"), $("#mobile-bar")].filter(Boolean);

function getDrawerFocusables() {
  const drawer = $("#cart-drawer");
  return $$(
    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])',
    drawer
  ).filter((el) => !el.closest("[hidden]") && el.offsetParent !== null);
}

function openCart() {
  const drawer = $("#cart-drawer");
  const wasOpen = drawer.classList.contains("open");
  if (!wasOpen) lastFocus = document.activeElement;

  hideToast();
  updateKitchenStatusUI();
  syncCheckoutVisibility();

  drawer.inert = false;
  drawer.classList.add("open");
  $("#scrim").classList.add("open");
  drawer.setAttribute("aria-hidden", "false");
  $("#cart-open-btn").setAttribute("aria-expanded", "true");
  bgRegions().forEach((el) => { el.inert = true; });
  document.body.style.overflow = "hidden";
  setTimeout(() => $("#cart-close-btn").focus(), 50);
}

function closeCart({ restoreFocus = true } = {}) {
  const drawer = $("#cart-drawer");
  drawer.classList.remove("open");
  $("#scrim").classList.remove("open");
  drawer.setAttribute("aria-hidden", "true");
  drawer.inert = true;
  $("#cart-open-btn").setAttribute("aria-expanded", "false");
  bgRegions().forEach((el) => { el.inert = false; });
  document.body.style.overflow = "";
  updateMobileBar();

  if ($("#toast")?.classList.contains("in-drawer")) hideToast();

  if (restoreFocus) {
    const canFocusLast = lastFocus && document.contains(lastFocus) && !lastFocus.closest("#cart-drawer, #toast") && !lastFocus.disabled;
    (canFocusLast ? lastFocus : $("#cart-open-btn"))?.focus?.();
  }
}

/* ---------- WhatsApp checkout ---------- */
function generateOrderRef() {
  return "GIZ-" + Math.floor(1000 + Math.random() * 9000);
}

function buildWhatsAppMessage({ ref, name, phone, altPhone, fulfil, zone, timing, schedule, address, pay }) {
  const sub = cartSubtotal();
  const del = getDeliveryEstimate();
  const lines = [
    `*New Order #${ref} — GIZ ON D GO* 🔥`,
    `Items to pack: ${cartCount()} pack(s)`,
    "",
  ];
  cart.forEach((i, n) => {
    const b = i.bundle ? bundleById(i.bundle) : null;
    if (b) {
      lines.push(`*${n + 1}. ${b.name}* × ${i.qty}: ${naira(unitPrice(i) * i.qty)}`);
      lines.push(`   Includes: ${b.desc}`);
      lines.push(`   Heat: ${spiceById(i.spice).name}`);
    } else {
      const d = dishById(i.dish);
      lines.push(`*${n + 1}. ${d.name}* (${sizeById(i.size).name}) × ${i.qty}: ${naira(unitPrice(i) * i.qty)}`);
      lines.push(`   Heat: ${spiceById(i.spice).name}`);
    }
    const extras = Object.entries(i.addons || {}).filter(([id, q]) => addonById(id) && Number(q) > 0);
    if (extras.length) {
      lines.push(`   Extras: ${extras.map(([id, q]) => `${addonById(id).name}${q > 1 ? " ×" + q : ""}`).join(", ")}`);
    }
    if (i.note) lines.push(`   Note: ${sanitizeWaField(i.note, 500)}`);
  });

  lines.push("", `Food subtotal: ${naira(sub)}`);
  if (fulfil === "Delivery") {
    lines.push(`Est. delivery (${zone.label}): ${del.rawFee === null ? "Confirm on chat" : naira(del.rawFee)}`);
    if (del.discount > 0) lines.push(`Delivery discount (₦15k+ food): −${naira(del.discount)}`);
    lines.push(`*Estimated total: ${del.fee === null ? `${naira(sub)} + rider` : naira(sub + del.fee)}*`);
  } else {
    lines.push(`Pickup: Free (₦0) — ${CONFIG.pickupHub.area}`);
    lines.push(`Pickup pin: ${CONFIG.pickupHub.note}`);
    lines.push(`*Total: ${naira(sub)}*`);
  }

  lines.push(
    "",
    `${fulfil === "Delivery" ? "🛵 Delivery" : "🏃 Pickup"} · ${timing === "Scheduled" ? `📅 ${sanitizeWaField(schedule, 100)}` : `⚡ ASAP (${del.eta})`}`,
    `Payment: ${pay}`,
    `Transfer narration: #${ref}`
  );
  if (pay === "Bank transfer") {
    lines.push("Kitchen starts frying once transfer alert is confirmed.");
  }
  lines.push(
    "",
    `Name: ${sanitizeWaField(name, 80)}`,
    `Phone: ${phone}`
  );
  if (altPhone) lines.push(`Alt / Recipient phone: ${altPhone}`);
  if (fulfil === "Delivery") {
    lines.push(`Address: ${sanitizeWaField(address, 280)}`);
    lines.push("Tip: Please drop your WhatsApp live location pin & estate gate code after sending.");
  }
  lines.push("", "Please confirm my order and payment details. Thank you!");
  return lines.join("\n");
}

function clearFormErrors() {
  const err = $("#form-error");
  if (err) err.textContent = "";
  ["#cust-schedule", "#cust-name", "#cust-phone", "#cust-alt-phone", "#cust-address"].forEach((sel) => {
    const el = $(sel);
    if (!el) return;
    el.removeAttribute("aria-invalid");
    el.removeAttribute("aria-describedby");
  });
}

function setFieldError(sel, message) {
  const err = $("#form-error");
  if (err) err.textContent = message;
  const el = $(sel);
  if (el) {
    el.setAttribute("aria-invalid", "true");
    el.setAttribute("aria-describedby", "form-error");
    el.focus();
  }
}

function sendOrder() {
  clearFormErrors();
  const name = $("#cust-name").value.trim();
  const rawPhone = $("#cust-phone").value.trim();
  const rawAltPhone = $("#cust-alt-phone")?.value.trim() || "";
  const fulfil = $('input[name="fulfil"]:checked')?.value || "Delivery";
  const zone = zoneById($("#cust-zone")?.value);
  const timing = $('input[name="timing"]:checked')?.value || "ASAP";
  const schedule = $("#cust-schedule")?.value.trim() || "";
  const pay = $('input[name="pay"]:checked')?.value || "Bank transfer";
  const address = $("#cust-address").value.trim();
  const err = $("#form-error");

  if (!cart.length) {
    err.textContent = "Your pack is empty.";
    return;
  }
  if (timing === "Scheduled" && schedule.length < 3) {
    setFieldError("#cust-schedule", "Please enter your preferred date & time.");
    return;
  }
  if (!name) {
    setFieldError("#cust-name", "Please add your name.");
    return;
  }
  const phone = cleanPhone(rawPhone);
  if (!/^\+?\d{10,15}$/.test(phone)) {
    setFieldError("#cust-phone", "Please add a valid phone number (e.g. 0803 123 4567).");
    return;
  }
  let altPhone = "";
  if (rawAltPhone) {
    altPhone = cleanPhone(rawAltPhone);
    if (!/^\+?\d{10,15}$/.test(altPhone)) {
      setFieldError("#cust-alt-phone", "Alternate phone looks invalid (e.g. 0803 123 4567).");
      return;
    }
  }
  if (fulfil === "Delivery" && address.length < 6) {
    setFieldError("#cust-address", "Please add your delivery address & landmark.");
    return;
  }

  saveCustomer();
  saveLastOrder(cart);
  renderReorderUI();

  const ref = generateOrderRef();
  const msg = buildWhatsAppMessage({ ref, name, phone, altPhone, fulfil, zone, timing, schedule, address, pay });
  const encodedUrl = `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
  const isTooLong = encodedUrl.length > CONFIG.waMaxUrlLength;
  const targetUrl = isTooLong ? `https://wa.me/${CONFIG.whatsappNumber}` : encodedUrl;

  const preview = $("#wa-preview");
  const hint = $("#wa-preview-hint");
  if (preview) {
    $("#wa-preview-text").textContent = msg;
    $("#wa-direct-link").href = targetUrl;
    preview.hidden = false;
    preview.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  if (isTooLong) {
    if (hint) {
      hint.textContent = "Long order detected — tap 'Copy order text' below, then tap 'Open WhatsApp' and paste so nothing gets cut off.";
      hint.hidden = false;
    }
    toast("📋 Long order — tap Copy order text & paste in WhatsApp");
    return;
  }

  const popup = window.open(targetUrl, "_blank");
  if (popup) {
    try { popup.opener = null; } catch { /* cross-origin */ }
  } else if (hint) {
    hint.textContent = "Browser blocked opening WhatsApp automatically — tap 'Open WhatsApp' or 'Copy order text' below.";
    hint.hidden = false;
    toast("Tap Open WhatsApp or Copy order text below");
  }
}

/* ---------- toast ---------- */
let toastTimer;

function hideToast() {
  const t = $("#toast");
  if (!t) return;
  clearTimeout(toastTimer);
  t.classList.remove("show", "in-drawer");
  t.inert = true;
  t.textContent = "";
}

function toast(msg, { actionLabel, onAction } = {}) {
  const t = $("#toast");
  if (!t) return;
  const drawerOpen = $("#cart-drawer")?.classList.contains("open");
  const showAction = actionLabel && typeof onAction === "function" && !(drawerOpen && actionLabel === "View pack →");

  t.textContent = "";
  const span = document.createElement("span");
  span.textContent = msg;
  t.appendChild(span);

  if (showAction) {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "toast-action";
    btn.textContent = actionLabel;
    btn.addEventListener("click", () => {
      hideToast();
      onAction();
    });
    t.appendChild(btn);
  }

  t.classList.toggle("in-drawer", Boolean(drawerOpen));
  t.inert = false;
  t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(hideToast, showAction ? 4200 : 2400);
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

  // Add-on tabs & steppers (in-place updates, full keyboard focus preservation)
  $("#addon-options").addEventListener("click", (e) => {
    const tab = e.target.closest("[data-addon-tab]");
    if (tab) {
      setActiveAddonTab(tab.dataset.addonTab);
      return;
    }
    const btn = e.target.closest("[data-addon-step]");
    if (!btn) return;
    const id = btn.closest("[data-addon]").dataset.addon;
    const addon = addonById(id);
    if (!addon || addon.soldOut) return;
    const step = Number(btn.dataset.addonStep);
    const next = Math.max(0, Math.min(CONFIG.maxAddonQty, (state.addons[id] || 0) + step));
    if (next) state.addons[id] = next; else delete state.addons[id];
    syncAddonUI();
    renderSummary();
    // If decrement disabled the minus button, move focus cleanly to plus instead of losing to <body>
    if (step < 0 && next === 0) {
      $(`#addon-${id}-plus`)?.focus();
    } else if (step > 0 && next >= CONFIG.maxAddonQty) {
      $(`#addon-${id}-minus`)?.focus();
    }
  });

  $("#addon-options").addEventListener("keydown", (e) => {
    const tab = e.target.closest("[data-addon-tab]");
    if (!tab) return;
    const ids = ADDON_GROUPS.map((g) => g.id);
    const idx = ids.indexOf(tab.dataset.addonTab);
    if (idx === -1) return;
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % ids.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + ids.length) % ids.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = ids.length - 1;
    else return;
    e.preventDefault();
    setActiveAddonTab(ids[nextIdx], { focus: true });
  });

  // Pack qty stepper + direct typing for bulk orders
  $("#qty-minus").addEventListener("click", () => {
    state.qty = Math.max(1, state.qty - 1);
    $("#qty-value").value = String(state.qty);
    renderSummary();
  });
  $("#qty-plus").addEventListener("click", () => {
    state.qty = Math.min(CONFIG.maxPackQty, state.qty + 1);
    $("#qty-value").value = String(state.qty);
    renderSummary();
  });
  $("#qty-value").addEventListener("input", (e) => {
    const raw = parseInt(e.target.value, 10);
    if (Number.isFinite(raw) && raw >= 1) {
      state.qty = Math.min(CONFIG.maxPackQty, raw);
      renderSummary();
    }
  });
  $("#qty-value").addEventListener("blur", (e) => {
    state.qty = clampQty(e.target.value);
    e.target.value = String(state.qty);
    renderSummary();
  });

  // Cancel editing
  $("#cancel-edit-btn")?.addEventListener("click", () => {
    resetBuilderExtras();
    renderReorderUI();
    toast("Edit cancelled");
  });

  // Reorder buttons
  $("#reorder-btn")?.addEventListener("click", reorderLastPack);
  $("#empty-reorder-btn")?.addEventListener("click", reorderLastPack);

  // Add / save pack
  $("#builder-form").addEventListener("submit", (e) => {
    e.preventDefault();
    saveBuilderToCart();
  });

  // Pick, Party Tray Pick, Bundle Add & Quick Add CTAs
  document.addEventListener("click", (e) => {
    const quick = e.target.closest("[data-quick-add]");
    if (quick) {
      quickAddDish(quick.dataset.quickAdd);
      return;
    }
    const bundle = e.target.closest("[data-bundle-add]");
    if (bundle) {
      addBundle(bundle.dataset.bundleAdd);
      return;
    }
    const pickParty = e.target.closest("[data-pick-party]");
    if (pickParty) {
      if ($("#cart-drawer").classList.contains("open")) closeCart({ restoreFocus: false });
      selectDish(pickParty.dataset.pickParty, { scroll: true, focus: true, size: "party", clearEdit: true });
      return;
    }
    const pick = e.target.closest("[data-pick]");
    if (pick) {
      if ($("#cart-drawer").classList.contains("open")) closeCart({ restoreFocus: false });
      const targetSize = pick.dataset.pickSize || "regular";
      selectDish(pick.dataset.pick, { scroll: true, focus: true, size: targetSize, clearEdit: true });
    }
  });

  // In-cart 1-tap upsells
  $("#upsell-list")?.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-upsell-id]");
    if (chip) addUpsellAddon(chip.dataset.upsellId);
  });

  // Cart item actions (qty +/-, Edit, Remove — preserves keyboard focus!)
  $("#cart-items").addEventListener("click", (e) => {
    const li = e.target.closest(".cart-item");
    if (!li) return;
    const key = li.dataset.key;
    const idx = cart.findIndex((i) => i.key === key);
    if (idx === -1) return;
    const item = cart[idx];

    if (e.target.closest("[data-cart-edit]")) {
      startEditingCartItem(item.key);
      return;
    }

    const step = e.target.closest("[data-cart-step]");
    let focusTargetId = null;
    if (step) {
      const delta = Number(step.dataset.cartStep);
      item.qty = Math.min(CONFIG.maxPackQty, item.qty + delta);
      if (item.qty < 1) {
        if (state.editingKey === item.key) {
          resetBuilderExtras();
          renderReorderUI();
        }
        cart.splice(idx, 1);
      } else {
        focusTargetId = delta > 0
          ? (item.qty >= CONFIG.maxPackQty ? `#ci-${key}-minus` : `#ci-${key}-plus`)
          : `#ci-${key}-minus`;
      }
    } else if (e.target.closest("[data-cart-remove]")) {
      if (state.editingKey === item.key) {
        resetBuilderExtras();
        renderReorderUI();
      }
      cart.splice(idx, 1);
    } else {
      return;
    }

    saveCart();
    invalidateWaPreview();
    renderCart();

    if (focusTargetId && $(focusTargetId)) {
      $(focusTargetId).focus();
    } else if (cart.length > 0) {
      const fallbackItem = cart[Math.min(idx, cart.length - 1)];
      $(`#ci-${fallbackItem.key}-minus`)?.focus();
    } else {
      ($("#empty-add-gizdodo") || $("#cart-close-btn"))?.focus();
    }
  });

  // Clear entire pack (with Undo safety)
  $("#cart-clear-btn")?.addEventListener("click", () => {
    if (!cart.length) return;
    lastClearedCart = cart.map((i) => ({ ...i, addons: { ...i.addons } }));
    cart = [];
    if (state.editingKey) {
      resetBuilderExtras();
      renderReorderUI();
    }
    saveCart();
    invalidateWaPreview();
    renderCart();
    $("#empty-add-gizdodo")?.focus();
    toast("🗑️ Pack cleared", { actionLabel: "Undo", onAction: restoreClearedCart });
  });

  // Drawer open/close + Escape + Tab focus trap
  $("#cart-open-btn").addEventListener("click", openCart);
  $("#mobile-bar-btn").addEventListener("click", () => {
    if ($("#mobile-bar-btn").dataset.mode === "builder") {
      saveBuilderToCart();
    } else {
      openCart();
    }
  });
  $("#cart-close-btn").addEventListener("click", () => closeCart());
  $("#scrim").addEventListener("click", () => closeCart());

  document.addEventListener("keydown", (e) => {
    const drawer = $("#cart-drawer");
    if (!drawer.classList.contains("open")) return;
    if (e.key === "Escape") {
      e.preventDefault();
      closeCart();
      return;
    }
    if (e.key === "Tab") {
      const focusables = getDrawerFocusables();
      if (!focusables.length) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey) {
        if (document.activeElement === first || !drawer.contains(document.activeElement)) {
          e.preventDefault();
          last.focus();
        }
      } else if (document.activeElement === last || !drawer.contains(document.activeElement)) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  // Checkout controls, form submit & customer persistence
  $("#checkout-form").addEventListener("submit", (e) => {
    e.preventDefault();
    sendOrder();
  });

  $$('input[name="fulfil"], input[name="timing"], input[name="pay"]').forEach((r) =>
    r.addEventListener("change", () => {
      clearFormErrors();
      invalidateWaPreview();
      syncCheckoutVisibility();
      saveCustomer();
    })
  );
  $("#cust-zone")?.addEventListener("change", () => {
    clearFormErrors();
    invalidateWaPreview();
    syncCheckoutVisibility();
    saveCustomer();
  });
  ["#cust-name", "#cust-phone", "#cust-alt-phone", "#cust-address", "#cust-schedule"].forEach((sel) => {
    $(sel)?.addEventListener("input", () => {
      clearFormErrors();
      invalidateWaPreview();
      saveCustomer();
    });
  });

  $("#wa-copy-btn")?.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#wa-preview-text").textContent);
      toast("📋 Order copied — paste in WhatsApp");
    } catch {
      toast("Select and copy the order text above");
    }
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

  // Contextual mobile bar when #build is in viewport
  const buildSection = $("#build");
  if (buildSection && "IntersectionObserver" in window) {
    const buildIo = new IntersectionObserver(
      (entries) => {
        inBuilderSection = Boolean(entries[0]?.isIntersecting);
        updateMobileBar();
      },
      { threshold: 0.08 }
    );
    buildIo.observe(buildSection);
  }
  mobileMq.addEventListener?.("change", updateMobileBar);

  // Reveal on scroll (progressive enhancement: only hide via .js-ready right before observing)
  if ("IntersectionObserver" in window) {
    document.documentElement.classList.add("js-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (en.isIntersecting) {
            en.target.classList.add("in");
            io.unobserve(en.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
    );
    $$(".reveal").forEach((el) => io.observe(el));
  }

  // Keep kitchen status fresh on long-lived mobile tabs
  document.addEventListener("visibilitychange", () => {
    if (!document.hidden) updateKitchenStatusUI();
  });
  setInterval(updateKitchenStatusUI, 60000);
}

/* ---------- init ---------- */
function init() {
  $("#year").textContent = String(new Date().getFullYear());
  renderDishOptions();
  syncMenuSoldOut();
  renderSizeOptions();
  renderSpiceOptions();
  renderAddonOptions();
  renderDeliveryZones();
  renderUpsells();
  renderFooterSocials();
  renderSummary();
  hydrateCustomer();
  renderCart();
  renderReorderUI();
  updateKitchenStatusUI();
  bindEvents();

  if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {});
    });
  }
}
init();
