import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'framer-motion';

export default function Count({ to }) {
  const ref = useRef(null);
  const seen = useInView(ref, { once: true });
  const still = useReducedMotion();
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!seen || still) return undefined;
    const run = animate(0, to, { duration: 1.4, ease: 'easeOut', onUpdate: (v) => setValue(Math.round(v)) });
    return () => run.stop();
  }, [seen, still, to]);
  return <span ref={ref} className="count">{still ? to : value}</span>;
}
