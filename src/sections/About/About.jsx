import Container from "../../components/shared/Container/Container";
import AboutImage from "./AboutImage";
import AboutContent from "./AboutContent";
import CounterCard from "./CounterCard";
import AchievementCard from "./AchievementCard";
import { counters, achievements } from "../../data/aboutData";

const About = () => {
  return (
    <section id="about" className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:gap-20 lg:grid-cols-2 items-center">
          <div className="hidden lg:block">
            <AboutImage />
          </div>
          <AboutContent />
        </div>

        <div className="mt-12 sm:mt-16 lg:mt-24 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
          {counters.map((item) => (
            <CounterCard key={item.id} {...item} />
          ))}
        </div>

        <div className="mt-8 sm:mt-12 lg:mt-20 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {achievements.map((achievement) => (
            <AchievementCard key={achievement.title} {...achievement} />
          ))}
        </div>
      </Container>
    </section>
  );
};

export default About;
