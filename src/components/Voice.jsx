import { motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Phrase from './Phrase.jsx';
import Icon from './Icon.jsx';

const CHARMS = [
  { icon: 'mic', color: 'icon-pink', title: '本格派ボーカル', text: '合唱・声楽出身の確かな技術' },
  { icon: 'smile', color: 'icon-red', title: '豊かな表現力', text: 'ミュージカル対応の演技スキル' },
  { icon: 'star', color: 'icon-blue', title: '「魅せる」ステージ', text: 'ビジュアル・ステージング含めた演出' },
  { icon: 'people', color: 'icon-green', title: 'イベントに合わせた選曲', text: '子どもから大人まで楽しめる選曲が可能' },
];

const VOICES = [
  { cls: 'b1', text: '素敵な歌声で本当に魔法の世界に入ってる感覚になりました。', who: '20代女性' },
  { cls: 'b2', text: '心に響く歌声で、大人も子どもも夢中になっていました！', who: '30代男性' },
  { cls: 'b3', text: '子供達や会場がとても盛り上がって楽しさが倍増した！', who: '40代女性' },
];

export default function Voice() {
  return (
    <section className="section section-alt" id="voice">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Charm &amp; Voice</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}><Phrase>Hopping Berryの|魅力と|お客様の声</Phrase></Reveal>

        <div className="charm-voice-grid">
          <Reveal as="div" className="charm-box">
            <h3>Hopping Berryの魅力</h3>
            <ul className="charm-list">
              {CHARMS.map((c) => (
                <li key={c.title}>
                  <span className={`charm-icon ${c.color}`}><Icon name={c.icon} /></span>
                  <div><strong>{c.title}</strong><p>{c.text}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="voice-box" delay={0.1}>
            <h3>お客様の声</h3>
            {VOICES.map((v) => (
              <motion.div
                className={`bubble ${v.cls}`}
                key={v.cls}
                initial={{ opacity: 0, scale: 0.7, x: -20 }}
                whileInView={{ opacity: 1, scale: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.2 + VOICES.indexOf(v) * 0.3 }}
              >
                <p>{v.text}</p>
                <span>{v.who}</span>
              </motion.div>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  );
}
