import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import ToConfirm from "../../../components/ui/ToConfirm";

const formatDate = (date, lang) =>
  new Intl.DateTimeFormat(lang === "ar" ? "ar-SA" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    calendar: "gregory",
  }).format(new Date(date));

/**
 * Narrow centred column: title, optional "Last updated", then the sections.
 * No sections yet (null / empty) → "[To Confirm]" badge, as in the design.
 */
const LegalContent = ({ title, updatedAt, sections }) => {
  const { t } = useTranslation();
  const { lang } = useParams();
  const hasContent = Array.isArray(sections) && sections.length > 0;

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <div className="mx-auto container3">
          <h1 className="font-serif text-[2.4rem] leading-[1.15] font-bold text-navy lg:text-[2.9rem]">{title}</h1>

          {updatedAt && (
            <p className="mt-3 text-[0.92rem] text-ink">
              {t("legal.lastUpdated")} <time dateTime={updatedAt}>{formatDate(updatedAt, lang)}</time>
            </p>
          )}

          {hasContent ? (
            <div className="mt-10 space-y-10">
              {sections.map((section) => (
                <div key={section.id}>
                  {section.heading && <h2 className="font-serif text-[1.5rem] text-navy">{section.heading}</h2>}
                  <div className="mt-3 space-y-4">
                    {section.paragraphs?.map((p, i) => (
                      <p key={i} className="text-[1.02rem] leading-[1.8] text-ink">
                        {p}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <ToConfirm className="!text-[1.1rem] !px-2.5 !py-1.5" />
            </div>
          )}
        </div>
      </Container>
    </section>
  );
};

export default LegalContent;
