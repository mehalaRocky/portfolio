import { motion } from "framer-motion";

const AchievementCard = ({ title, description }) => {
  return (
    <motion.div whileHover={{ y: -8 }} className="premium-card">
      <h3 className="mb-3 text-lg sm:text-xl font-semibold">{title}</h3>
      <p className="text-sm sm:text-base text-[var(--color-muted)]">
        {description}
      </p>
    </motion.div>
  );
};

export default AchievementCard;
