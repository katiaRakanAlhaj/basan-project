import { useTranslation } from "react-i18next";

/**
 * Row of filter buttons: "All" (fixed, translated) + one per sector (from data).
 * `active` = selected sector id, or null for "All".
 */
const SectorFilter = ({ sectors = [], active, onChange }) => {
  const { t } = useTranslation();
  const options = [{ id: null, name: t("common.all") }, ...sectors];

  return (
    <div role="group" aria-label={t("common.filterBySector")} className="flex flex-wrap gap-2">
      {options.map((sector) => {
        const isActive = sector.id === active;
        return (
          <button
            key={sector.id ?? "all"}
            type="button"
            aria-pressed={isActive}
            onClick={() => onChange(sector.id)}
            className={`rounded-full border px-4 py-2 text-[0.92rem] font-semibold transition-colors ${
              isActive
                ? "border-navy bg-navy text-white"
                : "border-line bg-white text-navy hover:border-navy/40"
            }`}
          >
            {sector.name}
          </button>
        );
      })}
    </div>
  );
};

export default SectorFilter;
