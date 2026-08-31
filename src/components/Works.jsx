import Reveal from './Reveal.jsx';

const TIMELINE = [
  {
    year: '2024',
    items: [
      '坂井市内カフェにて2ヶ月に一度ディナーショー開催',
      'さかいキッズワンダーランド出演',
      'テーマパークダンスグループDDDダンスショーコラボ出演',
    ],
  },
  {
    year: '2025',
    items: [
      '坂井市内カフェにて2ヶ月に一度ディナーショー開催',
      '2025さかい防災フェスティバル出演',
      '福井大学サークルふくみん主催イベント出演',
      '保育園訪問',
      '2025さかい防災フェスティバル in 福井空港出演、テーマソング担当',
    ],
  },
  {
    year: '2026',
    items: [
      'hometown live出演',
      '保育園訪問',
      'きょんフェス出演',
      '今庄そばまつり出演',
    ],
  },
];

const PHOTOS = [
  { src: '/assets/perf-alplaza.jpg', alt: 'AL.PLAZAでのステージの様子', caption: '商業施設ステージ出演' },
  { src: '/assets/perf-mascot.jpg', alt: 'ゆるキャラとのステージの様子', caption: '地域イベント出演' },
  { src: '/assets/perf-thankyou.jpg', alt: '保育園の子どもたちからの手紙', caption: '保育園訪問' },
];

export default function Works() {
  return (
    <section className="section" id="works">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Live &amp; Works</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>出演実績</Reveal>

        <div className="timeline">
          {TIMELINE.map((row, i) => (
            <Reveal as="div" className="timeline-row" key={row.year} delay={i * 0.08}>
              <div className="timeline-year">{row.year}<span>年</span></div>
              <ul className="timeline-list">
                {row.items.map((it) => <li key={it}>{it}</li>)}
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
              <img src={p.src} alt={p.alt} />
              <figcaption>{p.caption}</figcaption>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
