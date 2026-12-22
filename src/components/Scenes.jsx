import { motion } from 'framer-motion';
import Reveal from './Reveal.jsx';
import Phrase from './Phrase.jsx';
import Icon from './Icon.jsx';

const SCENES = [
  { icon: 'flag', color: 'icon-red', title: '地域イベント・観光地', tags: ['お祭り', '観光スポット', '地域行事', '特別イベント'] },
  { icon: 'shop', color: 'icon-green', title: '商業施設 / キッズイベント', tags: ['ショッピングモール', 'キッズフェス', '保育園・幼稚園', '子供向けイベント'] },
  { icon: 'school', color: 'icon-blue', title: '老人ホーム / 学校行事 etc.', tags: ['老人ホーム', '学校行事', '企業イベント', 'パーティー'] },
];

export default function Scenes() {
  return (
    <section className="section" id="scenes">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Scene</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>対応可能なシーン</Reveal>

        <div className="scene-list">
          {SCENES.map((s, i) => (
            <Reveal
              as="div"
              className="scene-row"
              key={s.title}
              delay={i * 0.08}
              whileHover={{ x: 6 }}
            >
              <div className={`scene-icon ${s.color}`}><Icon name={s.icon} size={28} /></div>
              <div className="scene-body">
                <h4><Phrase>{s.title.replace(' / ', ' /\u00a0|')}</Phrase></h4>
                <div className="tag-group">
                  {s.tags.map((t, n) => (
                    <motion.span
                      key={t}
                      initial={{ opacity: 0, y: 10, scale: 0.8 }}
                      whileInView={{ opacity: 1, y: 0, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: 0.25 + n * 0.1 }}
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
