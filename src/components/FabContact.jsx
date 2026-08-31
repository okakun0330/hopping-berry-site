import { motion } from 'framer-motion';

export default function FabContact() {
  return (
    <motion.a
      href="#contact"
      className="fab-contact"
      aria-label="お問い合わせ"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5, delay: 1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ scale: 1.06 }}
      whileTap={{ scale: 0.94 }}
    >
      お問い合わせ
    </motion.a>
  );
}
