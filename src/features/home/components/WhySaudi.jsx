import Container from "../../../components/ui/Container";

const WhySaudi = ({ data }) => {
  if (!data) return null;
  const { title, paragraphs = [] } = data;

  return (
    <section className="border-t border-line py-16 lg:py-24">
      <Container className="grid gap-8 lg:grid-cols-2 lg:gap-12">
        <h2 className="font-serif text-[1.8rem] leading-[1.15] text-navy lg:text-[2.75rem] font-bold">{title}</h2>
        <div className="space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[1.15rem] leading-[1.7] text-ink">
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default WhySaudi;
