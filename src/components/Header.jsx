import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const NAV_LINKS = [
  { href: '#about', label: 'About' },
  { href: '#members', label: 'Member' },
  { href: '#works', label: '出演実績' },
  { href: '#voice', label: 'お客様の声' },
  { href: '#scenes', label: '対応シーン' },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  const [active, setActive] = useState('');

  useEffect(() => {
    const io = new IntersectionObserver(
      (list) => list.forEach((e) => e.isIntersecting && setActive(`#${e.target.id}`)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    document.querySelectorAll('main section[id]').forEach((s) => io.observe(s));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // lock body scroll while the mobile drawer is open
  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  const close = () => setIsOpen(false);

  return (
    <>
      <header
        className="site-header"
        id="header"
        style={{ boxShadow: scrolled ? '0 8px 24px -12px rgba(107,47,160,.25)' : 'none' }}
      >
        <div className="wrap header-inner">
          <a href="#top" className="brand">
            <img src="/assets/logo.png" alt="Hopping Berry" className="brand-logo" />
          </a>
          <nav className="main-nav">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} aria-current={active === l.href ? 'true' : undefined}>
                {l.label}
                {active === l.href && <motion.span layoutId="nav-line" className="nav-line" />}
              </a>
            ))}
            <a href="#contact" className="nav-cta">お問い合わせ</a>
          </nav>
          <motion.button
            className={`hamburger${isOpen ? ' open' : ''}`}
            aria-label="メニューを開く"
            aria-expanded={isOpen}
            onClick={() => setIsOpen((v) => !v)}
            whileTap={{ scale: 0.9 }}
          >
            <span></span><span></span><span></span>
          </motion.button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && [
          <motion.div
            key="overlay"
            className="mobile-overlay"
            onClick={close}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          />,
          <motion.nav
            key="drawer"
            className="mobile-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
          >
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} onClick={close}>{l.label}</a>
            ))}
            <a href="#contact" className="nav-cta" onClick={close}>お問い合わせ</a>
          </motion.nav>,
        ]}
      </AnimatePresence>
    </>
  );
}
