const SkillsStats = () => {
  return (
    <div className="mt-12 sm:mt-16 lg:mt-20 grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6">
      <div className="premium-card text-center">
        <h3 className="gradient-text text-2xl sm:text-3xl lg:text-4xl font-bold">2+</h3>
        <p className="mt-2 text-xs sm:text-base">Years Experience</p>
      </div>
      <div className="premium-card text-center">
        <h3 className="gradient-text text-2xl sm:text-3xl lg:text-4xl font-bold">20+</h3>
        <p className="mt-2 text-xs sm:text-base">Data & GIS Projects</p>
      </div>
      <div className="premium-card text-center">
        <h3 className="gradient-text text-2xl sm:text-3xl lg:text-4xl font-bold">10+</h3>
        <p className="mt-2 text-xs sm:text-base">Tools & Technologies</p>
      </div>
    </div>
  );
};

export default SkillsStats;

