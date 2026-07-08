import { motion } from 'framer-motion';
import scrollToSection from '../../../utils/scrollToSection';

const Logo = () => {
  return (
    <motion.button
      onClick={() => scrollToSection('home')}
      whileHover="hovered"
      whileTap={{ scale: 0.96 }}
      transition={{ type: 'spring', stiffness: 420, damping: 22 }}
      aria-label="Go to home section"
      className="flex items-center gap-2.5 select-none shrink-0"
    >
      {/* Icon mark */}
      <motion.span
        aria-hidden="true"
        variants={{
          hovered: { scale: 1.08, rotate: -4 },
        }}
        transition={{ type: 'spring', stiffness: 400, damping: 18 }}
        className={[
          'flex h-9 w-9 items-center justify-center rounded-xl',
          'bg-gradient-to-br from-violet-600 to-pink-500',
          'text-white text-sm font-bold tracking-tight',
          'shadow-[0_4px_14px_rgba(124,58,237,0.50)]',
          'ring-1 ring-white/25',
        ].join(' ')}
      >
        M
      </motion.span>

      {/* Wordmark */}
      <span className="gradient-text text-2xl md:text-2xl lg:text-2xl font-bold tracking-[-0.03em] leading-none">
        Mehala
      </span>
    </motion.button>
  );
};

export default Logo;
