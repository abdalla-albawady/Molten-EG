import { useI18n } from "../i18n.jsx";
import LanguageSwitcher from "./LanguageSwitcher.jsx";

export default function Navbar() {
  const { t } = useI18n();
  return (
    <header className="navbar">
      <a href="#top" className="navbar__brand" aria-label={t.brand}>
       <img
  src={`${import.meta.env.BASE_URL}icons/favicon.png`}
  alt=""
  width="36"
  height="36"
/>
      </a>
      <nav className="navbar__links" aria-label="Main">
        <a href="#menu">{t.nav.menu}</a>
        <a href="#find-us">{t.nav.findUs}</a>
      </nav>
      <LanguageSwitcher />
    </header>
  );
}
