import Container from "../../../components/ui/Container";

const Pathway = ({ data }) => {
  if (!data) return null;
  const { title, steps = [], closing } = data;

  return (
    <section className="bg-surface py-16 lg:py-20">
      <Container>
        <h2 className="font-serif text-[2.2rem] leading-[1.15] text-navy font-bold">{title}</h2>

        <ol className="mt-8 space-y-7">
          {steps.map((step) => (
            <li key={step.id}>
              <h3 className="font-serif text-[1.65rem] text-navy font-bold">
                <span className="text-teal">{step.number}</span> {step.title}
              </h3>
              <p className="mt-1.5 text-[1rem] leading-[1.6] text-ink">{step.description}</p>
            </li>
          ))}
        </ol>

        {closing && <p className="mt-10 font-serif text-[1.45rem] text-navy">{closing}</p>}
      </Container>
    </section>
  );
};

export default Pathway;
