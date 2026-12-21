import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import ArrowLink from "../../../components/ui/ArrowLink";
import Button from "../../../components/ui/Button";
import ToConfirm from "../../../components/ui/ToConfirm";

const LawFirmCard = ({ logo, logoLabel, name }) => {
  const { t } = useTranslation();

  return (
    <div className="rounded-2xl bg-navy p-8 text-white">
      {logo ? (
        <img src={logo} alt={name} className="h-8 w-auto" />
      ) : (
        <div className="flex items-center gap-2">
          <span className="text-[0.75rem] font-semibold uppercase tracking-[0.2em] text-white/80">
            {logoLabel}
          </span>
          <ToConfirm className="uppercase tracking-[0.15em] !text-[0.65rem]" />
        </div>
      )}
      <h3 className="mt-4 font-serif text-[1.5rem] leading-[1.2]">{name}</h3>
      <div className="mt-7">
        <ArrowLink to="legal-partner" className="text-white">
          {t("buttons.meetOurLegalPartner")}
        </ArrowLink>
      </div>
    </div>
  );
};

const LegalCertainty = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { card, title, description } = data;

  return (
    <section className="py-16 lg:py-24">
      <Container className="grid items-center gap-10 lg:grid-cols-[0.42fr_0.58fr] lg:gap-8">
        {card && <LawFirmCard {...card} />}
        <div>
          <h2 className="font-serif text-[1.8rem] leading-[1.15] text-navy lg:text-[2.75rem]">{title}</h2>
          <p className="mt-4 text-[1.15rem] leading-[1.7] text-ink">{description}</p>
          <Button to="legal-partner" variant="outline" size="sm" className="mt-7">
            {t("buttons.meetOurLegalPartner")}
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default LegalCertainty;
