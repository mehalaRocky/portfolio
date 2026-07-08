import { motion } from 'framer-motion';
import { LayoutGrid } from 'lucide-react';

const ProjectFilter = () => {
  return (
    <div className="mb-14 flex justify-center">
      {/* Gradient border wrapper */}
      <div className="rounded-full p-px bg-gradient-to-r from-violet-500 via-pink-500 to-violet-500 shadow-[0_0_24px_rgba(124,58,237,0.25)]">
        <motion.button
          whileHover={{ y: -4, scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          transition={{ type: 'spring', stiffness: 380, damping: 22 }}
          className={[
            'relative flex h-14 items-center gap-2.5 overflow-hidden',
            'rounded-full px-4 sm:px-8',
            'bg-gradient-to-r from-violet-600 to-pink-500',
            'text-white',
            'shadow-[0_8px_32px_rgba(124,58,237,0.45),0_2px_8px_rgba(236,72,153,0.25)]',
            'hover:shadow-[0_16px_48px_rgba(124,58,237,0.60),0_4px_16px_rgba(236,72,153,0.35)]',
            'transition-shadow duration-300',
          ].join(' ')}
        >
          {/* Inner shimmer layer */}
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-full bg-gradient-to-b from-white/20 to-transparent"
          />

          <LayoutGrid
            size={18}
            strokeWidth={2}
            aria-hidden="true"
            className="relative z-10 shrink-0"
          />

          <span className="relative z-10 text-sm font-semibold tracking-[0.06em]">
            All Projects
          </span>
        </motion.button>
      </div>
    </div>
  );
};

export default ProjectFilter;
