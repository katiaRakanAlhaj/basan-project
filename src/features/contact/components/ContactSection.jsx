import Container from "../../../components/ui/Container";
import ContactForm from "./ContactForm";
import ContactInfoCard from "./ContactInfoCard";

/** Intro + form on one side, info card on the other. */
const ContactSection = ({ intro, enquiryTypes, info }) => (
  <section className="py-14 lg:py-16">
    <Container className="grid items-start gap-10 lg:grid-cols-[0.56fr_0.39fr] lg:justify-between">
      <div>
        {intro?.text && <p className="text-[1.15rem] leading-[1.7] text-navy">{intro.text}</p>}
        <ContactForm enquiryTypes={enquiryTypes} />
      </div>
      <ContactInfoCard data={info} />
    </Container>
  </section>
);

export default ContactSection;
