import { motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Phrase from './Phrase.jsx';
import Count from './Count.jsx';
import { TIMELINE } from './timeline.js';

const STATS = [
  { value: 2024, unit: '年11月', label: '結成' },
  { value: 2, unit: '人', label: '男女ユニット' },
  { value: 5, unit: '分〜', label: 'セット時間' },
];

export default function Numbers() {
  const years = [...TIMELINE].reverse();
  const max = Math.max(...years.map((y) => y.items.length));
  return (
    <section className="section" id="numbers">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Numbers</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}><Phrase>数字で見る|Hopping Berry</Phrase></Reveal>

        <div className="stat-grid">
          {STATS.map((s, i) => (
            <Reveal as="div" className="stat" key={s.label} delay={i * 0.12}>
              <p><Count to={s.value} /><small>{s.unit}</small></p>
              <span>{s.label}</span>
            </Reveal>
          ))}
        </div>

        <Reveal as="div" className="chart">
          <h3>掲載している活動の数</h3>
          <div className="columns">
            {years.map((y, i) => (
              <div className="column" key={y.year}>
                <b><Count to={y.items.length} />件</b>
                <div className="column-track">
                  <motion.div
                    className="column-bar"
                    style={{ height: `${(y.items.length / max) * 100}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ type: 'spring', stiffness: 90, damping: 14, delay: 0.2 + i * 0.2 }}
                  />
                </div>
                <span>{y.year}年</span>
              </div>
            ))}
          </div>
          <p className="chart-note">2024年は11月の結成からの分です。</p>
        </Reveal>
      </div>
    </section>
  );
}
