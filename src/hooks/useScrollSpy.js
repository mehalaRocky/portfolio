import { useEffect, useRef, useState } from 'react';

// Synced with --navbar-height in globals.css
// pill (72px) + top padding (16px) + buffer (6px)
const NAVBAR_PX = 94;

// The viewport "trigger line" — the horizontal band at which we decide
// which section is active. Using 40% from the top (below the navbar,
// above the true centre) means a section activates when its heading has
// clearly entered the reading area, not just peeked in from the bottom.
const TRIGGER_RATIO = 0.4;

const useScrollSpy = (sectionIds) => {
  const [activeSection, setActiveSection] = useState(sectionIds[0] ?? 'home');
  const idsKey      = sectionIds.join(',');
  const rafRef      = useRef(null);
  const prevActive  = useRef(sectionIds[0] ?? 'home');

  useEffect(() => {
    const ids = idsKey.split(',');

    // Returns the section id whose top edge is closest above the trigger line
    // without going below it — i.e. the "deepest section the user has scrolled
    // past". This is always deterministic: exactly one section wins.
    const getActive = () => {
      const triggerY = window.scrollY + NAVBAR_PX + window.innerHeight * TRIGGER_RATIO;

      // Walk backwards so the last section that qualifies wins
      // (handles cases where two sections start within the same trigger band)
      let winner = ids[0];

      for (const id of ids) {
        const el = document.getElementById(id);
        if (!el) continue;
        if (el.offsetTop <= triggerY) {
          winner = id;
        }
      }

      return winner;
    };

    const onScroll = () => {
      // Throttle to one calculation per animation frame
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        rafRef.current = null;

        const next = getActive();
        if (next !== prevActive.current) {
          prevActive.current = next;
          setActiveSection(next);
        }
      });
    };

    // Set correct active section immediately on mount (handles page refresh
    // mid-scroll and browser scroll-restoration)
    const initial = getActive();
    prevActive.current = initial;
    setActiveSection(initial);

    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [idsKey]);

  return activeSection;
};

export default useScrollSpy;
