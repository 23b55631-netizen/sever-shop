"use strict";

// Укажите номер магазина с кодом страны, только цифрами.
const whatsappNumber = "";
const products = [
  { id: 1, category: "ushanka", name: "Ушанка «Тайга»", color: "Тёмный шоколад", price: 18900 },
  { id: 2, category: "beanie", name: "Шапка «Иней»", color: "Молочный", price: 7900 },
  { id: 3, category: "ushanka", name: "Ушанка «Буран»", color: "Графит", price: 16900 },
  { id: 4, category: "beanie", name: "Шапка «Хвоя»", color: "Оливковый", price: 7900 },
  { id: 5, category: "ushanka", name: "Ушанка «Снег»", color: "Карамель", price: 19900 },
  { id: 6, category: "beanie", name: "Шапка «Костёр»", color: "Терракотовый", price: 8900 },
];
const priceFormat = new Intl.NumberFormat("ru-KZ");
const money = (value) => `${priceFormat.format(value)} ₸`;
const picture = (id) => `assets/hat-${id}.jpg`;
const storageKey = "sever-shop-cart-v1";
const get = (id) => document.getElementById(id);
const catalog = get("products");
const drawer = get("cart");
const cartLines = get("cart-lines");
const toast = get("toast");
const feedback = get("copy-feedback");
const orderText = get("order-text");
const sendOrder = get("send-order");
const canSend = /^[1-9]\d{7,14}$/.test(whatsappNumber);
let toastTimeout;
let cart = {};

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const { id } of products) {
    const quantity = saved?.[id];
    if (Number.isInteger(quantity) && quantity > 0 && quantity <= 99) cart[id] = quantity;
  }
} catch {
  // The cart can still work in memory if storage is unavailable.
}

function renderProducts(category = "all") {
  const visible = products.filter((product) => category === "all" || product.category === category);
  catalog.innerHTML = visible.map(({ id, name, color, price }) => `
    <article class="product">
      <img src="${picture(id)}" alt="${name}, ${color.toLowerCase()}" width="500" height="500" loading="lazy">
      <div class="product-info">
        <h3>${name}</h3>
        <p>${color}</p>
        <div class="product-buy">
          <strong>${money(price)}</strong>
          <button type="button" data-add="${id}" aria-label="В корзину: ${name}">В корзину <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  const items = products.filter(({ id }) => cart[id]);
  const count = items.reduce((sum, { id }) => sum + cart[id], 0);
  const total = items.reduce((sum, { id, price }) => sum + price * cart[id], 0);
  get("cart-count").textContent = count;
  get("drawer-footer").hidden = items.length === 0;
  get("total").textContent = money(total);
  feedback.textContent = "";
  orderText.hidden = true;
  orderText.value = [
    "Здравствуйте! Хочу заказать в магазине «Север»:",
    ...items.map(({ id, name, color, price }) => `${name}, ${color} × ${cart[id]} — ${money(price * cart[id])}`),
    `Итого: ${money(total)}`,
  ].join("\n");
  if (canSend) {
    sendOrder.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText.value)}`;
  }

  cartLines.innerHTML = items.length ? items.map(({ id, name, color, price }) => `
    <article class="cart-line">
      <img src="${picture(id)}" alt="" width="74" height="74">
      <div><h3>${name}</h3><p>${color}</p><strong>${money(price * cart[id])}</strong></div>
      <div class="quantity">
        <button type="button" data-id="${id}" data-change="-1" aria-label="Уменьшить количество: ${name}">−</button>
        <output aria-label="Количество">${cart[id]}</output>
        <button type="button" data-id="${id}" data-change="1" aria-label="Увеличить количество: ${name}" ${cart[id] === 99 ? "disabled" : ""}>+</button>
      </div>
    </article>`).join("") : '<p class="empty">Корзина пока пуста.</p>';
}

function changeQuantity(id, difference) {
  const quantity = Math.max(0, Math.min(99, (cart[id] || 0) + difference));
  if (quantity) cart[id] = quantity;
  else delete cart[id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(cart));
  } catch {
    // Storage is optional.
  }
  renderCart();
}

document.querySelector(".filters").addEventListener("click", (event) => {
  const button = event.target.closest("[data-filter]");
  if (!button) return;
  document.querySelectorAll("[data-filter]").forEach((option) => {
    option.setAttribute("aria-pressed", String(option === button));
  });
  renderProducts(button.dataset.filter);
});

catalog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  const product = products.find((entry) => entry.id === id);
  if (!product) return;
  toast.textContent = cart[id] === 99 ? "Максимум 99 штук одной модели" : `${product.name} в корзине`;
  changeQuantity(id, 1);
  clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => { toast.textContent = ""; }, 2600);
});

get("open-cart").addEventListener("click", () => {
  drawer.showModal();
  document.body.classList.add("cart-open");
});
drawer.addEventListener("close", () => document.body.classList.remove("cart-open"));
drawer.addEventListener("click", (event) => {
  if (event.target === drawer) drawer.close();
});

cartLines.addEventListener("click", (event) => {
  const button = event.target.closest("[data-change]");
  if (!button) return;
  const { id, change } = button.dataset;
  changeQuantity(Number(id), Number(change));
  const controls = Array.from(cartLines.querySelectorAll(`[data-id="${id}"]:not(:disabled)`));
  (controls.find((control) => control.dataset.change === change) ||
    controls[0] || cartLines.querySelector("button") || drawer.querySelector(".icon-button")).focus();
});

get("copy-order").addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(orderText.value);
    feedback.textContent = "Список скопирован.";
  } catch {
    orderText.hidden = false;
    orderText.focus();
    orderText.select();
    feedback.textContent = "Скопируйте выделенный текст.";
  }
});

if (canSend) {
  sendOrder.hidden = false;
  get("copy-order").classList.remove("primary");
  get("ordering-note").textContent = "Отправьте заказ в WhatsApp. Магазин подтвердит наличие и условия доставки.";
}
renderProducts();
renderCart();
