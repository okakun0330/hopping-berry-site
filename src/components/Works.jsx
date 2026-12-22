import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion';
import { createPortal } from 'react-dom';
import Reveal from './Reveal.jsx';
import { TIMELINE } from './timeline.js';

const PHOTOS = [
  { src: '/assets/perf-alplaza.jpg', alt: 'AL.PLAZAでのステージの様子', caption: '商業施設ステージ出演' },
  { src: '/assets/perf-mascot.jpg', alt: 'ゆるキャラとのステージの様子', caption: '地域イベント出演' },
  { src: '/assets/stage-soba.jpg', alt: '今庄そばまつりでのステージの様子', caption: '今庄そばまつり出演' },
  { src: '/assets/stage-night.jpg', alt: '夜のステージの様子', caption: 'ステージ出演' },
  { src: '/assets/perf-thankyou.jpg', alt: '保育園の子どもたちからの手紙', caption: '保育園訪問' },
];

export default function Works() {
  const line = useRef(null);
  const { scrollYProgress } = useScroll({ target: line, offset: ['start 75%', 'end 60%'] });
  const grow = useSpring(scrollYProgress, { stiffness: 120, damping: 28 });
  const [open, setOpen] = useState(null);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => e.key === 'Escape' && setOpen(null);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <section className="section" id="works">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Live &amp; Works</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>出演実績</Reveal>

        <div className="timeline" ref={line}>
          <motion.i className="timeline-line" style={{ scaleY: grow }} aria-hidden="true" />
          {TIMELINE.map((row, i) => (
            <Reveal as="div" className="timeline-row" key={row.year} delay={i * 0.08}>
              <div className="timeline-year">{row.year}<span>年</span></div>
              <ul className="timeline-list">
                {row.items.map((it, n) => (
                  <motion.li
                    key={it}
                    initial={{ opacity: 0, x: -14 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: n * 0.07, duration: 0.45 }}
                  >
                    {it}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>

        <div className="work-photos">
          {PHOTOS.map((p, i) => (
            <Reveal
              as="figure"
              key={p.src}
              delay={i * 0.08}
              whileHover={{ y: -6, boxShadow: '0 24px 48px -18px rgba(107,47,160,.35)' }}
            >
              <button type="button" className="photo-open" onClick={() => setOpen(p)} aria-label={`${p.caption}の写真を大きく見る`}>
                <img src={p.src} alt={p.alt} />
              </button>
              <figcaption>{p.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>

      {createPortal(
        <AnimatePresence>
          {open && (
            <motion.div
              className="lightbox" role="dialog" aria-modal="true" aria-label={open.caption}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              onClick={() => setOpen(null)}
            >
              <motion.img
                src={open.src} alt={open.alt}
                initial={{ scale: 0.85 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }}
                transition={{ type: 'spring', stiffness: 260, damping: 24 }}
              />
              <button type="button" autoFocus>閉じる</button>
            </motion.div>
          )}
        </AnimatePresence>,
        document.body,
      )}
    </section>
  );
}
