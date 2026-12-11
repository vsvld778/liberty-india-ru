const settingsKey = "tw3-demo";
const defaultLanguage = "hinglish";
const languages = new Set(["hinglish", "en", "ru"]);

function canonicalLanguage(value) {
  if (value === "hi") return "hinglish";
  return languages.has(value) ? value : null;
}

function savedSettings() {
  try {
    const value = JSON.parse(window.localStorage.getItem(settingsKey) || "{}");
    return value && typeof value === "object" && !Array.isArray(value) ? value : {};
  } catch {
    return {};
  }
}

function rememberLanguage(language) {
  try {
    const settings = savedSettings();
    if (settings.lang !== language) {
      window.localStorage.setItem(settingsKey, JSON.stringify({...settings, lang: language}));
    }
    return true;
  } catch {
    return false;
  }
}

export function readLanguage() {
  const query = new URL(window.location.href).searchParams.get("lang");
  return canonicalLanguage(query) || canonicalLanguage(savedSettings().lang) || defaultLanguage;
}

// Preserve explicit language links across pages, including in storage-restricted browsers.
export function localizedHref(href) {
  if (!new URL(window.location.href).searchParams.has("lang")) return href;
  const target = new URL(href, window.location.href);
  target.searchParams.set("lang", readLanguage());
  const path = href.split(/[?#]/, 1)[0];
  return path + target.search + target.hash;
}

const titles = {
  "index.html": {hinglish: "Liberty India · Mera cabinet", en: "Liberty India · Cabinet", ru: "Liberty India · Личный кабинет"},
  "moments.html": {hinglish: "Khaas pal aur certificates · Liberty India", en: "Moments · concept", ru: "Моменты · Liberty India"},
  "navaratna.html": {hinglish: "Navaratna Kavach · Liberty India", en: "Navaratna · concept", ru: "Наваратна · Liberty India"},
  "vocab.html": {hinglish: "होम · चार चीज़ें", en: "Home · four objects", ru: "Главная · Четыре предмета"}
};

export function applyLanguageMetadata(language) {
  const filename = window.location.pathname.split("/").pop();
  const page = Object.hasOwn(titles, filename) ? filename : "index.html";
  document.documentElement.lang = language === "hinglish" ? (page === "vocab.html" ? "hi" : "hi-Latn") : language;
  document.title = titles[page][language];
  const description = document.querySelector('meta[name="description"]');
  if (description && page === "index.html") {
    const descriptions = {
      hinglish: "Aapka Liberty India cabinet. Yahaan apni tables, team, wallet aur academy dekhein.",
      en: "Your Liberty India cabinet: tables, team, wallet and academy.",
      ru: "Личный кабинет Liberty India. Столы, команда, кошелёк и академия."
    };
    description.content = descriptions[language];
  }
}

export function saveLanguage(value) {
  const language = canonicalLanguage(value) || readLanguage();
  const stored = rememberLanguage(language);
  const url = new URL(window.location.href);
  if ((url.searchParams.has("lang") || !stored) && url.searchParams.get("lang") !== language) {
    url.searchParams.set("lang", language);
    window.history.replaceState(window.history.state, "", url.href);
  }
  applyLanguageMetadata(language);
  return language;
}

const language = readLanguage();
if (canonicalLanguage(new URL(window.location.href).searchParams.get("lang"))) {
  rememberLanguage(language);
}
applyLanguageMetadata(language);
