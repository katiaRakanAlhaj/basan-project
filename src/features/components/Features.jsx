import Container from "../../components/ui/Container";
import ArrowLink from "../../components/ui/ArrowLink";

const FeatureCard = ({ number, title, description, link }) => (
  <div className="flex flex-col p-8">
    <span className="font-serif text-[0.9rem] text-teal">{number}</span>
    <h3 className="mt-4 font-serif text-[1.65rem] text-navy">{title}</h3>
    <p className="mt-3 text-[0.98rem] leading-[1.7] text-ink">{description}</p>
    {link && (
      <div className="mt-5">
        <ArrowLink to={link.to}>{link.label}</ArrowLink>
      </div>
    )}
  </div>
);

const Features = ({ data }) => {
  if (!data) return null;
  const { title, items = [] } = data;

  return (
    <section className="py-16 lg:py-20">
      <Container>
        <h2 className="max-w-[34rem] font-serif text-[2.2rem] leading-[1.15] text-navy lg:text-[2.75rem]">
          {title}
        </h2>
        <div className="mt-10 grid divide-y divide-line rounded-xl border border-line md:grid-cols-3 md:divide-x md:divide-y-0 rtl:md:divide-x-reverse">
          {items.map((item) => (
            <FeatureCard key={item.id} {...item} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Features;
