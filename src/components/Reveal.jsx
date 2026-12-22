import { motion } from 'framer-motion';

/**
 * Scroll-reveal wrapper (framer-motion). Replaces the old
 * IntersectionObserver + .reveal CSS class approach.
 *
 * `as` accepts a plain tag name ('div', 'p', 'h2', 'article', ...).
 * `whileHover` / `whileTap` are optional extra interactions layered
 * on top of the reveal animation without clobbering its transition.
 */
export default function Reveal({
  as = 'div',
  className = '',
  delay = 0,
  y = 28,
  once = true,
  amount = 0.15,
  whileHover,
  whileTap,
  children,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div;
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
      whileHover={whileHover}
      whileTap={whileTap}
      onViewportEnter={(entry) => entry?.target.classList.add('in')}
      {...rest}
    >
      {children}
    </Comp>
  );
}
