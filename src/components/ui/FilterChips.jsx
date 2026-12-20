import { useTranslation } from "react-i18next";

/**
 * Row of rounded filter buttons: "All" (fixed, translated) + one per option (from data).
 * Used on Our Companies (sectors) and Insights (categories).
 *
 * options  → [{ id, name }]
 * active   → selected option id, or null for "All"
 * onChange → called with the clicked id (null for "All")
 * label    → accessible name of the group (for screen readers)
 */
const FilterChips = ({ options = [], active, onChange, label }) => {
  const { t } = useTranslation();
  const all = [{ id: null, name: t("common.all") }, ...options];

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {all.map((option) => {
        const isActive = option.id === active;
        return (
          <button
            key={option.id ?? "all"}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(option.id)}
            className={`rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition-colors ${
              isActive
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-navy/40"
            }`}
          >
            {option.name}
          </button>
        );
      })}
    </div>
  );
};

export default FilterChips;
