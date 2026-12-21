import { useTranslation } from "react-i18next";
import ToConfirm from "../../../components/ui/ToConfirm";

/** "HAL Energy" → "HE", "Madark" → "M" (shown while there is no logo) */
const getInitials = (name = "") =>
  name
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word[0].toUpperCase())
    .join("");

/** "https://www.madark.sa/" → "madark.sa" */
const toDomain = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const CompanyLogo = ({ logo, name }) => {
  const { t } = useTranslation();

  if (logo) {
    return <img src={logo} alt={name} className="h-13 w-auto max-w-[10rem] object-contain" />;
  }

  return (
    <div className="flex items-center gap-3">
      <span className="flex size-13 items-center justify-center rounded-md border border-line bg-surface font-serif text-[1.2rem] text-navy">
        {getInitials(name)}
      </span>
      <span className="text-[0.7rem] font-semibold uppercase tracking-[0.2em] text-ink">
        {t("common.logoPlaceholder")}
      </span>
    </div>
  );
};

const CompanyWebsite = ({ website, websiteToConfirm }) => {
  const { t } = useTranslation();

  return (
    <div className="flex flex-wrap items-center gap-1.5 text-[0.95rem] font-semibold text-teal">
      <span>{t("buttons.visitWebsite")}</span>
      <span className="rtl:rotate-180">→</span>
      {website ? (
        <a href={website} target="_blank" rel="noreferrer" dir="ltr" className="hover:underline">
          {toDomain(website)}
        </a>
      ) : (
        <ToConfirm />
      )}
      {website && websiteToConfirm && <ToConfirm />}
    </div>
  );
};

const CompanyCard = ({ name, nameAr, sectorLabel, tagline, description, logo, website, websiteToConfirm }) => (
  <article className="flex flex-col rounded-xl border border-line bg-white p-6">
    <CompanyLogo logo={logo} name={name} />

    <h3 className="mt-5 font-bold flex flex-wrap items-baseline gap-x-2 font-serif text-[1.5rem] lg:text-[2rem] leading-[1.2] text-navy">
      {name}
      {nameAr && (
        <span lang="ar" dir="rtl" className="text-[1.3rem] text-ink">
          {nameAr}
        </span>
      )}
    </h3>
    <p className="mt-2 text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-teal">{sectorLabel}</p>

    <p className="mt-5 text-[1.1rem] font-semibold text-navy">{tagline}</p>
    <p className="mt-3 text-[0.95rem] leading-[1.7] text-ink">{description}</p>

    <div className="mt-auto pt-5">
      <CompanyWebsite website={website} websiteToConfirm={websiteToConfirm} />
    </div>
  </article>
);

export default CompanyCard;
