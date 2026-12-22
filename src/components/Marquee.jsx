const ROWS = [
  { cls: 'pink', text: 'Hopping Berry ♪ Hopping Berry ♪ ' },
  { cls: 'aqua', text: 'FUKUI MUSIC UNIT ★ FUKUI MUSIC UNIT ★ ' },
];

/** decorative scrolling band; the same words are in the page as real text */
export default function Marquee() {
  return (
    <div className="marquee" aria-hidden="true">
      {ROWS.map((r) => (
        <div className={`marquee-row ${r.cls}`} key={r.cls}>
          <div className="marquee-track">
            <span>{r.text}</span>
            <span>{r.text}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
