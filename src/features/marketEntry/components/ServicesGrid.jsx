import Container from "../../../components/ui/Container";
import BulletList from "../../../components/ui/BulletList";

const ServiceCard = ({ number, title, description, points }) => (
  <div className="rounded-xl border border-line bg-white p-6 lg:p-7">
    <span className="text-[0.85rem] font-semibold text-teal">{number}</span>
    <h3 className="mt-2 font-bold font-serif text-[1.5rem] lg:text-[1.75rem] leading-[1.25] text-navy">{title}</h3>
    <p className="mt-3 text-[1.05rem] leading-[1.7] text-ink">{description}</p>
    <BulletList points={points} className="mt-5" />
  </div>
);

const ServicesGrid = ({ data }) => {
  if (!data) return null;
  const { items = [] } = data;

  return (
    <section className="bg-surface py-8 lg:py-10">
      <Container className="grid gap-4 md:grid-cols-2">
        {items.map((service) => (
          <ServiceCard key={service.id} {...service} />
        ))}
      </Container>
    </section>
  );
};

export default ServicesGrid;
