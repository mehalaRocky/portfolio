import Container from '../../components/shared/Container/Container';
import SectionTitle from '../../components/ui/SectionTitle/SectionTitle';
import { services } from '../../data/services';
import ServiceCard from './ServiceCard';
import ProcessSection from './ProcessSection';
import ServicesCTA from './ServicesCTA';

const Services = () => {
  if (!services?.length) return null;

  return (
    <section id="services" className="section">
      <Container>
        <SectionTitle
          subtitle="Services"
          title="What I Can Do For You"
        />

        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard
              key={service.id}
              {...service}
            />
          ))}
        </div>

        <ProcessSection />

        <ServicesCTA />
      </Container>
    </section>
  );
};

export default Services;
