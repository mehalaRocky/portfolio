import { careerHighlights } from "../../data/experience";

const ExperienceStats = () => {
  return (
    <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      {careerHighlights.map((item) => (
        <div key={item.title} className="premium-card text-center">
          <h3 className="gradient-text text-2xl sm:text-3xl lg:text-4xl font-bold">
            {item.value}
          </h3>
          <p className="mt-2 text-sm sm:text-base">{item.title}</p>
        </div>
      ))}
    </div>
  );
};

export default ExperienceStats;
