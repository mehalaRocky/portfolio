import { motion } from "framer-motion";

import { socialLinks } from "../../data/contact";

const SocialLinks = () => {
  return (
    <div className="flex flex-wrap items-center justify-start gap-4">
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <motion.a
            key={item.name}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -5, scale: 1.1 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: "spring", stiffness: 400, damping: 20 }}
            className="glass flex h-14 w-14 items-center justify-center rounded-2xl text-[var(--color-text)] ring-1 ring-white/10 transition-all duration-300 hover:bg-violet-600/10 hover:text-violet-500 hover:ring-violet-400/40 hover:shadow-lg hover:shadow-violet-500/20 dark:hover:text-violet-300"
            aria-label={`Open ${item.name}`}
            title={item.name}
          >
            <Icon size={22} aria-hidden="true" />
          </motion.a>
        );
      })}
    </div>
  );
};

export default SocialLinks;
