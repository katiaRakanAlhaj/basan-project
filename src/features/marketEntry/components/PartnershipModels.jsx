import Container from "../../../components/ui/Container";
import ToConfirm from "../../../components/ui/ToConfirm";

const ModelCard = ({ number, title, description }) => (
  <div className="rounded-xl border border-line bg-white p-6">
    <span className="text-[0.85rem] font-semibold text-teal">{number}</span>
    <h3 className="mt-2 font-bold font-serif text-[1.5rem] lg:text-[1.65rem] leading-[1.25] text-navy">{title}</h3>
    <p className="mt-3 text-[0.95rem] leading-[1.6] text-ink">{description}</p>
  </div>
);

const PartnershipModels = ({ data }) => {
  if (!data) return null;
  const { title, confirmed = true, items = [] } = data;

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <h2 className="flex flex-wrap items-center gap-3 font-serif text-[1.8rem] lg:text-[2.2rem] leading-[1.15] text-navy font-bold">
          {title}
          {!confirmed && <ToConfirm className="font-serif !text-[2rem] !font-semibold" />}
        </h2>

        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map((model) => (
            <ModelCard key={model.id} {...model} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PartnershipModels;
