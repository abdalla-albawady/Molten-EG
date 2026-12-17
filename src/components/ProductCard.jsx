import { useI18n } from "../i18n.jsx";

export default function ProductCard({ product }) {
  const { t } = useI18n();
  const text = t.products[product.id] ?? { name: product.id, description: "" };

  const price = (
    <span className="price" dir="ltr">
      {product.addon ? "+" : ""}{product.price}
      <small> {t.menu.currency}</small>
    </span>
  );

  if (product.addon) {
    return (
      <li className="addon">
        <span>{text.name}</span>
        {price}
      </li>
    );
  }

  return (
    <li className={"card" + (product.available ? "" : " card--off")}>
      {product.image && (
        <img
          className="card__img"
          src={`${import.meta.env.BASE_URL}${product.image.replace(/^\/+/, "")}`}
          alt={text.name}
          loading="lazy"
        />
      )}

      <div className="card__body">
        <div className="card__row">
          <h3 className="card__name">{text.name}</h3>
          <span className="card__dots" aria-hidden="true" />
          {price}
        </div>

        {text.description && (
          <p className="card__desc">{text.description}</p>
        )}

        {!product.available && (
          <span className="badge">{t.menu.soldOut}</span>
        )}
      </div>
    </li>
  );
}