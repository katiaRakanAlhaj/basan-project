import Container from "./Container";

/** Centered intro paragraph under the page header (Market Entry, Our Companies, ...). */
const IntroText = ({ data, className = "py-14 lg:py-16" }) => {
  if (!data?.text) return null;

  return (
    <section className={className}>
      <Container>
        <p className="mx-auto max-w-[49rem] text-[1.2rem] leading-[1.7] text-navy">{data.text}</p>
      </Container>
    </section>
  );
};

export default IntroText;
