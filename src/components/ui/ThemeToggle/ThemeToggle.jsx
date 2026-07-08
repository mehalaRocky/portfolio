import { motion, AnimatePresence } from 'framer-motion';
import { Moon, Sun } from 'lucide-react';
import useTheme from '../../../hooks/useTheme';

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme();

  return (
    <motion.button
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.90 }}
      transition={{ type: 'spring', stiffness: 420, damping: 20 }}
      aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
      onClick={toggleTheme}
      className={[
        'relative flex h-10 w-10 items-center justify-center rounded-full',
        'glass',
        'text-slate-600 dark:text-slate-300',
        'hover:text-violet-600 dark:hover:text-violet-400',
        'hover:shadow-[0_0_14px_rgba(124,58,237,0.28)]',
        'transition-colors duration-200',
        'overflow-hidden',
      ].join(' ')}
    >
      <AnimatePresence mode="wait" initial={false}>
        {isDark ? (
          <motion.span
            key="sun"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{    y: -12, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <Sun size={17} aria-hidden="true" focusable="false" />
          </motion.span>
        ) : (
          <motion.span
            key="moon"
            initial={{ y: 12, opacity: 0 }}
            animate={{ y: 0,  opacity: 1 }}
            exit={{    y: -12, opacity: 0 }}
            transition={{ duration: 0.16, ease: 'easeOut' }}
            className="flex items-center justify-center"
          >
            <Moon size={17} aria-hidden="true" focusable="false" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
};

export default ThemeToggle;
