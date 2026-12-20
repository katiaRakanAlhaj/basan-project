import Container from "../../components/ui/Container";
import ToConfirm from "../../components/ui/ToConfirm";

const PartnerBanner = ({ data }) => {
  if (!data) return null;
  const { logo, logoLabel, text } = data;

  return (
    <section className="bg-mint py-4">
      <Container className="flex flex-col items-center justify-center gap-4 text-center sm:flex-row sm:gap-6">
        {logo ? (
          <img src={logo} alt={logoLabel} className="h-12 w-auto" />
        ) : (
          <div className="flex shrink-0 flex-col items-center gap-1 rounded border border-dashed border-teal/50 px-8 py-1.5">
            <span className="text-[0.75rem] font-semibold uppercase text-teal">{logoLabel}</span>
            <ToConfirm className="!text-[0.65rem] uppercase">[To Confirm]</ToConfirm>
          </div>
        )}
        <p className="max-w-[44rem] text-[0.95rem] leading-relaxed text-navy">{text}</p>
      </Container>
    </section>
  );
};

export default PartnerBanner;
