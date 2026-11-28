/* ==========================================================================
   Baneta website — main.js (vanilla JavaScript, no dependencies)
   1. CONFIG (the only place you need to edit)   2. Translations
   3. Helpers   4. i18n   5. UI modules   6. Download   7. Boot
   ========================================================================== */

/* 1. CONFIG ----------------------------------------------------------------- */
const CONFIG = {
  appName: "Baneta",
  version: "1.0.0",
  platform: "Android",
  downloadUrl: "https://mha423.github.io/BANETA/apps/com.example.baneta.browser_1_12495.apk",          // e.g. "downloads/Baneta-1.0.0.apk" or a full https:// link
  fileSize: "Coming soon",                   // e.g. "24 MB"
  minAndroidVersion: "YOUR_MIN_ANDROID_VERSION", // e.g. "Android 8.0"
  releaseDate: "",                           // ISO date, e.g. "2026-12-15"

  developerName: "Seyed Mohammad Hossein Ahmadi",
  contactEmail: "baneta.ahmadi@gmail.com",

  defaultLanguage: "auto",                   // "auto" | "en" | "fa"
  trackDownloadProgress: true,               // real byte-level progress when the server allows it (CORS)

  // Add more platforms later. Each entry: { id, label, downloadUrl, version, fileSize, minOs, releaseDate }
  extraPlatforms: [],

  // Real screenshots: put files in assets/images and reference them here. Empty = labeled placeholder.
  screenshots: { home: "", library: "", chat: "", saver: "" },

  // Release notes (shown in the modal). Leave empty until a release exists.
  // { version: "1.0.0", date: "2026-12-15", tag: "Initial release", notes: { en: ["..."], fa: ["..."] } }
  releases: []
};

/* 2. Translations ----------------------------------------------------------- */
const I18N = {
  en: {
    "meta.title": "Baneta — Modern Offline-First Browser",
    "meta.desc": "Baneta is a modern offline-first browser with local chat, an offline library, saved web pages and a Data Saver mode. Download Baneta for Android.",
    "a11y.skip": "Skip to content",
    "aria.menu": "Menu", "aria.close": "Close", "aria.top": "Back to top", "aria.lang": "Switch to Persian",
    "nav.home": "Home", "nav.features": "Features", "nav.download": "Download", "nav.about": "About", "nav.contact": "Contact", "nav.cta": "Download",
    "hero.online": "Online", "hero.offline": "Offline",
    "hero.category": "Modern Offline-First Browser",
    "hero.title": "Browse <span class=\"grad\">Beyond</span> Boundaries.",
    "hero.sub": "Meet Baneta. A smarter browsing experience designed for a world where connectivity isn't always guaranteed.",
    "hero.cta1": "Download Baneta", "hero.cta2": "Explore Features",
    "brand.tagline": "Your Internet. Your Freedom. Your World.",
    "hero.mockAria": "Illustrative concept of the Baneta interface",
    "hero.concept": "Illustrative concept — not a real screenshot",
    "chip.chat": "Local Chat", "chip.library": "Library", "chip.saver": "Data Saver",
    "ui.offlineReady": "Offline ready", "ui.hello": "Your world, anywhere", "ui.helloSub": "Pick up where you left off",
    "ui.chat": "Chat", "ui.library": "Library", "ui.saved": "Saved", "ui.saver": "Saver",
    "features.eyebrow": "Features", "features.title": "Everything you need, even offline.",
    "features.sub": "Baneta brings the essentials together in one clean browser.",
    "f1.t": "Offline Local Chat", "f1.d": "Communicate locally without requiring an internet connection.",
    "f2.t": "Offline Library", "f2.d": "Save and access your favorite reading materials whenever you need them.",
    "f3.t": "Save Web Pages", "f3.d": "Keep useful web pages available for offline reading.",
    "f4.t": "Data Saver Mode", "f4.d": "Reduce data consumption by preventing images from loading.",
    "f5.t": "Modern Browsing", "f5.d": "Enjoy a clean, modern, and comfortable browsing experience.",
    "f6.t": "Ready to try it?",
    "dl.eyebrow": "Download", "dl.title": "Get Baneta", "dl.desc": "Your next browsing experience starts here.",
    "dl.btn": "Download for {platform}", "dl.btnSoon": "Coming soon", "dl.notes": "Release notes",
    "dl.soon": "The download is not available yet. Baneta is coming soon.",
    "dl.stable": "Release", "dl.version": "Version", "dl.size": "File size", "dl.minos": "Minimum Android", "dl.date": "Release date", "dl.tbd": "Coming soon",
    "dl.starting": "Preparing download…", "dl.downloading": "Downloading…", "dl.done": "Download complete",
    "dl.handoff": "Your browser has started the download.", "dl.failed": "The download could not be completed.",
    "why.eyebrow": "Why Baneta?", "why.title": "Built for a Less Connected World.",
    "why.lead": "Connectivity is not the same everywhere, and it is not the same all day. Baneta starts from that reality instead of ignoring it.",
    "why.p1t": "Offline accessibility", "why.p1d": "Pages and reading materials you save stay with you, so they are there when the connection is not.",
    "why.p2t": "Local communication", "why.p2d": "Local chat lets people talk without needing an internet connection.",
    "why.p3t": "Efficient browsing", "why.p3d": "Data Saver mode keeps images from loading, so you use less data while you browse.",
    "shots.eyebrow": "Showcase", "shots.title": "A closer look at Baneta.",
    "shots.sub": "Real application screenshots will appear here. Until then, each frame below is a clearly labeled placeholder.",
    "shots.placeholder": "Screenshot placeholder", "shots.home": "Browser homepage", "shots.library": "Offline library", "shots.chat": "Local chat", "shots.saver": "Data saver mode",
    "faq.eyebrow": "FAQ", "faq.title": "Questions, answered.",
    "faq.q1": "What is Baneta?", "faq.a1": "Baneta is a modern offline-first browser. It is designed to stay useful when internet connectivity is limited or unavailable, with local chat, an offline library, saved web pages and a Data Saver mode.",
    "faq.q2": "Does Baneta work offline?", "faq.a2": "Baneta is built with offline use in mind. Local chat, the offline library and saved web pages are meant to stay useful without an internet connection. Opening a page you have not saved still needs a connection.",
    "faq.q3": "How does local chat work?", "faq.a3": "Local chat lets you communicate locally without requiring an internet connection. More technical details will be published here as Baneta is released.",
    "faq.q4": "How does Data Saver work?", "faq.a4": "When Data Saver mode is on, Baneta prevents images from loading. Pages then use less data.",
    "faq.q5": "How can I download Baneta?", "faq.a5": "Baneta is available for Android. Use the download button in the “Get Baneta” section of this page. If the button says “Coming soon”, the release has not been published yet.",
    "faq.q6": "Is Baneta free?", "faq.a6": "Pricing information will be published on this website together with the release. For questions, email the developer.",
    "about.eyebrow": "About the developer", "about.name": "Seyed Mohammad Hossein Ahmadi", "about.role": "Developer of Baneta",
    "about.desc": "Baneta is an independent project focused on making browsing and digital access more accessible, flexible, and resilient.",
    "contact.title": "Get in touch", "contact.desc": "Questions, feedback or ideas about Baneta? Send an email.", "contact.btn": "Email the developer", "contact.or": "or write to",
    "footer.desc": "A modern offline-first browser built for a world where connectivity isn't always guaranteed.",
    "footer.nav": "Navigate", "footer.contact": "Contact",
    "footer.copy": "© 2026 Baneta. All rights reserved.", "footer.dev": "Developed by Seyed Mohammad Hossein Ahmadi.",
    "notes.title": "Release notes", "notes.empty": "No release notes have been published yet.",
    "e404.title": "This page went offline.", "e404.desc": "The page you are looking for doesn't exist or has moved. Baneta works fine without it.", "e404.btn": "Back to Baneta"
  },

  fa: {
    "meta.title": "بانتا — مرورگر مدرن آفلاین‌محور",
    "meta.desc": "بانتا یک مرورگر مدرن آفلاین‌محور با چت محلی، کتابخانه آفلاین، ذخیره صفحات وب و حالت صرفه‌جویی در داده است. بانتا را برای اندروید دانلود کنید.",
    "a11y.skip": "پرش به محتوا",
    "aria.menu": "منو", "aria.close": "بستن", "aria.top": "بازگشت به بالا", "aria.lang": "Switch to English",
    "nav.home": "خانه", "nav.features": "ویژگی‌ها", "nav.download": "دانلود", "nav.about": "درباره", "nav.contact": "تماس", "nav.cta": "دانلود",
    "hero.online": "آنلاین", "hero.offline": "آفلاین",
    "hero.category": "مرورگر مدرن آفلاین‌محور",
    "hero.title": "فراتر از <span class=\"grad\">مرزها</span> مرور کنید.",
    "hero.sub": "با بانتا آشنا شوید. تجربه‌ای هوشمندانه‌تر از وب‌گردی، طراحی‌شده برای دنیایی که اتصال به اینترنت همیشه تضمین‌شده نیست.",
    "hero.cta1": "دانلود بانتا", "hero.cta2": "کشف ویژگی‌ها",
    "brand.tagline": "اینترنت شما. آزادی شما. دنیای شما.",
    "hero.mockAria": "تصویر مفهومی از رابط کاربری بانتا",
    "hero.concept": "تصویر مفهومی — اسکرین‌شات واقعی نیست",
    "chip.chat": "چت محلی", "chip.library": "کتابخانه", "chip.saver": "صرفه‌جویی داده",
    "ui.offlineReady": "آماده آفلاین", "ui.hello": "دنیای شما، هر کجا", "ui.helloSub": "از همان‌جا که مانده بودید ادامه دهید",
    "ui.chat": "چت", "ui.library": "کتابخانه", "ui.saved": "ذخیره‌شده", "ui.saver": "صرفه‌جو",
    "features.eyebrow": "ویژگی‌ها", "features.title": "هر چه نیاز دارید، حتی آفلاین.",
    "features.sub": "بانتا ابزارهای ضروری را در یک مرورگر ساده و مدرن کنار هم می‌گذارد.",
    "f1.t": "چت محلی آفلاین", "f1.d": "بدون نیاز به اتصال اینترنت، به‌صورت محلی ارتباط برقرار کنید.",
    "f2.t": "کتابخانه آفلاین", "f2.d": "مطالب مورد علاقه‌تان را برای مطالعه ذخیره کنید و هر زمان که خواستید به آن‌ها دسترسی داشته باشید.",
    "f3.t": "ذخیره صفحات وب", "f3.d": "صفحات وب مفید را برای مطالعه آفلاین نگه دارید.",
    "f4.t": "حالت صرفه‌جویی در داده", "f4.d": "با جلوگیری از بارگذاری تصاویر، مصرف داده را کاهش دهید.",
    "f5.t": "مرور مدرن", "f5.d": "از تجربه‌ای تمیز، مدرن و راحت هنگام وب‌گردی لذت ببرید.",
    "f6.t": "آماده امتحان کردن هستید؟",
    "dl.eyebrow": "دانلود", "dl.title": "بانتا را دریافت کنید", "dl.desc": "تجربه بعدی مرورگر شما از همین‌جا شروع می‌شود.",
    "dl.btn": "دانلود برای {platform}", "dl.btnSoon": "به‌زودی", "dl.notes": "یادداشت‌های انتشار",
    "dl.soon": "دانلود هنوز در دسترس نیست. بانتا به‌زودی منتشر می‌شود.",
    "dl.stable": "انتشار", "dl.version": "نسخه", "dl.size": "حجم فایل", "dl.minos": "حداقل اندروید", "dl.date": "تاریخ انتشار", "dl.tbd": "به‌زودی",
    "dl.starting": "در حال آماده‌سازی دانلود…", "dl.downloading": "در حال دانلود…", "dl.done": "دانلود کامل شد",
    "dl.handoff": "مرورگر شما دانلود را آغاز کرد.", "dl.failed": "دانلود کامل نشد.",
    "why.eyebrow": "چرا بانتا؟", "why.title": "ساخته‌شده برای جهانی با اتصال کمتر.",
    "why.lead": "اتصال به اینترنت همه‌جا یکسان نیست و در همه ساعات هم یکسان نیست. بانتا از همین واقعیت شروع می‌کند، نه اینکه آن را نادیده بگیرد.",
    "why.p1t": "دسترسی آفلاین", "why.p1d": "صفحات و مطالبی که ذخیره می‌کنید همراه شما می‌مانند تا وقتی اتصال نیست هم در دسترس باشند.",
    "why.p2t": "ارتباط محلی", "why.p2d": "چت محلی به افراد اجازه می‌دهد بدون نیاز به اینترنت با هم گفتگو کنند.",
    "why.p3t": "مرور کارآمد", "why.p3d": "حالت صرفه‌جویی در داده از بارگذاری تصاویر جلوگیری می‌کند تا هنگام مرور، داده کمتری مصرف کنید.",
    "shots.eyebrow": "نمایش", "shots.title": "نگاهی دقیق‌تر به بانتا.",
    "shots.sub": "اسکرین‌شات‌های واقعی برنامه به‌زودی اینجا قرار می‌گیرند. تا آن زمان، هر قاب یک جایگاه‌نمای کاملاً مشخص است.",
    "shots.placeholder": "جایگاه اسکرین‌شات", "shots.home": "صفحه اصلی مرورگر", "shots.library": "کتابخانه آفلاین", "shots.chat": "چت محلی", "shots.saver": "حالت صرفه‌جویی داده",
    "faq.eyebrow": "سؤالات متداول", "faq.title": "پاسخ پرسش‌های شما.",
    "faq.q1": "بانتا چیست؟", "faq.a1": "بانتا یک مرورگر مدرن آفلاین‌محور است. برای زمانی طراحی شده که اتصال اینترنت محدود یا در دسترس نیست و امکاناتی مانند چت محلی، کتابخانه آفلاین، ذخیره صفحات وب و حالت صرفه‌جویی در داده دارد.",
    "faq.q2": "آیا بانتا آفلاین کار می‌کند؟", "faq.a2": "بانتا با در نظر گرفتن استفاده آفلاین ساخته شده است. چت محلی، کتابخانه آفلاین و صفحات ذخیره‌شده برای مفید بودن بدون اتصال اینترنت طراحی شده‌اند. باز کردن صفحه‌ای که ذخیره نکرده‌اید همچنان به اتصال نیاز دارد.",
    "faq.q3": "چت محلی چگونه کار می‌کند؟", "faq.a3": "چت محلی به شما امکان می‌دهد بدون نیاز به اتصال اینترنت، به‌صورت محلی ارتباط برقرار کنید. جزئیات فنی بیشتر همزمان با انتشار بانتا در همین‌جا منتشر خواهد شد.",
    "faq.q4": "حالت صرفه‌جویی در داده چگونه کار می‌کند؟", "faq.a4": "وقتی حالت صرفه‌جویی در داده روشن باشد، بانتا از بارگذاری تصاویر جلوگیری می‌کند. در نتیجه صفحات داده کمتری مصرف می‌کنند.",
    "faq.q5": "چگونه بانتا را دانلود کنم؟", "faq.a5": "بانتا برای اندروید در دسترس است. از دکمه دانلود در بخش «بانتا را دریافت کنید» همین صفحه استفاده کنید. اگر دکمه «به‌زودی» نشان می‌دهد، هنوز نسخه‌ای منتشر نشده است.",
    "faq.q6": "آیا بانتا رایگان است؟", "faq.a6": "اطلاعات مربوط به قیمت همراه با انتشار برنامه در همین وب‌سایت قرار می‌گیرد. برای پرسش‌های بیشتر به توسعه‌دهنده ایمیل بزنید.",
    "about.eyebrow": "درباره توسعه‌دهنده", "about.name": "سید محمدحسین احمدی", "about.role": "توسعه‌دهنده بانتا",
    "about.desc": "بانتا یک پروژه مستقل است که هدفش دسترس‌پذیرتر، انعطاف‌پذیرتر و مقاوم‌تر کردن مرور وب و دسترسی دیجیتال است.",
    "contact.title": "در تماس باشید", "contact.desc": "سؤال، بازخورد یا ایده‌ای درباره بانتا دارید؟ یک ایمیل بفرستید.", "contact.btn": "ارسال ایمیل به توسعه‌دهنده", "contact.or": "یا به این نشانی بنویسید",
    "footer.desc": "مرورگر مدرن آفلاین‌محور، ساخته‌شده برای دنیایی که اتصال به اینترنت همیشه تضمین‌شده نیست.",
    "footer.nav": "پیمایش", "footer.contact": "تماس",
    "footer.copy": "© ۲۰۲۶ بانتا. تمامی حقوق محفوظ است.", "footer.dev": "توسعه‌یافته توسط سید محمدحسین احمدی.",
    "notes.title": "یادداشت‌های انتشار", "notes.empty": "هنوز یادداشت انتشاری منتشر نشده است.",
    "e404.title": "این صفحه آفلاین شد.", "e404.desc": "صفحه‌ای که دنبالش هستید وجود ندارد یا جابه‌جا شده است. بانتا بدون آن هم خوب کار می‌کند.", "e404.btn": "بازگشت به بانتا"
  }
};

Object.assign(I18N.en, { "dl.minosAny": "Minimum version" });
Object.assign(I18N.fa, { "dl.minosAny": "حداقل نسخه" });

/* 3. Helpers ---------------------------------------------------------------- */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const store = {
  get(key) { try { return localStorage.getItem(key); } catch (_) { return null; } },
  set(key, value) { try { localStorage.setItem(key, value); } catch (_) { /* storage unavailable */ } }
};

const state = { lang: "en", platformId: "android", faqOpen: -1, downloading: false };

const isReal = (value) =>
  typeof value === "string" && value.trim() !== "" && !/^YOUR_/i.test(value.trim()) && !/^coming soon$/i.test(value.trim());

function t(key, vars) {
  const dict = I18N[state.lang] || I18N.en;
  let text = dict[key] !== undefined ? dict[key] : (I18N.en[key] !== undefined ? I18N.en[key] : key);
  if (vars) Object.keys(vars).forEach((k) => { text = text.split("{" + k + "}").join(vars[k]); });
  return text;
}

function formatBytes(bytes) {
  if (!bytes) return "0 B";
  const units = ["B", "KB", "MB", "GB"];
  const i = Math.min(Math.floor(Math.log(bytes) / Math.log(1024)), units.length - 1);
  return (bytes / Math.pow(1024, i)).toFixed(i === 0 ? 0 : 1) + " " + units[i];
}

function formatDate(iso) {
  const d = new Date(iso);
  if (isNaN(d.getTime())) return iso;
  try {
    return new Intl.DateTimeFormat(state.lang === "fa" ? "fa-IR" : "en-US", { dateStyle: "long" }).format(d);
  } catch (_) { return iso; }
}

function getPlatforms() {
  return [{
    id: "android", label: CONFIG.platform, icon: "i-android",
    downloadUrl: CONFIG.downloadUrl, version: CONFIG.version, fileSize: CONFIG.fileSize,
    minOs: CONFIG.minAndroidVersion, releaseDate: CONFIG.releaseDate
  }].concat((CONFIG.extraPlatforms || []).map((p) => Object.assign({ icon: "i-download" }, p)));
}

/* 4. i18n ------------------------------------------------------------------- */
function detectLanguage() {
  const param = new URLSearchParams(location.search).get("lang");
  if (param === "fa" || param === "en") return param;
  const saved = store.get("baneta-lang");
  if (saved === "fa" || saved === "en") return saved;
  if (CONFIG.defaultLanguage === "fa" || CONFIG.defaultLanguage === "en") return CONFIG.defaultLanguage;
  const langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || "en"];
  return langs.some((l) => /^fa/i.test(l)) ? "fa" : "en";
}

function applyLanguage(lang, persist) {
  state.lang = lang === "fa" ? "fa" : "en";
  const root = document.documentElement;
  root.lang = state.lang;
  root.dir = state.lang === "fa" ? "rtl" : "ltr";
  if (persist) store.set("baneta-lang", state.lang);

  $$("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
  $$("[data-i18n-html]").forEach((el) => { el.innerHTML = t(el.dataset.i18nHtml); });
  $$("[data-i18n-aria]").forEach((el) => { el.setAttribute("aria-label", t(el.dataset.i18nAria)); });

  document.title = t("meta.title");
  const desc = $('meta[name="description"]');
  if (desc) desc.setAttribute("content", t("meta.desc"));

  const toggleLabel = $("#langLabel");
  if (toggleLabel) toggleLabel.textContent = state.lang === "fa" ? "English" : "فارسی";
  const toggle = $("#langToggle");
  if (toggle) toggle.setAttribute("aria-label", t("aria.lang"));
  const burger = $("#burger");
  if (burger) burger.setAttribute("aria-label", t("aria.menu"));
  const top = $("#toTop");
  if (top) top.setAttribute("aria-label", t("aria.top"));
  $$("[data-close]").forEach((el) => { if (el.tagName === "BUTTON") el.setAttribute("aria-label", t("aria.close")); });

  renderFaq();
  renderDownload();
  renderNotes();
  renderShots();
  updateNetStatus();
}

/* 5. UI modules ------------------------------------------------------------- */
function initContactLinks() {
  $$('a[href^="mailto:"]').forEach((a) => {
    const subject = a.id === "mailBtn" ? "?subject=" + encodeURIComponent(CONFIG.appName) : "";
    a.setAttribute("href", "mailto:" + CONFIG.contactEmail + subject);
    if (a.textContent.indexOf("@") !== -1) a.textContent = CONFIG.contactEmail;
  });
}

/* FAQ accordion */
function renderFaq() {
  const list = $("#faqList");
  if (!list) return;
  list.textContent = "";
  for (let i = 1; i <= 6; i++) {
    const open = state.faqOpen === i;
    const item = document.createElement("div");
    item.className = "faq__item" + (open ? " is-open" : "");

    const q = document.createElement("button");
    q.type = "button";
    q.className = "faq__q";
    q.id = "faq-q" + i;
    q.setAttribute("aria-expanded", String(open));
    q.setAttribute("aria-controls", "faq-a" + i);
    const label = document.createElement("span");
    label.textContent = t("faq.q" + i);
    const icon = document.createElement("span");
    icon.className = "faq__icon";
    icon.innerHTML = '<svg width="16" height="16" aria-hidden="true"><use href="#i-plus"/></svg>';
    q.append(label, icon);

    const a = document.createElement("div");
    a.className = "faq__a";
    a.id = "faq-a" + i;
    a.setAttribute("role", "region");
    a.setAttribute("aria-labelledby", "faq-q" + i);
    const inner = document.createElement("div");
    const p = document.createElement("p");
    p.textContent = t("faq.a" + i);
    inner.appendChild(p);
    a.appendChild(inner);

    q.addEventListener("click", () => {
      const willOpen = state.faqOpen !== i;
      state.faqOpen = willOpen ? i : -1;
      $$(".faq__item", list).forEach((el, idx) => {
        const on = willOpen && idx + 1 === i;
        el.classList.toggle("is-open", on);
        $(".faq__q", el).setAttribute("aria-expanded", String(on));
      });
    });

    item.append(q, a);
    list.appendChild(item);
  }
  list.classList.add("is-visible");
}

/* Navigation: scrolled state, mobile menu, active link */
function initNav() {
  const nav = $("#nav");
  const menu = $("#navMenu");
  const burger = $("#burger");
  if (!nav || !menu || !burger) return;

  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 12);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  const setMenu = (open) => {
    menu.classList.toggle("is-open", open);
    burger.setAttribute("aria-expanded", String(open));
    document.body.classList.toggle("menu-open", open);
  };
  burger.addEventListener("click", () => setMenu(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setMenu(false); burger.focus(); }
  });
  window.matchMedia("(min-width: 901px)").addEventListener("change", (e) => { if (e.matches) setMenu(false); });

  if (!("IntersectionObserver" in window)) return;
  const links = $$(".nav__link", menu);
  const map = { home: "#home", features: "#features", download: "#download", about: "#about", contact: "#contact" };
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const target = map[entry.target.id] || null;
      links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === target));
    });
  }, { rootMargin: "-45% 0px -50% 0px" });
  ["home", "features", "download", "why", "showcase", "faq", "about", "contact"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) spy.observe(el);
  });
}

/* Scroll reveal (IntersectionObserver) */
function initReveal() {
  const items = $$(".reveal");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
  items.forEach((el) => io.observe(el));
}

/* Preloader / logo reveal */
function initPreloader(done) {
  const pre = $("#preloader");
  const finish = () => {
    document.body.classList.remove("is-loading");
    if (pre) { pre.classList.add("is-done"); setTimeout(() => pre.remove(), 800); }
    done();
  };
  if (!pre) { finish(); return; }
  const minTime = reduceMotion ? 250 : 1900;
  const started = performance.now();
  const ready = () => setTimeout(finish, Math.max(0, minTime - (performance.now() - started)));
  if (document.readyState === "complete") ready();
  else window.addEventListener("load", ready, { once: true });
}

/* Online / offline indicator */
function updateNetStatus() {
  const el = $("#netStatus");
  const label = $("#netLabel");
  if (!el || !label) return;
  const online = navigator.onLine !== false;
  el.dataset.state = online ? "online" : "offline";
  label.textContent = t(online ? "hero.online" : "hero.offline");
}

/* Back to top */
function initToTop() {
  const btn = $("#toTop");
  if (!btn) return;
  const onScroll = () => btn.classList.toggle("is-visible", window.scrollY > 700);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });
  btn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" }));
}

/* Pointer effects: card spotlight + phone tilt */
function initPointerEffects() {
  if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
  $$(".feature").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - r.left + "px");
      card.style.setProperty("--my", e.clientY - r.top + "px");
    });
  });
  const stage = $("#deviceStage");
  const phone = $("#phone");
  if (!stage || !phone || reduceMotion) return;
  stage.addEventListener("pointermove", (e) => {
    const r = stage.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    phone.style.setProperty("--ry", (x * 18).toFixed(2) + "deg");
    phone.style.setProperty("--rx", (-y * 14).toFixed(2) + "deg");
  });
  stage.addEventListener("pointerleave", () => {
    phone.style.setProperty("--ry", "0deg");
    phone.style.setProperty("--rx", "0deg");
  });
}

/* Animated network visualization (canvas, pauses when hidden) */
function initNetwork() {
  const canvas = $("#network");
  if (!canvas || !canvas.getContext) return;
  const ctx = canvas.getContext("2d");
  const lowEnd = (navigator.hardwareConcurrency && navigator.hardwareConcurrency <= 4) || (navigator.deviceMemory && navigator.deviceMemory <= 2);
  let w = 0, h = 0, dpr = 1, nodes = [], raf = 0, running = false;

  const build = () => {
    dpr = Math.min(window.devicePixelRatio || 1, lowEnd ? 1 : 1.5);
    w = window.innerWidth; h = window.innerHeight;
    canvas.width = Math.round(w * dpr); canvas.height = Math.round(h * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const count = Math.max(16, Math.min(lowEnd ? 28 : 56, Math.round((w * h) / 24000)));
    nodes = Array.from({ length: count }, () => ({
      x: Math.random() * w, y: Math.random() * h,
      vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
      r: Math.random() * 1.6 + 0.8, p: Math.random() * Math.PI * 2
    }));
  };

  const draw = (time) => {
    ctx.clearRect(0, 0, w, h);
    const maxD = Math.min(150, w * 0.3);
    for (let i = 0; i < nodes.length; i++) {
      const a = nodes[i];
      if (!reduceMotion) {
        a.x += a.vx; a.y += a.vy;
        if (a.x < -20) a.x = w + 20; else if (a.x > w + 20) a.x = -20;
        if (a.y < -20) a.y = h + 20; else if (a.y > h + 20) a.y = -20;
      }
      for (let j = i + 1; j < nodes.length; j++) {
        const b = nodes[j];
        const dx = a.x - b.x, dy = a.y - b.y;
        const d2 = dx * dx + dy * dy;
        if (d2 < maxD * maxD) {
          ctx.strokeStyle = "rgba(0,230,163," + (0.2 * (1 - Math.sqrt(d2) / maxD)).toFixed(3) + ")";
          ctx.lineWidth = 1;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const pulse = 0.55 + 0.45 * Math.sin((time || 0) / 1100 + a.p);
      ctx.fillStyle = "rgba(0,230,163," + (0.35 + 0.45 * pulse).toFixed(3) + ")";
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
    }
  };

  const loop = (time) => { draw(time); raf = requestAnimationFrame(loop); };
  const start = () => { if (!running && !reduceMotion) { running = true; raf = requestAnimationFrame(loop); } };
  const stop = () => { running = false; cancelAnimationFrame(raf); };

  build();
  draw(0);
  start();
  document.addEventListener("visibilitychange", () => { if (document.hidden) stop(); else start(); });
  let resizeTimer;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(() => { build(); draw(0); }, 200);
  });
}

/* Screenshots: real images when configured, labeled placeholders otherwise */
function renderShots() {
  $$(".shot").forEach((fig) => {
    const src = CONFIG.screenshots && CONFIG.screenshots[fig.dataset.shot];
    const screen = $(".shot__screen", fig);
    const caption = $("figcaption", fig);
    if (!screen) return;
    let img = $("img", screen);
    if (isReal(src)) {
      if (!img) {
        img = document.createElement("img");
        img.loading = "lazy"; img.decoding = "async"; img.width = 540; img.height = 1110;
        screen.appendChild(img);
      }
      img.src = src;
      img.alt = caption ? caption.textContent : "";
      screen.classList.add("has-img");
    } else {
      screen.classList.remove("has-img");
      if (img) img.remove();
    }
  });
}

/* 6. Download area ---------------------------------------------------------- */
function currentPlatform() {
  const list = getPlatforms();
  return list.find((p) => p.id === state.platformId) || list[0];
}

function renderDownload() {
  const btn = $("#dlButton");
  if (!btn) return;
  const platform = currentPlatform();
  const list = getPlatforms();
  const ready = isReal(platform.downloadUrl);
  const label = $("#dlButtonLabel");

  // Platform tabs (only rendered when more than one platform exists)
  const tabs = $("#platformTabs");
  if (tabs) {
    tabs.hidden = list.length < 2;
    tabs.textContent = "";
    if (list.length > 1) {
      tabs.setAttribute("role", "tablist");
      list.forEach((p) => {
        const tab = document.createElement("button");
        tab.type = "button";
        tab.className = "ptab";
        tab.setAttribute("role", "tab");
        tab.setAttribute("aria-selected", String(p.id === platform.id));
        tab.innerHTML = '<svg width="18" height="18" aria-hidden="true"><use href="#' + (p.icon || "i-download") + '"/></svg>';
        const text = document.createElement("span");
        text.textContent = p.label;
        tab.appendChild(text);
        tab.addEventListener("click", () => { state.platformId = p.id; renderDownload(); });
        tabs.appendChild(tab);
      });
    }
  }

  // Main button: uses the configured URL, or a graceful "Coming soon" state
  if (label) label.textContent = ready ? t("dl.btn", { platform: platform.label }) : t("dl.btnSoon");
  btn.classList.toggle("is-disabled", !ready);
  btn.setAttribute("aria-disabled", String(!ready));
  if (ready) {
    btn.setAttribute("href", platform.downloadUrl);
    btn.setAttribute("rel", "noopener");
  } else {
    btn.setAttribute("href", "#download");
    btn.removeAttribute("rel");
  }
  const soon = $("#dlSoon");
  if (soon) soon.hidden = ready;

  // Version information component
  const tbd = t("dl.tbd");
  const set = (id, value) => { const el = $(id); if (el) el.textContent = value; };
  set("#infoPlatform", platform.label);
  set("#infoVersion", isReal(platform.version) ? "v" + String(platform.version).replace(/^v/i, "") : tbd);
  set("#infoSize", isReal(platform.fileSize) ? platform.fileSize : tbd);
  set("#infoMin", isReal(platform.minOs) ? platform.minOs : tbd);
  set("#infoDate", isReal(platform.releaseDate) ? formatDate(platform.releaseDate) : tbd);
  const minLabel = $('[data-i18n="dl.minos"]');
  if (minLabel) minLabel.textContent = t(platform.id === "android" ? "dl.minos" : "dl.minosAny");
  const icon = $(".dl__badge use");
  if (icon) icon.setAttribute("href", "#" + (platform.icon || "i-download"));
}

function fileNameFromUrl(url) {
  try {
    const name = decodeURIComponent(new URL(url, location.href).pathname.split("/").pop() || "");
    if (name) return name;
  } catch (_) { /* fall through */ }
  return CONFIG.appName + ".apk";
}

function saveBlob(blob, name) {
  const href = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = href; a.download = name; a.rel = "noopener";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(href), 30000);
}

function setProgress(text, pct) {
  const box = $("#dlProgress"), txt = $("#dlProgressText"), pctEl = $("#dlProgressPct");
  const bar = $("#dlBar"), fill = $("#dlBarFill");
  if (!box) return;
  box.hidden = false;
  txt.textContent = text;
  if (pct === null) {
    bar.hidden = false; bar.classList.add("is-indeterminate"); bar.removeAttribute("aria-valuenow");
    fill.style.width = ""; pctEl.textContent = "";
  } else if (pct === false) {
    bar.hidden = true; pctEl.textContent = "";
  } else {
    bar.hidden = false; bar.classList.remove("is-indeterminate");
    bar.setAttribute("aria-valuenow", String(pct));
    fill.style.width = pct + "%"; pctEl.textContent = pct + "%";
  }
}

/* Real progress only: bytes received / Content-Length. Falls back to the browser's own download when
   the server does not allow cross-origin reads, and never shows invented progress. */
async function startDownload(url) {
  if (state.downloading) return;
  state.downloading = true;
  setProgress(t("dl.starting"), null);
  try {
    const res = await fetch(url, { mode: "cors", credentials: "omit" });
    if (!res.ok || !res.body) throw new Error("unavailable");
    const total = Number(res.headers.get("content-length")) || 0;
    const reader = res.body.getReader();
    const chunks = [];
    let received = 0;
    for (;;) {
      const { done, value } = await reader.read();
      if (done) break;
      chunks.push(value);
      received += value.length;
      const text = t("dl.downloading") + " " + formatBytes(received) + (total ? " / " + formatBytes(total) : "");
      setProgress(text, total ? Math.min(100, Math.round((received / total) * 100)) : null);
    }
    saveBlob(new Blob(chunks, { type: res.headers.get("content-type") || "application/octet-stream" }), fileNameFromUrl(url));
    setProgress(t("dl.done") + " · " + formatBytes(received), total ? 100 : false);
  } catch (_) {
    // Cross-origin or network restriction: let the browser handle the download natively.
    setProgress(t("dl.handoff"), false);
    const a = document.createElement("a");
    a.href = url; a.download = fileNameFromUrl(url); a.rel = "noopener";
    document.body.appendChild(a); a.click(); a.remove();
  } finally {
    state.downloading = false;
  }
}

function initDownload() {
  const btn = $("#dlButton");
  if (!btn) return;
  btn.addEventListener("click", (e) => {
    const platform = currentPlatform();
    if (!isReal(platform.downloadUrl)) { e.preventDefault(); return; }
    if (CONFIG.trackDownloadProgress && window.fetch && window.ReadableStream) {
      e.preventDefault();
      startDownload(platform.downloadUrl);
    }
  });
}

/* Release notes modal */
function renderNotes() {
  const body = $("#notesBody");
  if (!body) return;
  body.textContent = "";
  const releases = CONFIG.releases || [];
  if (!releases.length) {
    const p = document.createElement("p");
    p.className = "modal__empty";
    p.textContent = t("notes.empty");
    body.appendChild(p);
    return;
  }
  releases.forEach((r) => {
    const wrap = document.createElement("article");
    wrap.className = "rel";
    const top = document.createElement("div");
    top.className = "rel__top";
    const ver = document.createElement("span");
    ver.className = "rel__ver"; ver.textContent = "v" + String(r.version).replace(/^v/i, "");
    top.appendChild(ver);
    if (r.tag) { const tag = document.createElement("span"); tag.className = "rel__tag"; tag.textContent = r.tag; top.appendChild(tag); }
    if (r.date) { const date = document.createElement("span"); date.className = "rel__date"; date.textContent = formatDate(r.date); top.appendChild(date); }
    const ul = document.createElement("ul");
    const notes = (r.notes && (r.notes[state.lang] || r.notes.en)) || [];
    notes.forEach((n) => { const li = document.createElement("li"); li.textContent = n; ul.appendChild(li); });
    wrap.append(top, ul);
    body.appendChild(wrap);
  });
}

function initNotesModal() {
  const modal = $("#notesModal");
  const openBtn = $("#notesButton");
  if (!modal || !openBtn) return;
  const panel = $(".modal__panel", modal);
  let lastFocus = null;

  const focusables = () => $$('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])', panel);
  const open = () => {
    lastFocus = document.activeElement;
    modal.hidden = false;
    document.body.style.overflow = "hidden";
    panel.focus();
  };
  const close = () => {
    modal.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  };
  openBtn.addEventListener("click", open);
  modal.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) close(); });
  document.addEventListener("keydown", (e) => {
    if (modal.hidden) return;
    if (e.key === "Escape") { close(); return; }
    if (e.key === "Tab") {
      const items = focusables();
      if (!items.length) { e.preventDefault(); return; }
      const first = items[0], last = items[items.length - 1];
      if (e.shiftKey && (document.activeElement === first || document.activeElement === panel)) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    }
  });
}

/* 7. Boot ------------------------------------------------------------------- */
function boot() {
  initContactLinks();
  applyLanguage(detectLanguage(), false);

  const toggle = $("#langToggle");
  if (toggle) toggle.addEventListener("click", () => applyLanguage(state.lang === "fa" ? "en" : "fa", true));

  window.addEventListener("online", updateNetStatus);
  window.addEventListener("offline", updateNetStatus);

  initNav();
  initToTop();
  initDownload();
  initNotesModal();
  initPointerEffects();
  initNetwork();
  initPreloader(initReveal);
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
else boot();
