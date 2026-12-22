import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Reveal from './Reveal.jsx';

const MEMBERS = [
  {
    photo: '/assets/seika.png',
    alt: 'SEIKA(フクイノセイカ)',
    name: 'SEIKA',
    kana: '(フクイノセイカ)',
    color: 'pink',
    path: ['3歳からピアノ', '高校から声楽', 'お茶の水女子大学 音楽表現コースへ', 'コンクールで受賞'],
    bio: '3歳よりピアノ、高校から声楽を始める。お茶の水女子大学 文教育学部 芸術表現行動学科 音楽表現コースに入学。第66回福井県音楽コンクールにて教育委員会賞、第1回さかい九頭龍音楽コンクールにて金賞を受賞。YouTubeでの動画配信のほか、単独コンサートの開催や各種イベントへの出演、ボイストレーナーとしての指導やモデル活動等幅広く活動している。',
  },
  {
    photo: '/assets/okakun.png',
    alt: 'OKAKUN(おかくん)',
    name: 'OKAKUN',
    kana: '(おかくん)',
    color: 'blue',
    path: ['小学校から合唱（全国大会第2位）', '高校でミュージカル・弾き語り', '海上自衛隊で2年間', '福井へ。ステージやSNSで活動'],
    bio: '福井市出身。小学校から合唱を始め、全国大会で第2位の実績を持つ。高校ではミュージカルや弾き語りにも挑戦し、表現の幅を広げた。高校卒業後は海上自衛隊に入隊し、佐世保を拠点に2年間任務に従事。規律と責任感を身につけた後、故郷・福井へ。帰郷後は福井初のショートドラマ事業をはじめ、様々な事業立ち上げに挑戦。イベントMCやCM出演、モデルなど多岐にわたる活動を展開しながら、SNS発信を通じてジャンルを超えた活躍の場を広げている。',
  },
];

function Story({ member }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <ol className={`path ${member.color}`}>
        {member.path.map((step, i) => (
          <motion.li
            key={step}
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.18, duration: 0.45 }}
          >
            {step}
          </motion.li>
        ))}
      </ol>
      <button type="button" className="more" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        {open ? '閉じる' : 'プロフィールをくわしく読む'}
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className="more-body"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
          >
            <p className="member-bio">{member.bio}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

export default function Members() {
  return (
    <section className="section section-alt" id="members">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Member Profile</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>メンバープロフィール</Reveal>

        <div className="member-grid">
          {MEMBERS.map((m, i) => (
            <Reveal
              as="article"
              key={m.name}
              className="member-card"
              delay={i * 0.1}
              whileHover={{ y: -6, boxShadow: '0 24px 48px -18px rgba(107,47,160,.35)' }}
            >
              <div className="member-photo"><img src={m.photo} alt={m.alt} /></div>
              <div className="member-body">
                <p className={`member-name ${m.color}`}>{m.name}<span>{m.kana}</span></p>
                <Story member={m} />
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
