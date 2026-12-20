import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import Button from "../../../components/ui/Button";
import BulletList from "../../../components/ui/BulletList";
import ToConfirm from "../../../components/ui/ToConfirm";

const LegalCard = ({ logo, logoLabel, title }) => (
  <div className="min-h-[18rem] rounded-2xl bg-navy p-8 text-white">
    {logo ? (
      <img src={logo} alt={logoLabel} className="h-8 w-auto" />
    ) : (
      <div className="flex items-center gap-2">
        <span className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-white/80">
          {logoLabel}
        </span>
        <ToConfirm className="uppercase tracking-[0.15em] !text-[0.65rem]" />
      </div>
    )}
    <h2 className="mt-4 max-w-[17rem] font-serif text-[2rem] leading-[1.2]">{title}</h2>
  </div>
);

const LegalWork = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { card, description, points = [] } = data;

  return (
    <section className="py-16 lg:py-20">
      <Container className="grid items-start gap-10 lg:grid-cols-[0.33fr_0.67fr] lg:gap-8">
        {card && <LegalCard {...card} />}
        <div>
          <p className="text-[1.15rem] leading-[1.7] text-navy">{description}</p>
          <BulletList points={points} className="mt-5" />
          <Button to="legal-partner" size="sm" className="mt-8">
            {t("buttons.meetOurLegalPartner")}
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default LegalWork;
