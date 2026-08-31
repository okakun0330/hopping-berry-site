import { motion } from 'framer-motion';

const floatAnim = (delay) => ({
  animate: { y: [0, -16, 0], rotate: [0, 8, 0] },
  transition: { duration: 9, repeat: Infinity, ease: 'easeInOut', delay },
});

export default function BgDecor() {
  return (
    <div className="bg-decor" aria-hidden="true">
      <motion.span className="star s1" {...floatAnim(0)}>&#10022;</motion.span>
      <motion.span className="star s2" {...floatAnim(2)}>&#10022;</motion.span>
      <motion.span className="star s3" {...floatAnim(4)}>&#9734;</motion.span>
      <motion.span className="note n1" {...floatAnim(1)}>&#9834;</motion.span>
      <motion.span className="note n2" {...floatAnim(3)}>&#9835;</motion.span>
      <motion.span className="moon" {...floatAnim(0.5)}>&#9790;</motion.span>
    </div>
  );
}
