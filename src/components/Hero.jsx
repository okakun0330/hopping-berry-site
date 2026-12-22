import { motion, useScroll, useTransform } from 'framer-motion';

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12, delayChildren: 0.15 } },
};
const item = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } },
};

export default function Hero() {
  const { scrollY } = useScroll();
  const lift = useTransform(scrollY, [0, 600], [0, -90]);
  const fade = useTransform(scrollY, [0, 520], [1, 0.25]);
  return (
    <section className="hero" id="hero">
      <div className="hero-sparkle" aria-hidden="true"></div>
      <motion.div className="hero-shift" style={{ y: lift, opacity: fade }}><motion.div className="wrap hero-inner" variants={container} initial="hidden" animate="show">
        <motion.p className="hero-eyebrow" variants={item}>音楽で彩る、特別なひととき</motion.p>
        <motion.img src="/assets/logo.png" alt="Hopping Berry" className="hero-logo" variants={item} />
        <motion.p className="hero-lead" variants={item}>
          福井県を中心に活動する<br className="sp-only" />男女音楽ユニット
        </motion.p>
        <motion.div className="hero-cta-group" variants={item}>
          <motion.a
            href="#contact"
            className="btn btn-primary"
            whileHover={{ y: -3, boxShadow: '0 18px 30px -12px rgba(107,47,160,.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            出演のご相談・お問い合わせ
          </motion.a>
          <motion.a
            href="#about"
            className="btn btn-ghost"
            whileHover={{ y: -3, boxShadow: '0 18px 30px -12px rgba(107,47,160,.4)' }}
            whileTap={{ scale: 0.97 }}
          >
            ユニットについて見る
          </motion.a>
        </motion.div>
        <motion.div className="eq" variants={item} aria-hidden="true">
          {[0.9, 0.5, 1.2, 0.7, 1, 0.6, 1.1, 0.8, 0.95].map((d, i) => (
            <motion.i
              key={i}
              animate={{ scaleY: [0.25, 1, 0.25] }}
              transition={{ duration: d, repeat: Infinity, ease: 'easeInOut' }}
            />
          ))}
        </motion.div>
      </motion.div></motion.div>

      <motion.img
        src="/assets/hero-duo.png"
        alt="Hopping Berry メンバー"
        className="hero-figure hero-figure-right"
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      />
      <motion.img
        src="/assets/hero-duo-casual.png"
        alt="Hopping Berry メンバー"
        className="hero-figure hero-figure-left"
        initial={{ opacity: 0, x: -40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
      />

      <a href="#about" className="scroll-cue" aria-hidden="true"><span></span></a>
    </section>
  );
}
