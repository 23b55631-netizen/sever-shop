"use strict";

const translations = {
  kk: {
    title: "NURShop — қысқы құлақшындар",
    description: "NURShop — қысқы құлақшындар 6 500–7 500 ₸.",
    home: "NURShop, басты бет", navigation: "Сайт мәзірі", language: "Сайт тілі",
    catalog: "Каталог", contact: "Байланыс",
    contactDescription: "Ұнаған тауардың скриншотын түсіріп, бізге Threads немесе TikTok арқылы жеке хабарламаға жіберіңіз.",
    winter: "ҚЫСҚЫ ТОПТАМА", heroLead: "Аязда да", heroEnd: "жылы.",
    heroDescription: "Қысқы құлақшындар 6\u00a0500\u2060–\u20607\u00a0500\u00a0₸.",
    heroAlt: "Әртүрлі түстегі қысқы құлақшындар", browse: "Каталогты қарау",
    catalogDescription: "Жұмсақ астары бар қысқы құлақшындар.",
    galleryLink: "Фото және видео", galleryTitle: "Тауардың фото және видеолары",
    photo: "Құлақшындар фотосы", video: "Құлақшындар видеосы",
    footer: "Қысқы құлақшындар", backToCatalog: "Каталогқа өту",
    ask: "Сұрау",
  },
  ru: {
    title: "NURShop — зимние ушанки",
    description: "NURShop — зимние ушанки за 6 500–7 500 ₸.",
    home: "NURShop, главная", navigation: "Навигация", language: "Язык сайта",
    catalog: "Каталог", contact: "Для связи",
    contactDescription: "Сделайте скриншот понравившегося товара и отправьте нам в личные сообщения в Threads или TikTok.",
    winter: "ЗИМНЯЯ КОЛЛЕКЦИЯ", heroLead: "Тепло, даже", heroEnd: "когда мороз.",
    heroDescription: "Зимние ушанки за 6\u00a0500\u2060–\u20607\u00a0500\u00a0₸.",
    heroAlt: "Зимние ушанки разных цветов", browse: "Смотреть каталог",
    catalogDescription: "Зимние ушанки с мягкой подкладкой.",
    galleryLink: "Фото и видео", galleryTitle: "Фото и видео товаров",
    photo: "Фото ушанок", video: "Видео ушанок",
    footer: "Зимние ушанки", backToCatalog: "К каталогу",
    ask: "Уточнить",
  },
};
const products = [
  { image: "model-1.jpg", price: 6500, kk: { name: "Көгілдір құлақшын", color: "Көгілдір / беж" }, ru: { name: "Голубая ушанка", color: "Голубой / бежевый" } },
  { image: "model-2.jpg", price: 6500, kk: { name: "Көк құлақшын", color: "Қою көк / зәйтүн түсті" }, ru: { name: "Синяя ушанка", color: "Тёмно-синий / оливковый" } },
  { image: "model-3.jpg", price: 6500, kk: { name: "Зәйтүн түсті құлақшын", color: "Зәйтүн түсті / құм түсті" }, ru: { name: "Оливковая ушанка", color: "Оливковый / песочный" } },
  { image: "photo-5.jpg", price: 7500, kk: { name: "Сұр құлақшын", color: "Қою көк / сұр" }, ru: { name: "Серая ушанка", color: "Тёмно-синий / серый" } },
  { image: "photo-6.jpg", price: 7500, kk: { name: "Қоңыр құлақшын", color: "Қоңыр / беж" }, ru: { name: "Коричневая ушанка", color: "Коричневый / бежевый" } },
];
const priceFormat = new Intl.NumberFormat("ru-KZ");
const money = (value) => `${priceFormat.format(value)} ₸`;
const languageKey = "nurshop-language";
const get = (id) => document.getElementById(id);
const catalog = get("products");
const languagePicker = get("language");
let language = "kk";
let copy;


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
  renderProducts();
}

function renderProducts() {
  catalog.innerHTML = products.map(({ image, price, [language]: { name, color } }) => `
    <article class="product">
      <img src="assets/${image}" alt="${name}, ${color.toLowerCase()}" width="500" height="500" loading="lazy">
      <div class="product-info">
        <h3>${name}</h3>
        <p>${color}</p>
        <div class="product-buy">
          <strong>${money(price)}</strong>
          <a href="#contact" aria-label="${copy.ask}: ${name}">${copy.ask}</a>
        </div>
      </div>
    </article>`).join("");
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
