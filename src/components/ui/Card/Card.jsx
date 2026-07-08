import { cn } from "../../../utils/cn";

const Card = ({
  children,
  className,
}) => {
  return (
    <div
      className={cn(
        "premium-card",
        className
      )}
    >
      {children}
    </div>
  );
};

export default Card;