import { motion } from 'framer-motion';

const MilestoneCard = ({ year = '', title = '', description = '' }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="premium-card"
    >
      <span className="gradient-text text-3xl font-bold">{year}</span>
      <h3 className="mt-3 text-lg font-semibold text-[var(--color-text)]">{title}</h3>
      {description && (
        <p className="mt-2 text-sm text-[var(--color-muted)]">{description}</p>
      )}
    </motion.div>
  );
};

export default MilestoneCard;
