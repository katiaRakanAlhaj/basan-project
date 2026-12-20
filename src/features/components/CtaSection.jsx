import Container from "../../components/ui/Container";
import Button from "../../components/ui/Button";

const CtaSection = ({ data }) => {
  if (!data) return null;
  const { title, description, button } = data;

  return (
    <section className="bg-navy py-16 text-white">
      <Container className="flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
        <div className="max-w-[40rem]">
          <h2 className="font-serif text-[2.2rem] leading-[1.15] lg:text-[2.75rem]">{title}</h2>
          <p className="mt-3 text-[1.05rem] leading-[1.7] text-white/80">{description}</p>
        </div>
        {button && (
          <Button to={button.to} variant="white" className="shrink-0">
            {button.label}
          </Button>
        )}
      </Container>
    </section>
  );
};

export default CtaSection;
