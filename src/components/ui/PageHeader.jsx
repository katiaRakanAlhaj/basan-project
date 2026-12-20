import Container from "./Container";

/** Title block at the top of every inner page (Market Entry, About, ...). */
const PageHeader = ({ data }) => {
  if (!data) return null;
  const { title, subtitle } = data;

  return (
    <section className="border-b border-line py-16 lg:py-20">
      <Container>
        <h1 className="font-serif text-[2.6rem] leading-[1.1] text-navy lg:text-[3.5rem]">{title}</h1>
        {subtitle && <p className="mt-5 max-w-[43rem] text-[1.15rem] leading-[1.7] text-ink">{subtitle}</p>}
      </Container>
    </section>
  );
};

export default PageHeader;
