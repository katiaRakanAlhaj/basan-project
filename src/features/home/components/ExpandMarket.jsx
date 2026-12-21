import { useTranslation } from "react-i18next";
import Container from "../../../components/ui/Container";
import ArrowLink from "../../../components/ui/ArrowLink";

const Step = ({ number, title, description, highlighted, isLast }) => (
  <li>
    <div className="flex items-center gap-3">
      <span
        className={`flex size-12 shrink-0 items-center justify-center rounded-full border text-[0.85rem] font-semibold ${
          highlighted ? "border-teal bg-teal text-white" : "border-line bg-white text-navy"
        }`}
      >
        {number}
      </span>
      {!isLast && <span className="hidden h-px flex-1 bg-line lg:block" />}
    </div>
    <h3 className="mt-5 font-serif font-bold text-[1.45rem] text-navy">{title}</h3>
    <p className="mt-2 max-w-[13rem] text-[0.92rem] leading-[1.6] text-ink">{description}</p>
  </li>
);

const ExpandMarket = ({ data }) => {
  const { t } = useTranslation();
  if (!data) return null;
  const { title, paragraphs = [], steps = [] } = data;

  return (
    <section className="bg-surface py-16 lg:py-24">
      <Container>
        <h2 className="max-w-[40rem] font-bold font-serif  text-[1.8rem] leading-[1.15] text-navy lg:text-[2.75rem]">
          {title}
        </h2>
        <div className="mt-4 max-w-[49rem] space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[1.15rem] leading-[1.7] text-ink">
              {p}
            </p>
          ))}
        </div>

        <ol className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
          {steps.map((step, i) => (
            <Step key={step.id} {...step} isLast={i === steps.length - 1} />
          ))}
        </ol>

        <div className="mt-10">
          <ArrowLink to="market-entry">{t("buttons.seeFullPathway")}</ArrowLink>
        </div>
      </Container>
    </section>
  );
};

export default ExpandMarket;
