import { useState } from "react";
import { useI18n } from "../i18n.jsx";
import { getMenu } from "../data/menuApi.js";
import CategoryFilter from "./CategoryFilter.jsx";
import ProductCard from "./ProductCard.jsx";

export default function Menu() {
  const { t } = useI18n();
  const { categories, products } = getMenu();
  const [active, setActive] = useState("all");
  const visible = categories.filter((c) => active === "all" || c.id === active);

  return (
    <section className="menu" id="menu" aria-labelledby="menu-title">
      <div className="checker" aria-hidden="true" />
      <h2 id="menu-title" className="section-title">{t.menu.title}</h2>
      <p className="menu__note">{t.menu.pricesIn}</p>
      <CategoryFilter categories={categories} active={active} onChange={setActive} />
      {visible.map((cat) => {
        const items = products.filter((p) => p.category === cat.id);
        const main = items.filter((p) => !p.addon);
        const addons = items.filter((p) => p.addon);
        return (
          <div className="category" key={cat.id}>
            <h3 className="category__title">{t.categories[cat.id] ?? cat.id}</h3>
            <ul className="list">
              {main.map((p) => <ProductCard key={p.id} product={p} />)}
              {addons.map((p) => <ProductCard key={p.id} product={p} />)}
            </ul>
          </div>
        );
      })}
    </section>
  );
}
