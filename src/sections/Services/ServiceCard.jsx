import { motion } from 'framer-motion';

const ServiceCard = ({
  title = 'Untitled Service',
  description = '',
  icon: Icon = null,
  features = [],
  color = 'from-violet-500 to-pink-500',
}) => {
  return (
    <motion.div
      whileHover={{ y: -12 }}
      className="group premium-card relative overflow-hidden"
    >
      {/* Hover gradient overlay */}
      <div
        aria-hidden="true"
        className="absolute inset-0 rounded-[var(--radius-lg)] bg-gradient-to-br from-violet-500/10 to-pink-500/10 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
      />

      <div className="relative z-10">
        {/* Icon */}
        {Icon && (
          <div
            className={`mb-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br ${color} text-white shadow-lg`}
          >
            <Icon size={28} aria-hidden="true" />
          </div>
        )}

        {/* Title */}
        <h3 className="mb-4 text-xl font-bold text-[var(--color-text)]">
          {title}
        </h3>

        {/* Description */}
        {description && (
          <p className="mb-6 text-sm leading-relaxed text-[var(--color-muted)]">
            {description}
          </p>
        )}

        {/* Features list */}
        {features.length > 0 && (
          <ul className="space-y-2">
            {features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm font-medium text-[var(--color-text)]"
              >
                <span
                  aria-hidden="true"
                  className="flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-pink-500 text-[10px] text-white"
                >
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
        )}
      </div>
    </motion.div>
  );
};

export default ServiceCard;
