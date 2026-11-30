"use strict";

// Укажите номер магазина с кодом страны, только цифрами.
const whatsappNumber = "";
const translations = {
  kk: {
    title: "Нуршоп — құлақшындар мен бас киімдер",
    description: "Нуршоп — қысқы құлақшындар мен тоқылған бас киімдер.",
    home: "Нуршоп, басты бет", navigation: "Сайт мәзірі", language: "Сайт тілі",
    catalog: "Каталог", orderNav: "Тапсырыс беру", ordering: "Қалай тапсырыс беруге болады?", cart: "Себет",
    winter: "ҚЫСҚЫ ТОПТАМА", heroLead: "Аязда да", heroEnd: "жылы.",
    heroDescription: "Қарлы күндер мен ұзақ серуенге арналған құлақшындар мен тоқылған бас киімдер.",
    heroAlt: "Қарлы орманда қоңыр құлақшын киген қыз", browse: "Каталогты қарау",
    catalogDescription: "Үлпілдек құлақшындар мен жиегі қайырылған жұмсақ бас киімдер.",
    categories: "Тауар санаты", all: "Барлығы", ushanka: "Құлақшындар", beanie: "Бас киімдер",
    purchase: "САТЫП АЛУ",
    orderingDescription: "Ұнаған үлгілерді себетке қосыңыз. Себетте санын өзгертіп, тауарлар тізімін жалпы сомасымен бірге көшіре аласыз.",
    demo: "Сайт таныстыру режимінде. Тауарлар мен бағалар мысал ретінде көрсетілген.",
    delivery: "Тапсырысты WhatsApp арқылы жіберіңіз. Дүкен тауардың бар-жоғын және жеткізу шарттарын хабарлайды.",
    footer: "Құлақшындар мен бас киімдер", backToCatalog: "Каталогқа өту",
    closeCart: "Себетті жабу", total: "Жалпы сома", copy: "Тізімді көшіру",
    send: "Тапсырысты WhatsApp арқылы жіберу", orderText: "Тапсырыс мәтіні",
    add: "Себетке қосу", decrease: "Санын азайту", increase: "Санын көбейту", quantity: "Саны",
    empty: "Себет әзірше бос.", orderIntro: "Сәлеметсіз бе! «Нуршоп» дүкенінен тапсырыс бергім келеді:",
    limit: "Бір үлгіден ең көбі 99 дана қосуға болады", added: "себетке қосылды",
    copied: "Тізім көшірілді.", copyFallback: "Белгіленген мәтінді көшіріңіз.",
  },
  ru: {
    title: "Нуршоп — ушанки и шапки",
    description: "Нуршоп — зимние ушанки и вязаные шапки.",
    home: "Нуршоп, главная", navigation: "Навигация", language: "Язык сайта",
    catalog: "Каталог", orderNav: "Как заказать", ordering: "Как заказать", cart: "Корзина",
    winter: "ЗИМНЯЯ КОЛЛЕКЦИЯ", heroLead: "Тепло, даже", heroEnd: "когда мороз.",
    heroDescription: "Ушанки и вязаные шапки для снежных дней, долгих прогулок и каждой зимы.",
    heroAlt: "Девушка в коричневой меховой ушанке на фоне снежного леса", browse: "Смотреть каталог",
    catalogDescription: "Меховые ушанки и мягкие шапки с отворотом.",
    categories: "Категория товаров", all: "Все", ushanka: "Ушанки", beanie: "Шапки",
    purchase: "ПОКУПКА",
    orderingDescription: "Выберите модели и добавьте их в корзину. Там можно изменить количество и скопировать список товаров вместе с итоговой суммой.",
    demo: "Витрина работает в деморежиме. Цены и ассортимент приведены для примера.",
    delivery: "Отправьте заказ в WhatsApp. Магазин подтвердит наличие и условия доставки.",
    footer: "Ушанки и шапки", backToCatalog: "К каталогу",
    closeCart: "Закрыть корзину", total: "Итого", copy: "Скопировать список",
    send: "Отправить заказ в WhatsApp", orderText: "Текст заказа",
    add: "В корзину", decrease: "Уменьшить количество", increase: "Увеличить количество", quantity: "Количество",
    empty: "Корзина пока пуста.", orderIntro: "Здравствуйте! Хочу заказать в магазине «Нуршоп»:",
    limit: "Максимум 99 штук одной модели", added: "в корзине",
    copied: "Список скопирован.", copyFallback: "Скопируйте выделенный текст.",
  },
};
const products = [
  { id: 1, category: "ushanka", price: 18900, kk: { name: "«Тайга» құлақшыны", color: "Қою қоңыр" }, ru: { name: "Ушанка «Тайга»", color: "Тёмный шоколад" } },
  { id: 2, category: "beanie", price: 7900, kk: { name: "«Қырау» бас киімі", color: "Сүт түсті" }, ru: { name: "Шапка «Иней»", color: "Молочный" } },
  { id: 3, category: "ushanka", price: 16900, kk: { name: "«Боран» құлақшыны", color: "Қою сұр" }, ru: { name: "Ушанка «Буран»", color: "Графит" } },
  { id: 4, category: "beanie", price: 7900, kk: { name: "«Шырша» бас киімі", color: "Зәйтүн түсті" }, ru: { name: "Шапка «Хвоя»", color: "Оливковый" } },
  { id: 5, category: "ushanka", price: 19900, kk: { name: "«Қар» құлақшыны", color: "Карамель түсті" }, ru: { name: "Ушанка «Снег»", color: "Карамель" } },
  { id: 6, category: "beanie", price: 8900, kk: { name: "«Алау» бас киімі", color: "Қызғылт қоңыр" }, ru: { name: "Шапка «Костёр»", color: "Терракотовый" } },
];
const money = (value) => `${priceFormat.format(value)} ₸`;
const picture = (id) => `assets/hat-${id}.jpg`;
const storageKey = "sever-shop-cart-v1";
const languageKey = "nurshop-language";
const get = (id) => document.getElementById(id);
const catalog = get("products");
const drawer = get("cart");
const cartLines = get("cart-lines");
const toast = get("toast");
const feedback = get("copy-feedback");
const orderText = get("order-text");
const sendOrder = get("send-order");
const languagePicker = get("language");
const canSend = /^[1-9]\d{7,14}$/.test(whatsappNumber);
let toastTimeout;
const cart = {};
let language = "kk";
let filter = "all";
let priceFormat;
let copy;

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  for (const { id } of products) {
    const quantity = saved?.[id];
    if (Number.isInteger(quantity) && quantity > 0 && quantity <= 99) cart[id] = quantity;
  }
} catch {
  // The cart can still work in memory if storage is unavailable.
}

try {
  if (localStorage.getItem(languageKey) === "ru") language = "ru";
} catch {
  // Kazakh is the default when storage is unavailable.
}

function setLanguage(selected) {
  language = selected === "ru" ? "ru" : "kk";
  copy = translations[language];
  priceFormat = new Intl.NumberFormat(`${language}-KZ`);
  languagePicker.value = language;
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll("[data-text]").forEach((element) => { element.textContent = copy[element.dataset.text]; });
  document.querySelectorAll("[data-label]").forEach((element) => { element.setAttribute("aria-label", copy[element.dataset.label]); });
  document.querySelectorAll("[data-alt]").forEach((element) => { element.alt = copy[element.dataset.alt]; });
  get("ordering-note").textContent = canSend ? copy.delivery : copy.demo;
  toast.textContent = "";
  renderProducts();
  renderCart();
}

function localizedProducts(list) {
  return list.map((product) => ({ ...product, ...product[language] }));
}

function renderProducts() {
  const visible = localizedProducts(products.filter((product) => filter === "all" || product.category === filter));
  catalog.innerHTML = visible.map(({ id, name, color, price }) => `
    <article class="product">
      <img src="${picture(id)}" alt="${name}, ${color.toLowerCase()}" width="500" height="500" loading="lazy">
      <div class="product-info">
        <h3>${name}</h3>
        <p>${color}</p>
        <div class="product-buy">
          <strong>${money(price)}</strong>
          <button type="button" data-add="${id}" aria-label="${copy.add}: ${name}">${copy.add} <span aria-hidden="true">+</span></button>
        </div>
      </div>
    </article>`).join("");
}

function renderCart() {
  const items = localizedProducts(products.filter(({ id }) => cart[id]));
  const count = items.reduce((sum, { id }) => sum + cart[id], 0);
  const total = items.reduce((sum, { id, price }) => sum + price * cart[id], 0);
  get("cart-count").textContent = count;
  get("drawer-footer").hidden = items.length === 0;
  get("total").textContent = money(total);
  feedback.textContent = "";
  orderText.hidden = true;
  orderText.value = [
    copy.orderIntro,
    ...items.map(({ id, name, color, price }) => `${name}, ${color} × ${cart[id]} — ${money(price * cart[id])}`),
    `${copy.total}: ${money(total)}`,
  ].join("\n");
  if (canSend) {
    sendOrder.href = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(orderText.value)}`;
  }

  cartLines.innerHTML = items.length ? items.map(({ id, name, color, price }) => `
    <article class="cart-line">
      <img src="${picture(id)}" alt="" width="74" height="74">
      <div><h3>${name}</h3><p>${color}</p><strong>${money(price * cart[id])}</strong></div>
      <div class="quantity">
        <button type="button" data-id="${id}" data-change="-1" aria-label="${copy.decrease}: ${name}">−</button>
        <output aria-label="${copy.quantity}">${cart[id]}</output>
        <button type="button" data-id="${id}" data-change="1" aria-label="${copy.increase}: ${name}" ${cart[id] === 99 ? "disabled" : ""}>+</button>
      </div>
    </article>`).join("") : `<p class="empty">${copy.empty}</p>`;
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
  filter = button.dataset.filter;
  renderProducts();
});

catalog.addEventListener("click", (event) => {
  const button = event.target.closest("[data-add]");
  if (!button) return;
  const id = Number(button.dataset.add);
  const product = products.find((entry) => entry.id === id);
  if (!product) return;
  toast.textContent = cart[id] === 99 ? copy.limit : `${product[language].name} ${copy.added}`;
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
    feedback.textContent = copy.copied;
  } catch {
    orderText.hidden = false;
    orderText.focus();
    orderText.select();
    feedback.textContent = copy.copyFallback;
  }
});

if (canSend) {
  sendOrder.hidden = false;
  get("copy-order").classList.remove("primary");
}
languagePicker.addEventListener("change", () => {
  setLanguage(languagePicker.value);
  try {
    localStorage.setItem(languageKey, language);
  } catch {
    // Switching languages still works without storage.
  }
});
setLanguage(language);
