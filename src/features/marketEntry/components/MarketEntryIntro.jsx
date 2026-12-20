import Container from "../../../components/ui/Container";

const MarketEntryIntro = ({ data }) => {
  if (!data) return null;

  return (
    <section className="py-14 lg:py-16">
      <Container>
        <p className="mx-auto max-w-[49rem] text-[1.2rem] leading-[1.7] text-navy">{data.text}</p>
      </Container>
    </section>
  );
};

export default MarketEntryIntro;
