/** Japanese text that only wraps at "|" (works on iPhone Safari too) */
export default function Phrase({ children }) {
  return children.split('|').map((part, i) => <span className="nb" key={i}>{part}</span>);
}
