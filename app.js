const WHATSAPP_NUMBER = "523324640820";
const CUSTOMER_KEY = "gold-dogs-customer";
const CART_KEY = "gold-dogs-cart-v2";
const PENDING_SENT_ORDER_KEY = "gold-dogs-pending-sent-order-v2";
const IMPORTANT_ORDER_NOTE =
  "_*IMPORTANTE: COMUNÍCATE CON UN MESERO PARA QUE CONFIRME TU PEDIDO.*_";

let categories = [
  ["individuales", "Dogs individuales", "Dogs", "El clásico Gold Dogs para una persona."],
  ["duos", "Dogos duos", "Duos", "Dos piezas para compartir o para llegar con hambre real."],
  ["combos", "Dogos combos", "Combos", "La opción rápida cuando quieres algo completo."],
  ["box-x3", "Dogos box x3", "Box x3", "Tres piezas listas para mesa, oficina o antojo serio."],
  ["hamburguesas", "Hamburguesas", "Burgers", "Pan dorado, carne jugosa y combinaciones potentes."],
  ["pollo", "Nuevo pollo", "Pollo", "Alitas, boneless y costillas con actitud de botana grande."],
  ["acompanamientos", "Acompañamientos", "Acomp.", "Crujientes para completar cualquier orden."],
  ["extras", "Extras", "Extras", "Toppings para llevar tu orden a otro nivel."],
  ["bebidas", "Bebidas", "Bebidas", "Refrescos fríos para cerrar bien la comida."],
].map(([id, label, shortLabel, description]) => ({
  availability: defaultAvailability(), description, id, label, shortLabel,
}));

let items = [
  ["gold-bacon", "individuales", "GOLD Bacon", 46, "Hot dog individual con perfil ahumado y toque bacon.", "hotdog", true],
  ["gold-cheese", "individuales", "GOLD Cheese", 48, "Hot dog individual con queso fundido estilo Gold.", "hotdog"],
  ["gold-classic", "individuales", "GOLD Classic", 42, "La base clásica: directo, cómodo y rendidor.", "hotdog"],
  ["gold-king", "individuales", "GOLD King", 75, "Versión más cargada para un antojo fuerte.", "hotdog", true],
  ["gold-king-supreme", "individuales", "GOLD King Supreme", 98, "El individual más completo de la línea Gold.", "hotdog"],
  ["gold-supreme", "individuales", "GOLD Supreme", 54, "Más sabor, más topping y precio amable.", "hotdog"],
  ["duo-bacon", "duos", "DUO Bacon", 125, "Dos hot dogs con toque bacon para compartir.", "hotdog"],
  ["duo-cheese", "duos", "DUO Cheese", 130, "Dos piezas con queso, buena opción para pareja.", "hotdog"],
  ["duo-classic", "duos", "DUO Classic", 120, "Dos clásicos sin complicarse.", "hotdog"],
  ["duo-king", "duos", "DUO King", 170, "Doble porción con estilo King.", "hotdog", true],
  ["duo-king-supreme", "duos", "DUO King Supreme", 205, "Dos hot dogs cargados para hambre seria.", "hotdog"],
  ["duo-supreme", "duos", "DUO Supreme", 140, "Dúo equilibrado con sabor Supreme.", "hotdog"],
  ["combo-bacon", "combos", "COMBO Bacon", 77, "Combo con perfil ahumado y porción práctica.", "hotdog"],
  ["combo-cheese", "combos", "COMBO Cheese", 80, "Combo con queso para ir a la segura.", "hotdog"],
  ["combo-classic", "combos", "COMBO Classic", 74, "Combo clásico de batalla.", "hotdog"],
  ["combo-king", "combos", "COMBO King", 105, "Más cargado y con mejor presencia.", "hotdog"],
  ["combo-king-supreme", "combos", "COMBO King Supreme", 120, "El combo más fuerte de la categoría.", "hotdog", true],
  ["combo-supreme", "combos", "COMBO Supreme", 84, "Combo con sabor completo sin subir demasiado.", "hotdog"],
  ["box-x3-bacon", "box-x3", "BOX X3 Bacon", 160, "Tres piezas con toque bacon.", "hotdog"],
  ["box-x3-cheese", "box-x3", "BOX X3 Cheese", 169, "Tres hot dogs con queso para compartir.", "hotdog"],
  ["box-x3-classic", "box-x3", "BOX X3 Classic", 150, "Tres clásicos listos para grupo.", "hotdog"],
  ["box-x3-king", "box-x3", "BOX X3 King", 240, "Tres piezas en versión King.", "hotdog", true],
  ["box-x3-king-supreme", "box-x3", "BOX X3 King Supreme", 310, "El box más potente del menú.", "hotdog"],
  ["box-x3-supreme", "box-x3", "BOX X3 Supreme", 185, "Tres piezas Supreme para compartir bien.", "hotdog"],
  ["burguer-supreme", "hamburguesas", "BURGUER Supreme", 109, "Hamburguesa Supreme con presencia fuerte.", "burger", true],
  ["burguer-supreme-doble", "hamburguesas", "BURGUER Supreme Doble", 179, "Doble carne, doble intención.", "burger"],
  ["combo-burguer", "hamburguesas", "COMBO Búrguer", 45, "Complemento de combo para hamburguesa.", "burger"],
  ["gold-burger", "hamburguesas", "GOLD Burger", 85, "La burger de casa con sello Gold.", "burger"],
  ["hamburguesa-combo-pollo", "hamburguesas", "Hamburguesa combo pollo", 125, "Opción de pollo en formato combo.", "burger"],
  ["alas-8pz", "pollo", "Alas 8pz", 146, "Ocho piezas de alitas para botanear.", "wings"],
  ["boneles", "pollo", "Boneless", 166, "Bocados de pollo estilo boneless.", "wings", true],
  ["costillas", "pollo", "Costillas", 125, "Costillas con sabor fuerte y porción cómoda.", "wings"],
  ["aros-cebolla", "acompanamientos", "Aros de cebolla 12", 40, "Doce aros crujientes para acompañar.", "rings"],
  ["dedos-queso", "acompanamientos", "Dedos de queso 12", 88, "Doce dedos de queso dorados y suaves por dentro.", "fries", true],
  ["papas-francesa", "acompanamientos", "Papas a la francesa", 35, "Papas doradas, sencillas y cumplidoras.", "fries"],
  ["cebolla-guisada", "extras", "Cebolla GUISADA", 18, "Extra de cebolla guisada.", "extras"],
  ["queso-manchego", "extras", "Queso MANCHEGO", 30, "Extra de queso manchego.", "extras"],
  ["tocino", "extras", "Tocino", 20, "Extra de tocino para subirle el sabor.", "extras"],
  ["cambio-refresco", "bebidas", "Cambio refresco lata 355 ml", 8, "Cambio de refresco en lata.", "drinks"],
  ["coca-cola", "bebidas", "Coca cola", 26, "Refresco frío.", "drinks"],
  ["coca-light", "bebidas", "Coca light 355 ml lata", 34, "Lata 355 ml.", "drinks"],
  ["coca-zero", "bebidas", "Coca Zero 355 ml lata", 34, "Lata 355 ml.", "drinks"],
  ["fanta", "bebidas", "Fanta 355 ml lata", 34, "Lata 355 ml.", "drinks"],
  ["fresca", "bebidas", "Fresca 355 ml lata", 34, "Lata 355 ml.", "drinks"],
  ["mundet", "bebidas", "Mundet 355 ml lata", 34, "Lata 355 ml.", "drinks"],
  ["sprite", "bebidas", "Sprite 355 ml lata", 34, "Lata 355 ml.", "drinks"],
].map(([id, categoryId, name, price, description, imageKind, featured]) => ({
  availability: defaultAvailability(), categoryId, description, featured: Boolean(featured), id,
  imageKind, modifierGroups: defaultModifierGroups({ categoryId, id }), name, price,
  promotion: defaultPromotion(),
}));

const defaultPhotoPositions = {
  hotdog: "12% 12%", burger: "86% 14%", wings: "12% 58%", fries: "18% 91%",
  rings: "86% 88%", drinks: "78% 56%", extras: "52% 58%",
};

let photoPositions = { ...defaultPhotoPositions };
let categoryById = new Map(categories.map((category) => [category.id, category]));
let activeCategory = "todo";
let highlightedItemId = "";
let cart = [];
let orderWasSent = false;
let sentOrderDetails = null;
let customizerModal;
let customizerItem = null;
let customizerSelections = new Map();
let customizerStep = 1;
let customizerNote = "";
let customizerEditingLineId = "";
let customizerReturnToOrder = false;
let orderModal;
let checkoutState = emptyCheckout();
let checkoutStep = 1;
let checkoutErrorsVisible = false;

const currency = new Intl.NumberFormat("es-MX", { currency: "MXN", maximumFractionDigits: 0, style: "currency" });
const grid = document.querySelector("#menuGrid");
const categoriesNav = document.querySelector("#categories");
const searchInput = document.querySelector("#search");
const activeLabel = document.querySelector("#activeLabel");
const activeDescription = document.querySelector("#activeDescription");
const emptyState = document.querySelector("#emptyState");
const orderCount = document.querySelector("#orderCount");
const orderTotal = document.querySelector("#orderTotal");
const sendWhatsapp = document.querySelector("#sendWhatsapp");
const newOrderButton = document.querySelector("#newOrder");
const heroRecommended = document.querySelector("#heroRecommended");

function defaultAvailability() {
  return { mode: "available", note: "", soldOutDate: "", schedule: { days: [], enabled: false, end: "", start: "" } };
}

function defaultPromotion() {
  return { enabled: false, label: "Promoción", price: 0, schedule: { days: [], enabled: false, end: "", start: "" } };
}

function option(id, name, price = 0, recommended = false) {
  return { active: true, id, name, price, recommended };
}

function defaultModifierGroups(item) {
  const removeIngredients = {
    id: "quitar-ingredientes", max: 4, min: 0, name: "¿Quieres quitar algún ingrediente?",
    options: [option("sin-cebolla", "Sin cebolla"), option("sin-jitomate", "Sin jitomate"), option("sin-chile", "Sin chile"), option("sin-mayonesa", "Sin mayonesa")],
    required: false,
  };
  const extras = {
    id: "extras-recomendados", max: 3, min: 0, name: "Hazlo todavía mejor",
    options: [option("tocino-extra", "Tocino extra", 20, true), option("queso-manchego", "Queso manchego", 30), option("cebolla-guisada", "Cebolla guisada", 18)],
    required: false,
  };
  if (item.categoryId === "combos") {
    return [{
      id: "elige-bebida", max: 1, min: 1, name: "Elige tu bebida",
      options: [option("coca-cola", "Coca-Cola"), option("coca-zero", "Coca-Cola Zero"), option("sprite", "Sprite")], required: true,
    }, removeIngredients, extras];
  }
  if (item.categoryId === "pollo") {
    return [{
      id: "elige-salsa", max: 1, min: 1, name: "Elige la salsa",
      options: [option("bbq", "BBQ", 0, true), option("bufalo", "Búfalo"), option("mango-habanero", "Mango habanero")], required: true,
    }, {
      id: "dips", max: 2, min: 0, name: "Dips y complementos",
      options: [option("ranch", "Dip ranch", 15, true), option("blue-cheese", "Blue cheese", 18)], required: false,
    }];
  }
  if (["individuales", "duos", "box-x3", "hamburguesas"].includes(item.categoryId)) return [removeIngredients, extras];
  return [];
}

function emptyCheckout() {
  return { address: "", cashAmount: "", customerName: "", orderType: "", paymentMethod: "", phone: "", transferAccepted: false };
}

function applyMenu(menu) {
  if (!menu || !Array.isArray(menu.categories) || !Array.isArray(menu.items)) return false;
  const nextCategories = menu.categories.filter((category) => category?.id && category?.label).map((category) => ({
    ...category, availability: category.availability || defaultAvailability(),
  }));
  const nextItems = menu.items.filter((item) => item?.id && item?.name).map((item) => ({
    ...item,
    availability: item.availability || (item.active === false ? { ...defaultAvailability(), mode: "disabled" } : defaultAvailability()),
    modifierGroups: Array.isArray(item.modifierGroups) ? item.modifierGroups : defaultModifierGroups(item),
    promotion: item.promotion || defaultPromotion(),
  }));
  if (!nextCategories.length || !nextItems.length) return false;
  categories = nextCategories;
  items = nextItems;
  photoPositions = { ...defaultPhotoPositions, ...(menu.photoPositions || {}) };
  categoryById = new Map(categories.map((category) => [category.id, category]));
  if (activeCategory !== "todo" && !categoryById.has(activeCategory)) activeCategory = "todo";
  cart = cart.filter((line) => items.some((item) => item.id === line.itemId));
  persistCart();
  return true;
}

async function loadSavedMenu() {
  try {
    const response = await fetch("/api/menu", { cache: "no-store" });
    if (!response.ok) return;
    if (applyMenu(await response.json())) render();
  } catch {
    // El menú integrado sigue disponible si la API local no está levantada.
  }
}

function normalize(value) {
  return String(value || "").normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();
}

function localDateKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
}

function minutesFromTime(value) {
  const match = /^(\d{2}):(\d{2})$/.exec(value || "");
  return match ? Number(match[1]) * 60 + Number(match[2]) : null;
}

function scheduleIsActive(schedule, now = new Date()) {
  if (!schedule?.enabled) return true;
  const days = Array.isArray(schedule.days) ? schedule.days.map(Number) : [];
  if (days.length && !days.includes(now.getDay())) return false;
  const start = minutesFromTime(schedule.start);
  const end = minutesFromTime(schedule.end);
  if (start === null || end === null) return true;
  const current = now.getHours() * 60 + now.getMinutes();
  return start <= end ? current >= start && current <= end : current >= start || current <= end;
}

function scheduleLabel(schedule) {
  if (!schedule?.enabled) return "";
  const dayNames = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const days = Array.isArray(schedule.days) ? schedule.days.map(Number) : [];
  const dayText = days.length === 1 ? `Solo disponible el ${dayNames[days[0]]}` : days.length && days.length < 7 ? `Disponible ${days.map((day) => dayNames[day]).join(", ")}` : "Disponible todos los días";
  return schedule.start && schedule.end ? `${dayText}, de ${schedule.start} a ${schedule.end}` : dayText;
}

function ruleAvailability(rule, fallbackLabel) {
  const availability = rule || defaultAvailability();
  if (availability.mode === "disabled") return { available: false, message: availability.note || "No disponible por el momento" };
  if (availability.mode === "soldout-today" && (!availability.soldOutDate || availability.soldOutDate === localDateKey())) {
    return { available: false, message: availability.note || "Agotado por hoy" };
  }
  if (!scheduleIsActive(availability.schedule)) {
    return { available: false, message: availability.note || scheduleLabel(availability.schedule) || fallbackLabel };
  }
  return { available: true, message: "" };
}

function itemAvailability(item) {
  const categoryState = ruleAvailability(categoryById.get(item.categoryId)?.availability, "Categoría no disponible ahora");
  if (!categoryState.available) return categoryState;
  const productState = ruleAvailability(item.availability, "Producto no disponible ahora");
  if (!productState.available) return productState;
  const includedDrink = (item.modifierGroups || []).find((group) => group.id === "elige-bebida" && group.required);
  if (includedDrink && !(includedDrink.options || []).some((entry) => modifierOptionIsAvailable(includedDrink, entry))) {
    return { available: false, message: "Sin bebidas disponibles por el momento" };
  }
  return productState;
}

function modifierOptionIsAvailable(group, entry) {
  if (entry.active === false) return false;
  if (group.id !== "elige-bebida") return true;
  const drink = items.find((item) => item.id === entry.id && item.categoryId === "bebidas");
  if (!drink) return true;
  const categoryState = ruleAvailability(categoryById.get(drink.categoryId)?.availability, "Bebidas no disponibles ahora");
  return categoryState.available && ruleAvailability(drink.availability, "Bebida no disponible ahora").available;
}

function activePromotion(item) {
  const promotion = item.promotion;
  return Boolean(promotion?.enabled && Number(promotion.price) >= 0 && Number(promotion.price) < Number(item.price) && scheduleIsActive(promotion.schedule));
}

function itemPrice(item) { return activePromotion(item) ? Number(item.promotion.price) : Number(item.price) || 0; }
function lineTotal(line) { return line.unitPrice * line.quantity; }
function cartTotal() { return cart.reduce((sum, line) => sum + lineTotal(line), 0); }
function cartCount() { return cart.reduce((sum, line) => sum + line.quantity, 0); }
function itemCountInCart(itemId) { return cart.filter((line) => line.itemId === itemId).reduce((sum, line) => sum + line.quantity, 0); }
function makeLineId() { return globalThis.crypto?.randomUUID?.() || `line-${Date.now()}-${Math.random().toString(16).slice(2)}`; }
function persistCart() { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }

function restoreCart() {
  try {
    const saved = JSON.parse(localStorage.getItem(CART_KEY) || "[]");
    cart = Array.isArray(saved) ? saved.filter((line) => line?.itemId && Number(line.quantity) > 0) : [];
  } catch { cart = []; }
}

function persistPendingSentOrder(details) { localStorage.setItem(PENDING_SENT_ORDER_KEY, JSON.stringify({ cart, details })); }
function clearPendingSentOrder() { localStorage.removeItem(PENDING_SENT_ORDER_KEY); }

function restorePendingSentOrder() {
  try {
    const saved = JSON.parse(localStorage.getItem(PENDING_SENT_ORDER_KEY) || "null");
    if (!saved?.details || !Array.isArray(saved.cart) || !saved.cart.length) return;
    cart = saved.cart;
    sentOrderDetails = saved.details;
    orderWasSent = true;
  } catch { clearPendingSentOrder(); }
}

function orderTypeLabel(value) {
  if (value === "pickup") return "Recoger en sucursal";
  if (value === "delivery") return "Entrega a domicilio";
  return "Sin definir";
}

function paymentLabel(value) {
  if (value === "cash") return "Efectivo";
  if (value === "transfer") return "Transferencia";
  if (value === "card") return "Tarjeta";
  return "Sin definir";
}

function buildOrderText(details = {}) {
  const orderCart = details.cart || cart;
  const orderLines = orderCart.flatMap((line, index) => {
    const item = items.find((entry) => entry.id === line.itemId);
    const rows = [`${index + 1}. ${line.quantity} x ${line.itemName || item?.name || "Producto"} — ${currency.format(lineTotal(line))}`];
    (line.selections || []).forEach((group) => rows.push(`   • ${group.groupName}: ${group.options.map((entry) => entry.name).join(", ")}`));
    if (line.note) rows.push(`   • Nota: ${line.note}`);
    return rows;
  });
  const result = ["*Pedido Gold Dogs*", `Entrega: ${orderTypeLabel(details.orderType)}`, `Nombre: ${String(details.customerName || "").trim()}`];
  if (details.phone) result.push(`Teléfono: ${String(details.phone).trim()}`);
  if (details.orderType === "delivery") result.push(`Dirección: ${String(details.address || "").trim()}`);
  result.push(`Pago: ${paymentLabel(details.paymentMethod)}`);
  if (details.paymentMethod === "cash" && details.cashAmount) result.push(`Paga con: ${currency.format(Number(details.cashAmount) || 0)}`);
  result.push("", ...orderLines, `*Total: ${currency.format(orderCart.reduce((sum, line) => sum + lineTotal(line), 0))}*`);
  if (details.paymentMethod === "transfer") result.push("", "Transferencia: enviaré el comprobante antes de que preparen el pedido.");
  result.push("", IMPORTANT_ORDER_NOTE);
  return result.join("\n");
}

function updateOrder() {
  const count = cartCount();
  orderCount.textContent = count ? `${count} producto${count === 1 ? "" : "s"}` : "Sin productos";
  orderTotal.textContent = currency.format(cartTotal());
  sendWhatsapp.classList.toggle("is-retry-order", Boolean(count && orderWasSent));
  sendWhatsapp.textContent = count && orderWasSent ? "Reabrir pedido" : count ? "Ver pedido" : "Agrega productos";
  sendWhatsapp.setAttribute("aria-disabled", count ? "false" : "true");
  sendWhatsapp.href = count ? "#revisar-pedido" : "#pedido";
  newOrderButton.hidden = !count || !orderWasSent;
}

function addLine(item, selections = [], note = "") {
  if (orderWasSent || !itemAvailability(item).available) return;
  const extrasPrice = selections.reduce((sum, group) => sum + group.options.reduce((groupSum, entry) => groupSum + Number(entry.price || 0), 0), 0);
  const signature = JSON.stringify({ itemId: item.id, note, selections });
  const existing = cart.find((line) => line.signature === signature);
  if (existing) existing.quantity += 1;
  else cart.push({ id: makeLineId(), itemId: item.id, itemName: item.name, note, quantity: 1, selections, signature, unitPrice: itemPrice(item) + extrasPrice });
  persistCart();
  renderItems();
  updateOrder();
}

function updateLineQuantity(lineId, delta) {
  if (orderWasSent) return;
  const line = cart.find((entry) => entry.id === lineId);
  if (!line) return;
  line.quantity = Math.max(0, line.quantity + delta);
  cart = cart.filter((entry) => entry.quantity > 0);
  persistCart();
  renderItems();
  updateOrder();
  renderOrderModal();
}

function removeCartLine(lineId) {
  if (orderWasSent) return;
  cart = cart.filter((entry) => entry.id !== lineId);
  persistCart();
  renderItems();
  updateOrder();
  if (cart.length) renderOrderModal();
  else closeOrderModal();
}

function visibleItems() {
  const query = normalize(searchInput.value);
  return items.filter((item) => {
    const category = categoryById.get(item.categoryId);
    const matchesCategory = query || activeCategory === "todo" || item.categoryId === activeCategory;
    const haystack = normalize(`${item.name} ${item.description} ${item.badge || ""} ${category?.label || ""}`);
    return matchesCategory && (!query || haystack.includes(query));
  });
}

function renderCategories() {
  const buttons = [{ id: "todo", label: "Todo" }, ...categories.map((category) => ({ id: category.id, label: category.shortLabel }))];
  buttons.forEach((entry) => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = entry.label;
    button.className = activeCategory === entry.id ? "is-active" : "";
    button.setAttribute("aria-pressed", String(activeCategory === entry.id));
    button.addEventListener("click", () => {
      activeCategory = entry.id;
      render();
      button.scrollIntoView({ behavior: "smooth", block: "nearest", inline: "center" });
    });
    categoriesNav.appendChild(button);
  });
}

function productPhoto(item, className = "photo") {
  const photo = document.createElement("div");
  photo.className = className;
  photo.style.setProperty("--photo-position", photoPositions[item.imageKind] || "50% 50%");
  if (item.imageUrl) {
    photo.classList.add("has-custom-photo");
    const image = document.createElement("img");
    image.alt = "";
    image.loading = "lazy";
    image.src = item.imageUrl;
    photo.appendChild(image);
  }
  return photo;
}

function renderItems() {
  const list = visibleItems();
  grid.replaceChildren();
  emptyState.hidden = list.length > 0;
  list.forEach((item) => {
    const availability = itemAvailability(item);
    const promoted = activePromotion(item);
    const modifierCount = (item.modifierGroups || []).filter((group) => group.options?.some((entry) => entry.active !== false)).length;
    const card = document.createElement("article");
    card.className = `card${availability.available ? "" : " is-unavailable"}`;
    card.dataset.itemId = item.id;
    if (item.id === highlightedItemId) card.classList.add("is-highlighted");
    const photo = productPhoto(item);
    const body = document.createElement("div");
    body.className = "body";
    body.innerHTML = `
      <div class="title">
        <div class="product-heading">
          ${item.featured ? '<span class="tag">recomendado</span>' : ""}
          ${item.badge ? `<span class="tag is-promo">${escapeHtml(item.badge)}</span>` : ""}
          <h3></h3>
        </div>
        <div class="price-block">${promoted ? `<s>${currency.format(item.price)}</s>` : ""}<strong>${currency.format(itemPrice(item))}</strong></div>
      </div>
      <p class="description"></p>
      <div class="card-footer">
        <span class="in-cart" ${itemCountInCart(item.id) ? "" : "hidden"}>${itemCountInCart(item.id)} en pedido</span>
        <button class="product-add" type="button" ${availability.available && !orderWasSent ? "" : "disabled"}>${availability.available ? (modifierCount ? "Personalizar" : "Agregar") : availability.message}</button>
      </div>`;
    body.querySelector("h3").textContent = item.name;
    body.querySelector(".description").textContent = item.description;
    body.querySelector(".product-add").addEventListener("click", () => modifierCount ? openCustomizer(item) : addLine(item));
    card.append(photo, body);
    if (!availability.available) {
      const status = document.createElement("div");
      status.className = "availability-note";
      status.textContent = availability.message;
      card.appendChild(status);
    }
    grid.appendChild(card);
  });
}

function escapeHtml(value) {
  return String(value || "").replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;").replaceAll("'", "&#039;");
}

function renderHeader() {
  const category = categoryById.get(activeCategory);
  activeLabel.textContent = activeCategory === "todo" ? "Todo el menú" : category.label;
  activeDescription.textContent = searchInput.value ? `${visibleItems().length} resultado${visibleItems().length === 1 ? "" : "s"}` : category?.description || "Carta completa";
}

function recommendedItemId() {
  return items.find((item) => item.id === "gold-king-supreme" && itemAvailability(item).available)?.id || items.find((item) => item.featured && itemAvailability(item).available)?.id;
}

function focusMenuItem(itemId) {
  const item = items.find((entry) => entry.id === itemId && itemAvailability(entry).available);
  if (!item) return;
  searchInput.value = "";
  activeCategory = item.categoryId;
  highlightedItemId = item.id;
  render();
  requestAnimationFrame(() => grid.querySelector(`[data-item-id="${item.id}"]`)?.scrollIntoView({ behavior: "smooth", block: "center" }));
}

function render() {
  categoriesNav.replaceChildren();
  renderCategories();
  renderHeader();
  renderItems();
  updateOrder();
}

function createCustomizerModal() {
  customizerModal = document.createElement("section");
  customizerModal.className = "sheet-modal customizer-modal";
  customizerModal.hidden = true;
  customizerModal.setAttribute("aria-modal", "true");
  customizerModal.setAttribute("role", "dialog");
  document.body.appendChild(customizerModal);
  customizerModal.addEventListener("click", (event) => { if (event.target === customizerModal) closeCustomizer(); });
}

function openCustomizer(item, line = null, returnToOrder = false) {
  if (!itemAvailability(item).available || orderWasSent) return;
  customizerItem = item;
  customizerSelections = new Map((line?.selections || []).map((group) => [group.groupId, new Set(group.options.map((entry) => entry.id))]));
  customizerStep = 1;
  customizerNote = line?.note || "";
  customizerEditingLineId = line?.id || "";
  customizerReturnToOrder = returnToOrder;
  if (returnToOrder) orderModal.hidden = true;
  customizerModal.hidden = false;
  document.body.classList.add("is-modal-open");
  renderCustomizer();
}

function closeCustomizer() {
  const reopenOrder = customizerReturnToOrder && cart.length;
  customizerModal.hidden = true;
  customizerItem = null;
  customizerEditingLineId = "";
  customizerReturnToOrder = false;
  if (reopenOrder) {
    orderModal.hidden = false;
    renderOrderModal();
  } else document.body.classList.remove("is-modal-open");
}

function selectedOptionsFor(group) {
  const ids = customizerSelections.get(group.id) || new Set();
  return (group.options || []).filter((entry) => modifierOptionIsAvailable(group, entry) && ids.has(entry.id));
}

function activeModifierGroups(item = customizerItem) {
  return (item?.modifierGroups || []).filter((group) => group.options?.some((entry) => modifierOptionIsAvailable(group, entry)));
}

function modifierGroupIsValid(group) {
  const count = selectedOptionsFor(group).length;
  const minimum = group.required ? Math.max(1, Number(group.min) || 1) : Number(group.min) || 0;
  return count >= minimum && count <= Math.max(minimum, Number(group.max) || group.options?.length || 1);
}

function customizerIsValid() {
  return activeModifierGroups().every(modifierGroupIsValid);
}

function customizerPrice() {
  const optionsTotal = activeModifierGroups().reduce((sum, group) => sum + selectedOptionsFor(group).reduce((optionSum, entry) => optionSum + Number(entry.price || 0), 0), 0);
  return itemPrice(customizerItem) + optionsTotal;
}

function customizerStepLabel(group, index) {
  if (group.id === "elige-bebida") return "Bebida";
  if (group.id === "quitar-ingredientes") return "Ingredientes";
  if (group.id === "extras-recomendados") return "Extras";
  if (group.id === "elige-salsa") return "Salsa";
  if (group.id === "dips") return "Complementos";
  return `Opción ${index + 1}`;
}

function customizerProgressHtml(groups) {
  const steps = [...groups.map(customizerStepLabel), "Confirmar"];
  return `<nav class="customizer-progress" aria-label="Progreso de personalización">${steps.map((label, index) => {
    const step = index + 1;
    const classes = [step === customizerStep ? "is-active" : "", step < customizerStep ? "is-complete" : ""].filter(Boolean).join(" ");
    return `<div class="${classes}"><span>${step < customizerStep ? "✓" : step}</span><small>${escapeHtml(label)}</small></div>`;
  }).join("")}</nav>`;
}

function selectedCustomizerGroups(groups) {
  return groups.map((group) => ({
    groupId: group.id,
    groupName: group.name,
    options: selectedOptionsFor(group).map((entry) => ({ id: entry.id, name: entry.name, price: Number(entry.price) || 0 })),
  })).filter((group) => group.options.length);
}

function saveCustomizedItem(groups) {
  const firstInvalid = groups.findIndex((group) => !modifierGroupIsValid(group));
  if (firstInvalid >= 0) {
    customizerStep = firstInvalid + 1;
    renderCustomizer();
    updateCustomizerState(true);
    return;
  }
  const item = customizerItem;
  const selections = selectedCustomizerGroups(groups);
  if (customizerEditingLineId) {
    const line = cart.find((entry) => entry.id === customizerEditingLineId);
    if (line) {
      const extrasPrice = selections.reduce((sum, group) => sum + group.options.reduce((groupSum, entry) => groupSum + Number(entry.price || 0), 0), 0);
      line.itemId = item.id;
      line.itemName = item.name;
      line.note = customizerNote.trim();
      line.selections = selections;
      line.signature = JSON.stringify({ itemId: item.id, note: line.note, selections });
      line.unitPrice = itemPrice(item) + extrasPrice;
      persistCart();
      renderItems();
      updateOrder();
    }
  } else addLine(item, selections, customizerNote.trim());
  closeCustomizer();
}

function renderCustomizer() {
  const item = customizerItem;
  if (!item) return;
  const groups = activeModifierGroups(item);
  const totalSteps = groups.length + 1;
  customizerStep = Math.min(totalSteps, Math.max(1, customizerStep));
  const isFinalStep = customizerStep === totalSteps;
  const currentGroup = isFinalStep ? null : groups[customizerStep - 1];
  const currentLabel = currentGroup ? customizerStepLabel(currentGroup, customizerStep - 1) : "Confirmar";
  const selectionSummary = groups.map((group) => {
    const names = selectedOptionsFor(group).map((entry) => entry.name).join(", ");
    return `<div><span>${escapeHtml(customizerStepLabel(group, groups.indexOf(group)))}</span><strong>${escapeHtml(names || "Sin cambios")}</strong></div>`;
  }).join("");
  customizerModal.innerHTML = `
    <div class="sheet-panel customizer-panel">
      <header class="sheet-head customizer-head"><div><span>${customizerEditingLineId ? "Editando producto" : "Personaliza a tu gusto"} · paso ${customizerStep} de ${totalSteps}</span><h2>${escapeHtml(item.name)}</h2></div><button class="sheet-close" type="button" aria-label="Cerrar">×</button></header>
      ${customizerProgressHtml(groups)}
      <div class="customizer-step-wrap">
        <div class="customizer-product"><div class="customizer-photo"></div><div><p>${escapeHtml(item.description)}</p><strong>${currency.format(itemPrice(item))}</strong></div></div>
        <section class="customizer-phase ${isFinalStep ? "is-review-step" : "is-option-step"}">
          ${isFinalStep ? `<div class="phase-intro"><span>Paso ${customizerStep} de ${totalSteps}</span><h3>${escapeHtml(currentLabel)}</h3><p>Revisa tus cambios y agrega una indicación solo si hace falta.</p></div>` : ""}
          ${isFinalStep ? `<div class="customizer-review">${selectionSummary || '<div><span>Personalización</span><strong>Sin cambios</strong></div>'}</div><label class="special-note">Indicaciones especiales <small>Opcional</small><textarea maxlength="180" placeholder="Ej. salsa aparte">${escapeHtml(customizerNote)}</textarea></label>` : '<div class="modifier-groups"></div>'}
        </section>
      </div>
      <div class="sheet-action customizer-action"><div class="customizer-total-block"><span>Total de este producto</span><strong class="customizer-total">${currency.format(customizerPrice())}</strong></div><div class="customizer-action-buttons">${customizerStep > 1 ? '<button class="customizer-back" type="button">Atrás</button>' : ""}<button class="${isFinalStep ? "customizer-save" : "customizer-next"}" type="button">${isFinalStep ? (customizerEditingLineId ? "Guardar cambios" : "Agregar al pedido") : "Continuar"}</button></div></div>
    </div>`;
  const photo = customizerModal.querySelector(".customizer-photo");
  photo.replaceWith(productPhoto(item, "photo customizer-photo-inner"));
  const groupsRoot = customizerModal.querySelector(".modifier-groups");
  if (currentGroup && groupsRoot) {
    const group = currentGroup;
    const activeOptions = group.options.filter((entry) => modifierOptionIsAvailable(group, entry));
    const minimum = group.required ? Math.max(1, Number(group.min) || 1) : Number(group.min) || 0;
    const maximum = Math.max(minimum, Number(group.max) || activeOptions.length || 1);
    const section = document.createElement("fieldset");
    section.className = "modifier-group";
    section.innerHTML = `<legend>${escapeHtml(group.name)}</legend><div class="modifier-meta">${minimum ? '<span class="required-badge">Obligatorio</span>' : "<span>Opcional</span>"}<span>${maximum === 1 ? "Elige una opción" : `Hasta ${maximum} opciones`}</span></div><div class="modifier-options"></div><p class="modifier-error" hidden>Completa esta opción para continuar.</p>`;
    const optionsRoot = section.querySelector(".modifier-options");
    activeOptions.forEach((entry) => {
      const label = document.createElement("label");
      label.className = "modifier-option";
      const input = document.createElement("input");
      input.type = maximum === 1 && minimum > 0 ? "radio" : "checkbox";
      input.name = `modifier-${group.id}`;
      input.checked = (customizerSelections.get(group.id) || new Set()).has(entry.id);
      input.addEventListener("change", () => {
        const selected = new Set(customizerSelections.get(group.id) || []);
        if (input.type === "radio") selected.clear();
        if (input.checked) {
          if (selected.size >= maximum) { input.checked = false; return; }
          selected.add(entry.id);
        } else selected.delete(entry.id);
        customizerSelections.set(group.id, selected);
        updateCustomizerState();
      });
      const text = document.createElement("span");
      text.innerHTML = `<strong>${escapeHtml(entry.name)}</strong>${entry.recommended ? "<small>Recomendado</small>" : ""}`;
      const price = document.createElement("b");
      price.textContent = Number(entry.price) ? `+${currency.format(entry.price)}` : "Incluido";
      label.append(input, text, price);
      optionsRoot.appendChild(label);
    });
    groupsRoot.appendChild(section);
  }
  customizerModal.querySelector(".sheet-close").addEventListener("click", closeCustomizer);
  customizerModal.querySelector(".special-note textarea")?.addEventListener("input", (event) => { customizerNote = event.target.value; });
  customizerModal.querySelector(".customizer-back")?.addEventListener("click", () => { customizerStep -= 1; renderCustomizer(); });
  customizerModal.querySelector(".customizer-next")?.addEventListener("click", () => {
    if (currentGroup && !modifierGroupIsValid(currentGroup)) { updateCustomizerState(true); return; }
    customizerStep += 1;
    renderCustomizer();
  });
  customizerModal.querySelector(".customizer-save")?.addEventListener("click", () => saveCustomizedItem(groups));
  updateCustomizerState();
}

function updateCustomizerState(showErrors = false) {
  customizerModal.querySelector(".customizer-total").textContent = currency.format(customizerPrice());
  const groups = activeModifierGroups();
  const currentGroup = groups[customizerStep - 1];
  const error = customizerModal.querySelector(".modifier-error");
  if (error && currentGroup) error.hidden = !showErrors || modifierGroupIsValid(currentGroup);
}

function editCartLine(lineId) {
  const line = cart.find((entry) => entry.id === lineId);
  const item = items.find((entry) => entry.id === line?.itemId);
  if (!line || !item || orderWasSent || !itemAvailability(item).available) return;
  openCustomizer(item, line, true);
}

function createOrderModal() {
  orderModal = document.createElement("section");
  orderModal.className = "sheet-modal order-modal";
  orderModal.hidden = true;
  orderModal.setAttribute("aria-modal", "true");
  orderModal.setAttribute("role", "dialog");
  document.body.appendChild(orderModal);
  orderModal.addEventListener("click", (event) => { if (event.target === orderModal) closeOrderModal(); });
}

function loadCustomer() {
  try { return { ...emptyCheckout(), ...JSON.parse(localStorage.getItem(CUSTOMER_KEY) || "{}") }; }
  catch { return emptyCheckout(); }
}

function openOrderModal() {
  if (!cart.length) return;
  if (!checkoutState.customerName) checkoutState = loadCustomer();
  checkoutStep = orderWasSent ? 4 : 1;
  checkoutErrorsVisible = false;
  orderModal.hidden = false;
  document.body.classList.add("is-modal-open");
  renderOrderModal();
}

function closeOrderModal() {
  orderModal.hidden = true;
  document.body.classList.remove("is-modal-open");
}

function customerValidation() {
  const errors = [];
  if (!checkoutState.customerName.trim()) errors.push("Escribe tu nombre");
  return errors;
}

function deliveryValidation() {
  const errors = [];
  if (!checkoutState.orderType) errors.push("Elige recoger o domicilio");
  if (checkoutState.orderType === "delivery" && !checkoutState.address.trim()) errors.push("Escribe la dirección de entrega");
  return errors;
}

function paymentValidation() {
  const errors = [];
  if (!checkoutState.paymentMethod) errors.push("Elige cómo pagarás");
  if (checkoutState.paymentMethod === "transfer" && !checkoutState.transferAccepted) errors.push("Confirma el aviso de transferencia");
  return errors;
}

function checkoutValidation() {
  return [...customerValidation(), ...deliveryValidation(), ...paymentValidation()];
}

function checkoutProgressHtml() {
  const labels = ["Tu pedido", "Tus datos", "Entrega", "Pago"];
  return `<nav class="checkout-progress" aria-label="Progreso del pedido">${labels.map((label, index) => {
    const step = index + 1;
    const classes = [step === checkoutStep ? "is-active" : "", step < checkoutStep ? "is-complete" : ""].filter(Boolean).join(" ");
    return `<button class="${classes}" type="button" data-checkout-step="${step}" aria-current="${step === checkoutStep ? "step" : "false"}"><span>${step < checkoutStep ? "✓" : step}</span><small>${label}</small></button>`;
  }).join('<i aria-hidden="true"></i>')}</nav>`;
}

function checkoutPhaseHtml() {
  if (checkoutStep === 1) return orderReviewHtml();
  if (checkoutStep === 2) return customerFormHtml();
  if (checkoutStep === 3) return deliveryFormHtml();
  return paymentFormHtml();
}

function orderReviewHtml() {
  const count = cartCount();
  return `
    <section class="checkout-phase order-review-phase" data-phase="1">
      <div class="phase-intro"><span>Fase 1 de 4</span><h3>Los datos de tu pedido</h3><p>Revisa, edita o elimina productos antes de continuar.</p></div>
      <div class="order-review-tools"><span>${count} producto${count === 1 ? "" : "s"}</span><button class="continue-shopping" type="button">+ Agregar otro producto</button></div>
      <div class="cart-lines"></div>
      <div class="order-total-row"><span>Total</span><strong>${currency.format(cartTotal())}</strong></div>
    </section>`;
}

function customerFormHtml() {
  return `
    <section class="checkout-phase checkout-form" data-phase="2">
      <div class="phase-intro"><span>Fase 2 de 4</span><h3>Tus datos</h3><p>Solo necesitamos un nombre para identificar tu pedido.</p></div>
      <div class="checkout-grid">
        <label>Nombre <small>Obligatorio</small><input id="customerName" autocomplete="name" aria-required="true" value="${escapeHtml(checkoutState.customerName)}" placeholder="Tu nombre" /></label>
        <label>Teléfono <small>Opcional</small><input id="customerPhone" autocomplete="tel" inputmode="tel" value="${escapeHtml(checkoutState.phone)}" placeholder="Tu número" /></label>
      </div>
    </section>`;
}

function deliveryFormHtml() {
  return `
    <section class="checkout-phase checkout-form" data-phase="3">
      <div class="phase-intro"><span>Fase 3 de 4</span><h3>Entrega</h3><p>Elige si pasas por tu pedido o si lo llevamos hasta ti.</p></div>
      <fieldset class="checkout-choice"><legend>¿Cómo recibes tu pedido? <small>Obligatorio</small></legend><div><button type="button" data-order-type="pickup" class="${checkoutState.orderType === "pickup" ? "is-selected" : ""}">Recoger en sucursal</button><button type="button" data-order-type="delivery" class="${checkoutState.orderType === "delivery" ? "is-selected" : ""}">Entrega a domicilio</button></div></fieldset>
      <label class="address-field" ${checkoutState.orderType === "delivery" ? "" : "hidden"}>Dirección completa <small>Obligatorio</small><textarea id="customerAddress" autocomplete="street-address" aria-required="true" placeholder="Calle, número, colonia y referencias">${escapeHtml(checkoutState.address)}</textarea></label>
      <p class="timing-note">El equipo confirmará por WhatsApp el tiempo estimado según la carga de trabajo. No necesitas elegir una hora.</p>
    </section>`;
}

function paymentFormHtml() {
  return `
    <section class="checkout-phase checkout-form" data-phase="4">
      <div class="phase-intro"><span>Fase 4 de 4</span><h3>Configura el pago</h3><p>Elige cómo pagarás y después abre el pedido completo en WhatsApp.</p></div>
      <div class="delivery-summary"><div><span>Pedido para</span><strong>${escapeHtml(checkoutState.customerName)}</strong><p>${escapeHtml(orderTypeLabel(checkoutState.orderType))}${checkoutState.orderType === "delivery" ? ` · ${escapeHtml(checkoutState.address)}` : ""}</p></div><button type="button" data-checkout-step="3">Editar entrega</button></div>
      <fieldset class="checkout-choice"><legend>Método de pago <small>Obligatorio</small></legend><div class="payment-options"><button type="button" data-payment="cash" class="${checkoutState.paymentMethod === "cash" ? "is-selected" : ""}">Efectivo</button><button type="button" data-payment="transfer" class="${checkoutState.paymentMethod === "transfer" ? "is-selected" : ""}">Transferencia</button><button type="button" data-payment="card" class="${checkoutState.paymentMethod === "card" ? "is-selected" : ""}">Tarjeta</button></div></fieldset>
      <label class="cash-field" ${checkoutState.paymentMethod === "cash" ? "" : "hidden"}>¿Con cuánto pagas? <small>Opcional</small><input id="cashAmount" inputmode="decimal" type="number" min="0" value="${escapeHtml(checkoutState.cashAmount)}" placeholder="Ej. 500" /></label>
      <div class="transfer-notice" ${checkoutState.paymentMethod === "transfer" ? "" : "hidden"}><strong>Importante para transferencia</strong><p>El pedido se prepara después de recibir el pago y el comprobante por WhatsApp.</p><label><input id="transferAccepted" type="checkbox" ${checkoutState.transferAccepted ? "checked" : ""} /> Entiendo y enviaré el comprobante antes de la preparación.</label></div>
      <div class="final-total"><span>Total del pedido</span><strong>${currency.format(cartTotal())}</strong></div>
    </section>`;
}

function checkoutFooterHtml(locked) {
  if (locked) {
    return `<div class="sheet-action order-action"><div><span>Total del pedido</span><strong>${currency.format(cartTotal())}</strong></div><button class="checkout-send" type="button">Abrir otra vez en WhatsApp</button></div>`;
  }
  const primaryLabel = checkoutStep === 1 ? "Continuar: tus datos" : checkoutStep === 2 ? "Continuar: entrega" : checkoutStep === 3 ? "Continuar: pago" : "Enviar por WhatsApp";
  return `<div class="sheet-action order-action phase-action"><div class="phase-footer-meta"><span>Fase ${checkoutStep} de 4</span><strong>${currency.format(cartTotal())}</strong></div><div class="phase-action-buttons">${checkoutStep > 1 ? '<button class="phase-back" type="button">Atrás</button>' : ""}<button class="phase-primary ${checkoutStep === 4 ? "checkout-send" : "phase-next"}" type="button">${primaryLabel}</button></div></div>`;
}

function renderOrderModal() {
  if (orderModal.hidden) return;
  if (!cart.length) { closeOrderModal(); return; }
  const locked = orderWasSent;
  orderModal.innerHTML = `
    <div class="sheet-panel order-panel">
      <header class="sheet-head checkout-head"><div><span>${locked ? "Pedido listo" : `Pedido · fase ${checkoutStep} de 4`}</span><h2>Tu pedido</h2></div><button class="sheet-close" type="button" aria-label="Cerrar">×</button></header>
      ${locked ? "" : checkoutProgressHtml()}
      <div class="checkout-phase-wrap">${locked ? '<div class="cart-lines"></div><div class="order-total-row"><span>Total</span><strong>' + currency.format(cartTotal()) + '</strong></div><div class="sent-notice">Tu pedido está listo para volver a abrirse en WhatsApp. Para hacer cambios, inicia un pedido nuevo.</div>' : checkoutPhaseHtml()}</div>
      <div class="checkout-errors" aria-live="polite" hidden></div>
      ${checkoutFooterHtml(locked)}
    </div>`;
  populateCartLines(locked);
  orderModal.querySelector(".sheet-close").addEventListener("click", closeOrderModal);
  orderModal.querySelectorAll("[data-checkout-step]").forEach((button) => button.addEventListener("click", () => goToCheckoutStep(Number(button.dataset.checkoutStep))));
  if (locked) {
    orderModal.querySelector(".checkout-send").addEventListener("click", retrySentOrder);
    return;
  }
  bindCheckoutForm();
  orderModal.querySelector(".continue-shopping")?.addEventListener("click", () => {
    closeOrderModal();
    document.querySelector("#menu")?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
  orderModal.querySelector(".phase-next")?.addEventListener("click", () => goToCheckoutStep(checkoutStep + 1));
  orderModal.querySelector(".phase-back")?.addEventListener("click", () => goToCheckoutStep(checkoutStep - 1));
  orderModal.querySelector(".checkout-send")?.addEventListener("click", sendPreparedOrder);
  updateCheckoutState(checkoutErrorsVisible);
}

function populateCartLines(locked = false) {
  const linesRoot = orderModal.querySelector(".cart-lines");
  if (!linesRoot) return;
  cart.forEach((line) => {
    const item = items.find((entry) => entry.id === line.itemId);
    const article = document.createElement("article");
    article.className = "cart-line";
    article.innerHTML = `<div class="cart-line-copy"><h3>${escapeHtml(line.itemName || item?.name || "Producto")}</h3><div class="line-options"></div></div><strong>${currency.format(lineTotal(line))}</strong><div class="line-controls"><div class="cart-line-actions">${locked ? "" : '<button type="button" data-edit-line>Editar</button><button type="button" data-remove-line>Eliminar</button>'}</div><div class="line-quantity"><button type="button" data-delta="-1" aria-label="Quitar uno" ${locked ? "disabled" : ""}>−</button><span>${line.quantity}</span><button type="button" data-delta="1" aria-label="Agregar uno" ${locked ? "disabled" : ""}>+</button></div></div>`;
    const optionLines = (line.selections || []).map((group) => `${group.groupName}: ${group.options.map((entry) => entry.name).join(", ")}`);
    if (line.note) optionLines.push(`Nota: ${line.note}`);
    article.querySelector(".line-options").textContent = optionLines.join(" · ") || "Sin cambios";
    article.querySelectorAll("[data-delta]").forEach((button) => button.addEventListener("click", () => updateLineQuantity(line.id, Number(button.dataset.delta))));
    article.querySelector("[data-edit-line]")?.addEventListener("click", () => editCartLine(line.id));
    article.querySelector("[data-remove-line]")?.addEventListener("click", () => removeCartLine(line.id));
    linesRoot.appendChild(article);
  });
}

function goToCheckoutStep(nextStep) {
  if (nextStep >= 3 && customerValidation().length) {
    checkoutStep = 2;
    checkoutErrorsVisible = true;
    renderOrderModal();
    updateCheckoutState(true);
    return;
  }
  if (nextStep >= 4 && deliveryValidation().length) {
    checkoutStep = 3;
    checkoutErrorsVisible = true;
    renderOrderModal();
    updateCheckoutState(true);
    return;
  }
  checkoutStep = Math.min(4, Math.max(1, nextStep));
  checkoutErrorsVisible = false;
  renderOrderModal();
}

function bindCheckoutForm() {
  const bindInput = (selector, key) => orderModal.querySelector(selector)?.addEventListener("input", (event) => { checkoutState[key] = event.target.value; updateCheckoutState(checkoutErrorsVisible); });
  bindInput("#customerName", "customerName");
  bindInput("#customerPhone", "phone");
  bindInput("#customerAddress", "address");
  bindInput("#cashAmount", "cashAmount");
  orderModal.querySelectorAll("[data-order-type]").forEach((button) => button.addEventListener("click", () => { checkoutState.orderType = button.dataset.orderType; renderOrderModal(); }));
  orderModal.querySelectorAll("[data-payment]").forEach((button) => button.addEventListener("click", () => { checkoutState.paymentMethod = button.dataset.payment; checkoutState.transferAccepted = false; renderOrderModal(); }));
  orderModal.querySelector("#transferAccepted")?.addEventListener("change", (event) => { checkoutState.transferAccepted = event.target.checked; updateCheckoutState(checkoutErrorsVisible); });
}

function updateCheckoutState(showErrors = false) {
  if (!orderModal || orderWasSent) return;
  checkoutErrorsVisible = showErrors;
  const errors = checkoutStep === 2 ? customerValidation() : checkoutStep === 3 ? deliveryValidation() : checkoutStep === 4 ? paymentValidation() : [];
  const errorRoot = orderModal.querySelector(".checkout-errors");
  if (errorRoot) {
    errorRoot.textContent = showErrors && errors.length ? `Para continuar: ${errors.join(" · ")}.` : "";
    errorRoot.hidden = !showErrors || !errors.length;
  }
  const invalidName = showErrors && !checkoutState.customerName.trim();
  const invalidAddress = showErrors && checkoutState.orderType === "delivery" && !checkoutState.address.trim();
  const nameInput = orderModal.querySelector("#customerName");
  const addressInput = orderModal.querySelector("#customerAddress");
  if (nameInput) nameInput.setAttribute("aria-invalid", String(invalidName));
  if (addressInput) addressInput.setAttribute("aria-invalid", String(invalidAddress));
}

function sendPreparedOrder() {
  const customerErrors = customerValidation();
  if (customerErrors.length) {
    checkoutStep = 2;
    checkoutErrorsVisible = true;
    renderOrderModal();
    updateCheckoutState(true);
    return;
  }
  const deliveryErrors = deliveryValidation();
  if (deliveryErrors.length) {
    checkoutStep = 3;
    checkoutErrorsVisible = true;
    renderOrderModal();
    updateCheckoutState(true);
    return;
  }
  const paymentErrors = paymentValidation();
  if (paymentErrors.length) { checkoutErrorsVisible = true; updateCheckoutState(true); return; }
  const details = { ...checkoutState, cart: JSON.parse(JSON.stringify(cart)) };
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify({ address: checkoutState.address, customerName: checkoutState.customerName, orderType: checkoutState.orderType, paymentMethod: checkoutState.paymentMethod, phone: checkoutState.phone }));
  sentOrderDetails = details;
  orderWasSent = true;
  persistPendingSentOrder(details);
  persistCart();
  closeOrderModal();
  render();
  openWhatsappWithOrder(details);
}

function openWhatsappWithOrder(details) { window.location.href = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(buildOrderText(details))}`; }
function retrySentOrder() { if (sentOrderDetails) openWhatsappWithOrder(sentOrderDetails); }

function resetOrder() {
  if (!confirm("¿Iniciar un pedido nuevo? Se limpiará el pedido actual.")) return;
  cart = [];
  orderWasSent = false;
  sentOrderDetails = null;
  checkoutState = loadCustomer();
  localStorage.removeItem(CART_KEY);
  clearPendingSentOrder();
  closeOrderModal();
  render();
}

searchInput.addEventListener("input", render);
sendWhatsapp.addEventListener("click", (event) => { event.preventDefault(); if (sendWhatsapp.getAttribute("aria-disabled") !== "true") openOrderModal(); });
newOrderButton.addEventListener("click", resetOrder);
heroRecommended.addEventListener("click", () => { const itemId = recommendedItemId(); if (itemId) focusMenuItem(itemId); });
document.addEventListener("keydown", (event) => {
  if (event.key !== "Escape") return;
  if (!customizerModal.hidden) closeCustomizer();
  else if (!orderModal.hidden) closeOrderModal();
});

createCustomizerModal();
createOrderModal();
restoreCart();
restorePendingSentOrder();
checkoutState = loadCustomer();
render();
loadSavedMenu();
