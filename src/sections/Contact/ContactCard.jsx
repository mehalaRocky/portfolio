import { motion } from "framer-motion";

const ContactCard = ({
  title,
  value,
  description,
  icon: Icon,
  link,
  gradient = "from-violet-500 to-purple-600",
}) => {
  const content = (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ type: "spring", stiffness: 350, damping: 24 }}
      className="glass flex flex-1 items-center gap-5 rounded-[24px] p-5 transition-shadow duration-300 hover:shadow-lg hover:shadow-violet-900/10"
    >
      <div
        className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${gradient} shadow-lg shadow-violet-900/20`}
      >
        <Icon
          size={30}
          strokeWidth={1.8}
          className="text-white"
        />
      </div>

      <div className="min-w-0">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-violet-600">
          {title}
        </p>

        <p className="mt-1 break-words text-lg font-bold text-[var(--color-text)] sm:text-xl">
          {value}
        </p>

        {description && (
          <p className="mt-1 text-sm leading-5 text-[var(--color-muted)]">
            {description}
          </p>
        )}
      </div>
    </motion.div>
  );

  if (link) {
    return (
      <a
        href={link}
        target={link.startsWith("http") ? "_blank" : undefined}
        rel="noopener noreferrer"
        aria-label={`${title}: ${value}`}
        className="flex flex-1"
      >
        {content}
      </a>
    );
  }

  return <div className="flex flex-1">{content}</div>;
};

export default ContactCard;
