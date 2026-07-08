const TechBadge = ({
  technology,
}) => {
  return (
    <span
      className="
      rounded-full
      border
      border-violet-500/20
      px-3
      py-1
      text-xs
      font-medium
      "
    >
      {technology}
    </span>
  );
};

export default TechBadge;