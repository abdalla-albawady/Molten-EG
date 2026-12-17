import { useI18n } from "../i18n.jsx";

export default function LanguageSwitcher() {
  const { t, toggleLang, lang } = useI18n();
  return (
    <button type="button" className="lang-switch" onClick={toggleLang} lang={lang === "en" ? "ar" : "en"}>
      {t.langName}
    </button>
  );
}
