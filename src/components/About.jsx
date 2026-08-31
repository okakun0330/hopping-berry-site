import Reveal from './Reveal.jsx';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">About</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}>Hopping Berryとは</Reveal>
        <Reveal as="p" className="lead-text" delay={0.1}>
          2024年11月に結成。フクイノセイカ、おかくんによる男女音楽ユニット。<br />
          「音楽をもっと身近に、気軽に楽しんでほしい。」という想いのもと、地元福井県を中心に活動しています。<br className="pc-only" />
          どんなイベントでも、どんな場所でも、きてくださった方々に楽しんでいただき、笑顔と元気をお届けすることをモットーに、<br className="pc-only" />
          地域イベント・ディナーショー・コンサートコラボ出演・保育園訪問など、様々な場所で演奏を行ってきました。
        </Reveal>

        <Reveal as="h3" className="sub-title">活動理念</Reveal>
        <div className="philosophy-grid">
          <Reveal as="div" className="philosophy-card">
            <h4>音楽を身近に</h4>
            <p>クラシック・J-pop・昭和歌謡・童謡・オリジナル曲など、ジャンルの垣根を超えて楽しめるステージに。</p>
          </Reveal>
          <Reveal as="div" className="philosophy-card" delay={0.1}>
            <h4>柔軟性・対応力</h4>
            <p>小さなお子様向け、ファミリー向け、大人向けなど、来場者層に合わせて構成します。</p>
          </Reveal>
          <Reveal as="div" className="philosophy-card wide" delay={0.2}>
            <h4>来た人を必ず笑顔に、元気を届ける</h4>
            <p>歌だけでなく、MCや掛け声、手拍子など、会場のみなさまも参加できるようなステージで会場全体をあたたかく盛り上げます。聴いた後に「楽しかった、明日もがんばろう！」と思っていただける時間を目指しています。</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
