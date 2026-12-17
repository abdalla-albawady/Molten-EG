import { useI18n } from "../i18n.jsx";
import business from "../data/business.json";

function Row({ label, value, children }) {
  const { t } = useI18n();
  return (
    <div className="info__row">
      <dt>{label}</dt>
      <dd>{value ? children ?? value : <span className="soon">{t.findUs.soon}</span>}</dd>
    </div>
  );
}

export default function FindUs() {
  const { t } = useI18n();
  const f = t.findUs;
  const links = [
    { url: business.instagramUrl, label: f.instagram },
    { url: business.tiktokUrl, label: f.tiktok },
    { url: business.email && `mailto:${business.email}`, label: f.email }
  ].filter((l) => l.url);

  return (
    <section className="find" id="find-us" aria-labelledby="find-title">
      <h2 id="find-title" className="section-title">{f.title}</h2>
      <dl className="info">
        <Row label={f.address} value={business.address}>
          <span>{business.address}</span>
          {business.mapsUrl && (
            <a className="btn btn--small" href={business.mapsUrl} target="_blank" rel="noopener noreferrer">{f.openMap}</a>
          )}
        </Row>
        <Row label={f.hours} value={business.openingHours} />
        <Row label={f.contact} value={business.phone}>
          <a href={`tel:${business.phone}`} dir="ltr">{business.phone}</a>
        </Row>
      </dl>
      {links.length > 0 && (
        <ul className="social">
          {links.map((l) => (
            <li key={l.label}><a className="btn btn--small" href={l.url} target="_blank" rel="noopener noreferrer">{l.label}</a></li>
          ))}
        </ul>
      )}
    </section>
  );
}
