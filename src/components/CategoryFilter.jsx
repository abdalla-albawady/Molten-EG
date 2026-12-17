import { useI18n } from "../i18n.jsx";

export default function CategoryFilter({ categories, active, onChange }) {
  const { t } = useI18n();
  const items = [{ id: "all", label: t.menu.all }, ...categories.map((c) => ({ id: c.id, label: t.categories[c.id] ?? c.id }))];
  return (
    <div className="filter" role="group" aria-label={t.menu.filterLabel}>
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={"chip" + (active === item.id ? " chip--active" : "")}
          aria-pressed={active === item.id}
          onClick={() => onChange(item.id)}
        >
          {item.label}
        </button>
      ))}
    </div>
  );
}
