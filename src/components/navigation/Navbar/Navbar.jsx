import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { motion, useScroll, AnimatePresence } from 'framer-motion';

import Logo        from './Logo';
import NavLinks    from './NavLinks';
import ThemeToggle from '../../ui/ThemeToggle/ThemeToggle';
import MobileMenu  from '../MobileMenu/MobileMenu';
import useScrollSpy from '../../../hooks/useScrollSpy';

const SECTIONS = [
  'home', 'about', 'skills', 'services',
  'experience', 'projects', 'blog', 'contact',
];

const Navbar = () => {
  const [open, setOpen]         = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const activeSection           = useScrollSpy(SECTIONS);
  const { scrollY }             = useScroll();

  // scrollY is a stable MotionValue — listed in deps to satisfy exhaustive-deps
  useEffect(() => {
    const unsub = scrollY.on('change', (v) => setScrolled(v > 50));
    return unsub;
  }, [scrollY]);

  // Close mobile menu on resize to desktop
  useEffect(() => {
    const onResize = () => { if (window.innerWidth >= 1024) setOpen(false); };
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ type: 'spring', stiffness: 280, damping: 26, delay: 0.1 }}
        className="fixed left-0 top-0 z-[1000] w-full pointer-events-none"
      >
        <div className="px-4 pt-4 sm:px-6">
          <div className="mx-auto max-w-[95vw] xl:max-w-[1320px]">

            {/* ── Pill ─────────────────────────────────────────── */}
            <div
              className={[
                'navbar-pill pointer-events-auto relative',
                'flex h-[72px] items-center justify-between',
                'rounded-full px-6 sm:px-8',
                scrolled ? 'is-scrolled' : '',
              ].join(' ')}
            >

              {/* Logo */}
              <Logo />

              {/* Desktop nav — centered absolutely so logo+actions can be edge-aligned */}
              <nav
                aria-label="Main navigation"
                className="absolute left-1/2 hidden -translate-x-1/2 lg:block"
              >
                <NavLinks activeSection={activeSection} />
              </nav>

              {/* Desktop right actions */}
              <div className="hidden items-center gap-2 lg:flex">
                <ThemeToggle />

                <motion.a
                  href="/Mehala Ramachandran .pdf"
                  download
                  rel="noopener noreferrer"
                  aria-label="Download Resume PDF"
                  whileHover={{ y: -2 }}
                  whileTap={{ scale: 0.96 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 22 }}
                  className="btn-nav"
                >
                  Resume
                </motion.a>
              </div>

              {/* Mobile hamburger */}
              <motion.button
                whileTap={{ scale: 0.88 }}
                onClick={() => setOpen((prev) => !prev)}
                className="lg:hidden flex h-10 w-10 items-center justify-center rounded-full glass text-slate-700 dark:text-slate-200 hover:text-violet-600 dark:hover:text-violet-400 transition-colors duration-200"
                aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={open}
                aria-controls="mobile-menu"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {open ? (
                    <motion.span
                      key="x"
                      initial={{ rotate: -90, opacity: 0 }}
                      animate={{ rotate: 0,   opacity: 1 }}
                      exit={{    rotate:  90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <X size={17} aria-hidden="true" focusable="false" />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="menu"
                      initial={{ rotate:  90, opacity: 0 }}
                      animate={{ rotate: 0,   opacity: 1 }}
                      exit={{    rotate: -90, opacity: 0 }}
                      transition={{ duration: 0.18 }}
                    >
                      <Menu size={17} aria-hidden="true" focusable="false" />
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

            </div>
            {/* ── /Pill ─────────────────────────────────────────── */}

          </div>
        </div>
      </motion.header>

      <MobileMenu open={open} setOpen={setOpen} activeSection={activeSection} />
    </>
  );
};

export default Navbar;
