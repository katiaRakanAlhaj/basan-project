import { useTranslation } from "react-i18next";
import LangLink from "../../../components/ui/LangLink";

/** One sector: name on one side, description + "Company: X" on the other. */
const SectorRow = ({ name, description, company }) => {
  const { t } = useTranslation();

  return (
    <li className="grid gap-4 border-b border-line py-10 md:grid-cols-[0.34fr_0.66fr] md:gap-8">
      <h2 className="font-serif font-bold text-[1.5rem] lg:text-[2rem] leading-[1.2] text-navy">{name}</h2>
      <div>
        <p className="text-[1.1rem] leading-[1.7] text-ink">{description}</p>
        {company && (
          <p className="mt-3 text-[0.92rem] font-semibold text-navy">
            {t("common.company")}{" "}
            <LangLink to="our-companies" className="text-teal hover:underline">
              {company}
            </LangLink>
          </p>
        )}
      </div>
    </li>
  );
};

export default SectorRow;
