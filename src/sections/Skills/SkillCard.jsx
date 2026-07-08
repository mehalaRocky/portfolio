import { motion } from "framer-motion";

import ProgressBar from "./ProgressBar";

const SkillCard = ({
  name,
  level,
  icon: Icon,
}) => {
  return (
    <motion.div
      layout="position"
      whileHover={{
        y: -10,
      }}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      style={{ willChange: "transform, opacity" }}
      className="premium-card w-full h-full flex flex-col"
    >
      <div
        className="
        flex
        items-center
        justify-between
        "
      >
        <div className="flex items-center gap-4">
          <Icon
            size={32}
          />

          <h3
            className="
            text-lg
            font-semibold
            "
          >
            {name}
          </h3>
        </div>

        <span
          className="
          font-bold
          text-violet-600
          "
        >
          {level}%
        </span>
      </div>

      <ProgressBar value={level} />
    </motion.div>
  );
};

export default SkillCard;