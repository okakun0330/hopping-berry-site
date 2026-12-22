import { motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Phrase from './Phrase.jsx';
import Icon from './Icon.jsx';

const GENRES = ['クラシック', 'J-pop', '昭和歌謡', '童謡', 'オリジナル曲'];
const AUDIENCE = [
  { label: 'お子様', icon: 'smile' },
  { label: 'ファミリー', icon: 'people' },
  { label: '大人', icon: 'mic' },
  { label: 'シニア', icon: 'star' },
];

const pop = {
  off: { opacity: 0, scale: 0.4 },
  on: { opacity: 1, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 15 } },
};
const group = { initial: 'off', whileInView: 'on', viewport: { once: true }, transition: { staggerChildren: 0.14 } };

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">About</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>Hopping Berryとは</Reveal>
        <Reveal as="p" className="lead-text" delay={0.1}>
          <Phrase>2024年11月に結成。|フクイノセイカ、|おかくんによる|男女音楽ユニット。</Phrase><br />
          <Phrase>「音楽をもっと身近に、|気軽に楽しんで|ほしい。」という|想いのもと、|地元福井県を中心に|活動しています。</Phrase><br className="pc-only" />
          <Phrase>どんなイベントでも、|どんな場所でも、|きてくださった方々に|楽しんでいただき、|笑顔と元気を|お届けすることを|モットーに、</Phrase><br className="pc-only" />
          <Phrase>地域イベント・|ディナーショー・|コンサートコラボ出演・|保育園訪問など、|様々な場所で|演奏を行ってきました。</Phrase>
        </Reveal>

        <Reveal as="h3" className="sub-title">活動理念</Reveal>
        <div className="philosophy-grid">
          <Reveal as="div" className="philosophy-card">
            <h4>音楽を身近に</h4>
            <motion.ul className="genre-chips" {...group}>
              {GENRES.map((g) => <motion.li key={g} variants={pop}>{g}</motion.li>)}
            </motion.ul>
            <p><Phrase>ジャンルの垣根を超えて|楽しめるステージに。</Phrase></p>
          </Reveal>
          <Reveal as="div" className="philosophy-card" delay={0.1}>
            <h4>柔軟性・対応力</h4>
            <div className="audience">
              <motion.i
                className="audience-line" aria-hidden="true"
                initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }}
                transition={{ duration: 1, ease: 'easeInOut' }}
              />
              <motion.ul {...group}>
                {AUDIENCE.map((a) => (
                  <motion.li key={a.label} variants={pop}>
                    <span><Icon name={a.icon} size={22} /></span>{a.label}
                  </motion.li>
                ))}
              </motion.ul>
            </div>
            <p><Phrase>来場者層に合わせて|構成します。</Phrase></p>
          </Reveal>
          <Reveal as="div" className="philosophy-card wide" delay={0.2}>
            <h4><Phrase>来た人を必ず笑顔に、|元気を届ける</Phrase></h4>
            <p>歌だけでなく、MCや掛け声、手拍子など、会場のみなさまも参加できるようなステージで会場全体をあたたかく盛り上げます。聴いた後に「楽しかった、明日もがんばろう！」と思っていただける時間を目指しています。</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
