import Reveal from './Reveal.jsx';
import Phrase from './Phrase.jsx';
import Icon from './Icon.jsx';

const STYLE_ITEMS = [
  { icon: 'music', color: 'icon-pink', title: '演奏スタイル', text: '音源使用 or 生歌 バンド対応可能' },
  { icon: 'clock', color: 'icon-red', title: 'セット時間', text: '5分〜OK' },
  { icon: 'yen', color: 'icon-blue', title: '料金', text: '40,000円〜　内容により応相談' },
];

export default function Contact() {
  return (
    <section className="section section-alt" id="contact">
      <div className="wrap">
        <Reveal as="p" className="eyebrow">Style &amp; Contact</Reveal>
        <Reveal as="h2" className="section-title" delay={0.05}><Phrase>出演スタイル・|お問い合わせ</Phrase></Reveal>

        <div className="style-contact-grid">
          <Reveal as="div" className="style-box">
            <h3>出演スタイル・内容</h3>
            <ul className="style-list">
              {STYLE_ITEMS.map((s) => (
                <li key={s.title}>
                  <span className={`charm-icon ${s.color}`}><Icon name={s.icon} /></span>
                  <div><strong>{s.title}</strong><p>{s.text}</p></div>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal as="div" className="contact-box" delay={0.1}>
            <h3>お問い合わせ</h3>
            <Reveal
              as="a"
              className="contact-link"
              href="https://www.instagram.com/hopiberry_fukui/"
              target="_blank"
              rel="noopener"
              whileHover={{ y: -2, boxShadow: '0 10px 18px -8px rgba(107,47,160,.3)' }}
              y={0}
            >
              <span className="contact-icon"><Icon name="camera" /></span>
              <span><strong>Instagram</strong><br />@hopiberry_fukui</span>
            </Reveal>
            <Reveal
              as="a"
              className="contact-link"
              href="mailto:fukuinoseika@gmail.com"
              whileHover={{ y: -2, boxShadow: '0 10px 18px -8px rgba(107,47,160,.3)' }}
              y={0}
            >
              <span className="contact-icon"><Icon name="mail" /></span>
              <span><strong>メール</strong><br />fukuinoseika@gmail.com</span>
            </Reveal>
            <p className="contact-note">出演依頼・ご相談は DM またはメールで承ります。<br />ぜひお気軽にお問い合わせください♪</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
