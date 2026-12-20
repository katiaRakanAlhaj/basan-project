import Container from "../../../components/ui/Container";

const PartnerAbout = ({ data }) => {
  if (!data) return null;
  const { paragraphs = [] } = data;

  return (
    <section className="pt-14 lg:pt-16">
      <Container>
        <div className="mx-auto max-w-[49rem] space-y-4">
          {paragraphs.map((p, i) => (
            <p key={i} className="text-[1.15rem] leading-[1.7] text-navy">
              {p}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default PartnerAbout;
