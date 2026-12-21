import Container from "../../../components/ui/Container";

const TrustedBy = ({ data }) => {
  if (!data) return null;
  const { title, description } = data;

  return (
    <section className="bg-surface py-16 lg:py-20">
      <Container>
        <div className="mx-auto max-w-[49rem]">
          <h2 className="font-serif lg:text-[2.2rem] text-[1.8rem] leading-[1.15] text-navy font-bold">{title}</h2>
          <p className="mt-4 text-[1.15rem] leading-[1.7] text-ink">{description}</p>
        </div>
      </Container>
    </section>
  );
};

export default TrustedBy;
