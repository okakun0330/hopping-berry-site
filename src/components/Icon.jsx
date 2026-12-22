import { motion } from 'framer-motion';

const PATHS = {
  music: ['M9 18V5l11-2v13', 'M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z', 'M17 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z'],
  clock: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M12 7v5l3.5 2'],
  yen: ['M6 4l6 8 6-8', 'M12 12v8', 'M7.5 13h9', 'M7.5 16.5h9'],
  mic: ['M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0z', 'M5 11a7 7 0 0 0 14 0', 'M12 18v3'],
  smile: ['M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z', 'M8 14c2 3 6 3 8 0', 'M9 9.5h.01', 'M15 9.5h.01'],
  star: ['M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6-5.3-3-5.3 3 1.2-6-4.5-4.1 6-.7z'],
  people: ['M9 11a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z', 'M2.5 20c0-4 3-6 6.5-6s6.5 2 6.5 6', 'M16 4.5a3.5 3.5 0 0 1 0 6.5', 'M18 14.5c2.2.7 3.5 2.6 3.5 5.5'],
  flag: ['M5 21V4', 'M5 4h13l-3 4.5 3 4.5H5'],
  shop: ['M4 10v10h16V10', 'M3 10l2-6h14l2 6z', 'M9 20v-6h6v6'],
  school: ['M3 21h18', 'M5 21V9l7-5 7 5v12', 'M10 21v-5h4v5', 'M12 11h.01'],
  camera: ['M5 4h14a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1z', 'M12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8z', 'M16.8 7.2h.01'],
  mail: ['M3 6h18v12H3z', 'M3 7l9 7 9-7'],
};

/** line icon that draws itself when scrolled into view */
export default function Icon({ name, size = 24 }) {
  return (
    <motion.svg
      width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
      initial="off" whileInView="on" viewport={{ once: true }}
      transition={{ staggerChildren: 0.15, delayChildren: 0.2 }}
    >
      {PATHS[name].map((d) => (
        <motion.path
          key={d} d={d}
          variants={{ off: { pathLength: 0, opacity: 0 }, on: { pathLength: 1, opacity: 1 } }}
          transition={{ duration: 0.8, ease: 'easeInOut' }}
        />
      ))}
    </motion.svg>
  );
}
