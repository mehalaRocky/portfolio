import Container from "../../components/shared/Container/Container";

import SectionTitle from "../../components/ui/SectionTitle/SectionTitle";

import Timeline from "./Timeline";
import ExperienceStats from "./ExperienceStats";

const Experience = () => {
  return (
    <section
      id="experience"
      className="
      section
      bg-radial
      "
    >
      <Container>
        <SectionTitle
          subtitle="Experience"
          title="Professional Journey"
        />

        <Timeline />

        <ExperienceStats />
      </Container>
    </section>
  );
};

export default Experience;