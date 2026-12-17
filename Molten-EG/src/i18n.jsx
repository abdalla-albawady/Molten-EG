import { createContext, useContext, useEffect, useState } from "react";
import en from "./locales/en.json";
import ar from "./locales/ar.json";

const locales = { en, ar };
const I18nContext = createContext(null);

function initialLang() {
  try {
    const saved = localStorage.getItem("molten-lang");
    if (saved in locales) return saved;
  } catch {}
  return navigator.language?.startsWith("ar") ? "ar" : "en";
}

export function I18nProvider({ children }) {
  const [lang, setLang] = useState(initialLang);
  const t = locales[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
    try { localStorage.setItem("molten-lang", lang); } catch {}
  }, [lang, t.dir]);

  const toggleLang = () => setLang((l) => (l === "en" ? "ar" : "en"));
  return <I18nContext.Provider value={{ lang, t, toggleLang }}>{children}</I18nContext.Provider>;
}

export const useI18n = () => useContext(I18nContext);
