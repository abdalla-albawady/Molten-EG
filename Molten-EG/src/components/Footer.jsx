import { useI18n } from "../i18n.jsx";

export default function Footer() {
  const { t } = useI18n();
  return (
    <footer className="footer">
      <p className="footer__closing">{t.footer.closing}</p>
      <p>© {new Date().getFullYear()} {t.footer.rights}</p>
      <div className="checker" aria-hidden="true" />
    </footer>
  );
}
