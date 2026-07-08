import { useRef } from 'react';
import { useInView } from 'react-intersection-observer';
import { useCountUp } from 'react-countup';

/**
 * Why useCountUp instead of <CountUp /> component:
 *
 * react-countup@6.x ESM build has a double-wrapped default export.
 * Vite resolves `import CountUp from 'react-countup'` as the module
 * namespace object { default: fn, useCountUp: fn } instead of the
 * function itself — React throws "Element type is invalid: got object".
 *
 * useCountUp is a named export, resolves correctly every time, and
 * gives us full control over the trigger via react-intersection-observer.
 */
const CounterCard = ({ value, suffix = '', label }) => {
  const countUpRef = useRef(null);

  const { ref: inViewRef, inView } = useInView({
    triggerOnce: true,
    threshold: 0.4,
  });

  const { start } = useCountUp({
    ref: countUpRef,
    start: 0,
    end: value,
    duration: 2.5,
    separator: ',',
    startOnMount: false,
  });

  // Start counting when the card scrolls into view
  if (inView) start();

  // Merge both refs onto the same element
  const setRefs = (node) => {
    countUpRef.current = node;
    inViewRef(node);
  };

  return (
    <div className="premium-card text-center">
      <h3 className="gradient-text text-4xl font-bold">
        <span ref={setRefs} />
        {suffix}
      </h3>
      <p className="mt-2 text-sm text-[var(--color-muted)]">{label}</p>
    </div>
  );
};

export default CounterCard;
