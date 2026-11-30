"use strict";

// Укажите номер магазина с кодом страны, только цифрами.
const whatsappNumber = "";
const translations = {
  kk: {
    title: "NURShop — қысқы құлақшындар",
    description: "NURShop — қысқы құлақшындар 6 500–7 500 ₸.",
    home: "NURShop, басты бет", navigation: "Сайт мәзірі", language: "Сайт тілі",
    catalog: "Каталог", orderNav: "Тапсырыс беру", ordering: "Қалай тапсырыс беруге болады?", cart: "Себет",
    winter: "ҚЫСҚЫ ТОПТАМА", heroLead: "Аязда да", heroEnd: "жылы.",
    heroDescription: "Қысқы құлақшындар 6\u00a0500\u2060–\u20607\u00a0500\u00a0₸.",
    heroAlt: "Әртүрлі түстегі қысқы құлақшындар", browse: "Каталогты қарау",
    catalogDescription: "Жұмсақ астары бар қысқы құлақшындар.",
    galleryLink: "Фото және видео", galleryTitle: "Тауардың фото және видеолары",
    photo: "Құлақшындар фотосы", video: "Құлақшындар видеосы",
    purchase: "САТЫП АЛУ",
    orderingDescription: "Ұнаған үлгілерді себетке қосыңыз. Себетте санын өзгертіп, тауарлар тізімін жалпы сомасымен бірге көшіре аласыз.",
    manual: "Тапсырысты сатушыға жіберу үшін осы тізімді пайдаланыңыз.",
    delivery: "Тапсырысты WhatsApp арқылы жіберіңіз. Дүкен тауардың бар-жоғын және жеткізу шарттарын хабарлайды.",
    footer: "Қысқы құлақшындар", backToCatalog: "Каталогқа өту",
    closeCart: "Себетті жабу", total: "Жалпы сома", copy: "Тізімді көшіру",
    send: "Тапсырысты WhatsApp арқылы жіберу", orderText: "Тапсырыс мәтіні",
    add: "Себетке қосу", decrease: "Санын азайту", increase: "Санын көбейту", quantity: "Саны",
    empty: "Себет әзірше бос.", orderIntro: "Сәлеметсіз бе! NURShop дүкенінен тапсырыс бергім келеді:",
    limit: "Бір үлгіден ең көбі 99 дана қосуға болады", added: "себетке қосылды",
    copied: "Тізім көшірілді.", copyFallback: "Белгіленген мәтінді көшіріңіз.",
  },
  ru: {
    title: "NURShop — зимние ушанки",
    description: "NURShop — зимние ушанки за 6 500–7 500 ₸.",
    home: "NURShop, главная", navigation: "Навигация", language: "Язык сайта",
    catalog: "Каталог", orderNav: "Как заказать", ordering: "Как заказать", cart: "Корзина",
    winter: "ЗИМНЯЯ КОЛЛЕКЦИЯ", heroLead: "Тепло, даже", heroEnd: "когда мороз.",
    heroDescription: "Зимние ушанки за 6\u00a0500\u2060–\u20607\u00a0500\u00a0₸.",
    heroAlt: "Зимние ушанки разных цветов", browse: "Смотреть каталог",
    catalogDescription: "Зимние ушанки с мягкой подкладкой.",
    galleryLink: "Фото и видео", galleryTitle: "Фото и видео товаров",
    photo: "Фото ушанок", video: "Видео ушанок",
    purchase: "ПОКУПКА",
    orderingDescription: "Выберите модели и добавьте их в корзину. Там можно изменить количество и скопировать список товаров вместе с итоговой суммой.",
    manual: "Используйте этот список, чтобы отправить заказ продавцу.",
    delivery: "Отправьте заказ в WhatsApp. Магазин подтвердит наличие и условия доставки.",
    footer: "Зимние ушанки", backToCatalog: "К каталогу",
    closeCart: "Закрыть корзину", total: "Итого", copy: "Скопировать список",
    send: "Отправить заказ в WhatsApp", orderText: "Текст заказа",
    add: "В корзину", decrease: "Уменьшить количество", increase: "Увеличить количество", quantity: "Количество",
    empty: "Корзина пока пуста.", orderIntro: "Здравствуйте! Хочу заказать в магазине NURShop:",
    limit: "Максимум 99 штук одной модели", added: "в корзине",
    copied: "Список скопирован.", copyFallback: "Скопируйте выделенный текст.",
  },
};
const products = [
  { id: 11, image: "model-1.jpg", price: 6500, kk: { name: "Көгілдір құлақшын", color: "Көгілдір / беж" }, ru: { name: "Голубая ушанка", color: "Голубой / бежевый" } },
  { id: 12, image: "model-2.jpg", price: 6500, kk: { name: "Көк құлақшын", color: "Қою көк / зәйтүн түсті" }, ru: { name: "Синяя ушанка", color: "Тёмно-синий / оливковый" } },
  { id: 13, image: "model-3.jpg", price: 6500, kk: { name: "Зәйтүн түсті құлақшын", color: "Зәйтүн түсті / құм түсті" }, ru: { name: "Оливковая ушанка", color: "Оливковый / песочный" } },
  { id: 14, image: "photo-5.jpg", price: 7500, kk: { name: "Сұр құлақшын", color: "Қою көк / сұр" }, ru: { name: "Серая ушанка", color: "Тёмно-синий / серый" } },
  { id: 15, image: "photo-6.jpg", price: 7500, kk: { name: "Қоңыр құлақшын", color: "Қоңыр / беж" }, ru: { name: "Коричневая ушанка", color: "Коричневый / бежевый" } },
];
const priceFormat = new Intl.NumberFormat("ru-KZ");
const money = (value) => `${priceFormat.format(value)} ₸`;
const storageKey = "nurshop-cart-v1";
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

const photos = get("gallery-photos");
const videos = get("gallery-videos");
photos.innerHTML = Array.from({ length: 8 }, (_, index) => {
  const path = `assets/photo-${index + 1}.jpg`;
  return `<a href="${path}"><img src="${path}" loading="lazy" alt=""></a>`;
}).join("");
videos.innerHTML = Array.from({ length: 3 }, (_, index) =>
  `<video src="assets/clip-${index + 1}.mp4" controls playsinline preload="metadata"></video>`
).join("");

function setLanguage(selected) {
  language = selected === "ru" ? "ru" : "kk";
  copy = translations[language];
  languagePicker.value = language;
  document.documentElement.lang = language;
  document.title = copy.title;
  document.querySelector('meta[name="description"]').content = copy.description;
  document.querySelectorAll("[data-text]").forEach((element) => { element.textContent = copy[element.dataset.text]; });
  document.querySelectorAll("[data-label]").forEach((element) => { element.setAttribute("aria-label", copy[element.dataset.label]); });
  document.querySelectorAll("[data-alt]").forEach((element) => { element.alt = copy[element.dataset.alt]; });
  photos.querySelectorAll("img").forEach((photo, index) => { photo.alt = `${copy.photo} ${index + 1}`; });
  videos.querySelectorAll("video").forEach((video, index) => { video.setAttribute("aria-label", `${copy.video} ${index + 1}`); });
  get("ordering-note").textContent = canSend ? copy.delivery : copy.manual;
  toast.textContent = "";
  renderProducts();
  renderCart();
}

function localizedProducts(list) {
  return list.map((product) => ({ ...product, ...product[language] }));
}

function renderProducts() {
  catalog.innerHTML = localizedProducts(products).map(({ id, image, name, color, price }) => `
    <article class="product">
      <img src="assets/${image}" alt="${name}, ${color.toLowerCase()}" width="500" height="500" loading="lazy">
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

  cartLines.innerHTML = items.length ? items.map(({ id, image, name, color, price }) => `
    <article class="cart-line">
      <img src="assets/${image}" alt="" width="74" height="74">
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
