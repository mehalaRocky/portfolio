import { useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { navigationLinks } from '../../../data/navigation';
import scrollToSection from '../../../utils/scrollToSection';

const overlayVariants = {
  hidden:  { opacity: 0 },
  visible: { opacity: 1 },
};

const panelVariants = {
  hidden:  { opacity: 0, y: -8, scale: 0.97 },
  visible: {
    opacity: 1, y: 0, scale: 1,
    transition: { type: 'spring', stiffness: 280, damping: 26 },
  },
  exit: {
    opacity: 0, y: -8, scale: 0.97,
    transition: { duration: 0.18, ease: 'easeIn' },
  },
};

const listVariants = {
  visible: { transition: { staggerChildren: 0.055, delayChildren: 0.08 } },
};

const itemVariants = {
  hidden:  { opacity: 0, x: -12 },
  visible: { opacity: 1, x: 0, transition: { type: 'spring', stiffness: 300, damping: 26 } },
};

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

const MobileMenu = ({ open, setOpen, activeSection }) => {
  const panelRef = useRef(null);

  // Lock body scroll — also cleans up if component unmounts while open
  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  // Focus trap — keep Tab/Shift+Tab inside the dialog while open
  useEffect(() => {
    if (!open) return;

    const panel = panelRef.current;
    if (!panel) return;

    // Move initial focus into the panel
    const firstFocusable = panel.querySelectorAll(FOCUSABLE)[0];
    firstFocusable?.focus();

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false);
        return;
      }

      if (e.key !== 'Tab') return;

      const focusable = Array.from(panel.querySelectorAll(FOCUSABLE));
      if (focusable.length === 0) return;

      const first = focusable[0];
      const last  = focusable[focusable.length - 1];

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [open, setOpen]);

  const handleLink = (id) => {
    setOpen(false);
    // Delay scroll until after menu close animation starts
    setTimeout(() => scrollToSection(id), 80);
  };

  return (
    <AnimatePresence>
      {open && (
        <>
          {/* Backdrop */}
          <motion.div
            key="overlay"
            variants={overlayVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
            transition={{ duration: 0.22 }}
            aria-hidden="true"
            onClick={() => setOpen(false)}
            className="fixed inset-0 z-[998] bg-slate-900/30 backdrop-blur-sm lg:hidden"
          />

          {/* Panel */}
          <motion.div
            key="panel"
            ref={panelRef}
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile navigation menu"
            variants={panelVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className={[
              'fixed left-4 right-4 top-[94px] z-[999] lg:hidden',
              'rounded-[24px] p-6',
              'bg-white/90 dark:bg-slate-900/92',
              'border border-white/70 dark:border-slate-700/60',
              'backdrop-blur-2xl',
              'shadow-[0_24px_64px_rgba(15,23,42,0.14)] dark:shadow-[0_24px_64px_rgba(0,0,0,0.55)]',
            ].join(' ')}
          >
            <nav aria-label="Mobile navigation">
              <motion.ul
                variants={listVariants}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-1"
                role="list"
              >
                {navigationLinks.map((item) => {
                  const isActive = activeSection === item.id;
                  return (
                    <motion.li key={item.id} variants={itemVariants}>
                      <button
                        onClick={() => handleLink(item.id)}
                        aria-label={`Navigate to ${item.label}`}
                        aria-current={isActive ? 'page' : undefined}
                        className={[
                          'w-full flex items-center justify-between',
                          'px-4 py-3 rounded-xl text-[15px] font-medium',
                          'transition-colors duration-150',
                          isActive
                            ? 'bg-gradient-to-r from-violet-50 to-pink-50 dark:from-violet-950/50 dark:to-pink-950/40 text-violet-700 dark:text-violet-300'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100/80 dark:hover:bg-slate-800/60',
                        ].join(' ')}
                      >
                        <span>{item.label}</span>
                        {isActive && (
                          <span
                            aria-hidden="true"
                            className="h-1.5 w-1.5 rounded-full bg-gradient-to-r from-violet-600 to-pink-500"
                          />
                        )}
                      </button>
                    </motion.li>
                  );
                })}
              </motion.ul>
            </nav>

            {/* Bottom CTA */}
            <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800">
              <a
                href="/Mehala Ramachandran .pdf"
                download
                rel="noopener noreferrer"
                aria-label="Download Resume PDF"
                onClick={() => setOpen(false)}
                className="btn-primary w-full justify-center text-sm"
              >
                Download Resume
              </a>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default MobileMenu;
