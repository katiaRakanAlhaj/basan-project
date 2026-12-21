import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import BulletList from "../../../components/ui/BulletList";
import Button from "../../../components/ui/Button";
import ToConfirm from "../../../components/ui/ToConfirm";

/** "https://www.alshamlanylaw.com/" → "alshamlanylaw.com" */
const toDomain = (url) => url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

const FirmWebsite = ({ name, website }) => {
  const { t } = useTranslation();
  const label = t("buttons.visitFirm", { name });

  if (!website) {
    return (
      <p className="flex flex-wrap items-center gap-2 text-[1.1rem] font-semibold text-teal">
        {label} <ToConfirm />
      </p>
    );
  }

  return (
    <a
      href={website}
      target="_blank"
      rel="noreferrer"
      className="inline-flex flex-wrap items-center gap-2 text-[1.2rem] font-semibold text-teal hover:underline"
    >
      {label} <span className="rtl:rotate-180">→</span> <span dir="ltr">{toDomain(website)}</span>
    </a>
  );
};

const PartnershipCoverage = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { title, points = [], firm } = data;

  return (
    <section className="pb-14 pt-10 lg:pb-16">
      <Container>
        <div className="mx-auto max-w-[49rem]">
          <h2 className="font-serif font-bold text-[1.8rem] lg:text-[2.2rem] leading-[1.15] text-navy">{title}</h2>
          <BulletList points={points} className="mt-5" />

          {firm && (
            <div className="mt-6">
              <FirmWebsite {...firm} />
            </div>
          )}

          <Button to="contact" size="sm" className="mt-6">
            {t("buttons.discussLegalSetup")}
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default PartnershipCoverage;
