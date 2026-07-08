import Container from "../../components/shared/Container/Container";
import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

const Contact = () => {
  return (
    <section id="contact" className="section bg-radial">
      <Container>
        <SectionTitle
          subtitle="Contact"
          title="Let's Work Together"
        />

        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-2 lg:gap-10">
          <ContactInfo />
          <ContactForm />
        </div>
      </Container>
    </section>
  );
};

export default Contact;
