import { motion } from "framer-motion";

const TimelineItem = ({ item, index }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="relative mb-8 sm:mb-10 lg:mb-12 flex items-center"
    >
      {/* Center dot — only visible on lg where the line exists */}
      <div className="absolute left-1/2 top-8 hidden h-4 w-4 -translate-x-1/2 rounded-full bg-gradient-to-r from-violet-600 to-pink-500 shadow-lg lg:block" />

      <div className="premium-card w-full lg:w-[45%] lg:ml-auto">
        <span className="inline-flex items-center rounded-full border border-violet-300 bg-gradient-to-r from-violet-100 to-pink-100 px-3 py-1.5 sm:px-4 sm:py-2 text-xs sm:text-sm font-bold text-violet-700 shadow-[0_2px_12px_rgba(124,58,237,0.15)] transition-all duration-300 hover:scale-105 dark:border-violet-500/30 dark:from-violet-500/20 dark:to-pink-500/20 dark:text-violet-300">
          {item.duration}
        </span>

        <h3 className="mt-3 sm:mt-4 text-lg sm:text-2xl font-bold">
          {item.position}
        </h3>

        <h4 className="mt-1.5 sm:mt-2 text-base sm:text-lg font-medium text-violet-600">
          {item.company}
        </h4>

        <p className="mt-3 sm:mt-4 text-sm sm:text-base text-[var(--color-muted)]">
          {item.description}
        </p>

        <ul className="mt-4 sm:mt-6 space-y-1.5 sm:space-y-2">
          {item.achievements.map((achievement, idx) => (
            <li key={idx} className="text-sm">
              ✓ {achievement}
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

export default TimelineItem;
