
import { useI18n } from "../i18n.jsx";

export default function Hero() {
  const { t } = useI18n();

  return (
    <section className="hero" id="top">
      <img
        className="hero__logo"
        src={`${import.meta.env.BASE_URL}images/logo-wordmark.png`}
        alt={t.brand}
        width="600"
        height="211"
      />

      <p className="hero__keywords">{t.keywords}</p>
      <h1 className="hero__tagline">{t.hero.tagline}</h1>
      <p className="hero__intro">{t.hero.intro}</p>

      <a className="btn" href="#menu">{t.hero.cta}</a>

      <img
        className="hero__art"
        src={`${import.meta.env.BASE_URL}images/hero-art.png`}
        alt=""
        width="800"
        height="291"
      />
    </section>
  );
}
