import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigationLinks } from '../../../data/navigation';
import scrollToSection from '../../../utils/scrollToSection';

const NavLinks = ({ activeSection }) => {
  const [hovered, setHovered] = useState(null);

  return (
    <ul className="flex items-center gap-1" role="list">
      {navigationLinks.map((item) => {
        const isActive  = activeSection === item.id;
        const isHovered = hovered === item.id;

        return (
          <li key={item.id} className="relative">
            <button
              onClick={() => scrollToSection(item.id)}
              onMouseEnter={() => setHovered(item.id)}
              onMouseLeave={() => setHovered(null)}
              aria-label={`Navigate to ${item.label}`}
              aria-current={isActive ? 'page' : undefined}
              className={[
                'relative px-4 py-2.5 text-sm font-medium tracking-wide',
                'transition-colors duration-200 select-none rounded-full',
                isActive
                  ? 'text-violet-700 dark:text-violet-300'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-100',
              ].join(' ')}
            >
              {/* Active background pill */}
              {isActive && (
                <motion.span
                  layoutId="nav-active-bg"
                  aria-hidden="true"
                  className="absolute inset-0 rounded-full bg-violet-50/80 dark:bg-violet-950/60 ring-1 ring-violet-200/60 dark:ring-violet-800/50"
                  transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                />
              )}

              {/* Hover background pill — wrapped in AnimatePresence so exit fades */}
              <AnimatePresence>
                {isHovered && !isActive && (
                  <motion.span
                    key="hover-bg"
                    aria-hidden="true"
                    className="absolute inset-0 rounded-full bg-slate-100/80 dark:bg-slate-800/60"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.15 }}
                  />
                )}
              </AnimatePresence>

              {/* Label */}
              <span className="relative z-10">{item.label}</span>

              {/* Active glowing underline */}
              {isActive && (
                <motion.span
                  layoutId="nav-active-line"
                  aria-hidden="true"
                  className={[
                    'absolute bottom-1 left-1/2 -translate-x-1/2',
                    'h-[2px] w-5 rounded-full',
                    'bg-gradient-to-r from-violet-600 to-pink-500',
                    'shadow-[0_0_8px_rgba(124,58,237,0.7),0_0_16px_rgba(124,58,237,0.35)]',
                  ].join(' ')}
                  transition={{ type: 'spring', stiffness: 400, damping: 34 }}
                />
              )}
            </button>
          </li>
        );
      })}
    </ul>
  );
};

export default NavLinks;
