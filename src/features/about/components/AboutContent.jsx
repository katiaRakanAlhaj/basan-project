import Container from "../../../components/ui/Container";

/** Narrow centered column that holds the About blocks (Story, Mission, Vision, Values). */
const AboutContent = ({ children }) => (
  <section className="py-14 lg:py-16">
    <Container>
      <div className="mx-auto max-w-[49rem] space-y-12">{children}</div>
    </Container>
  </section>
);

export default AboutContent;
