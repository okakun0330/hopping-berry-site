import { motion } from 'framer-motion';

const FOOTER_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#members', label: 'Member' },
  { href: '#works', label: '出演実績' },
  { href: '#contact', label: 'お問い合わせ' },
];

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-photo">
        <img src="/assets/footer-crowd.jpg" alt="イベントに集まったお客様との記念写真" />
        <div className="footer-overlay"></div>
      </div>
      <motion.div
        className="footer-content"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.4 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <img src="/assets/logo.png" alt="Hopping Berry" className="footer-logo" />
        <nav className="footer-nav">
          {FOOTER_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </nav>
        <p className="footer-copy">&copy; 2026 Hopping Berry</p>
      </motion.div>
    </footer>
  );
}
