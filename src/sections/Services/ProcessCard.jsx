const ProcessCard = ({ step, title, description }) => {
  return (
    <div className="premium-card text-center">
      <span className="gradient-text text-3xl sm:text-4xl lg:text-5xl font-bold">
        {step}
      </span>

      <h3 className="mt-4 sm:mt-6 text-lg sm:text-2xl font-semibold">
        {title}
      </h3>

      <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--color-muted)]">
        {description}
      </p>
    </div>
  );
};

export default ProcessCard;
