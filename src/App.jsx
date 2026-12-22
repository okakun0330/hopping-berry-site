import { MotionConfig, motion, useScroll, useSpring } from 'framer-motion';
import Marquee from './components/Marquee.jsx';
import Numbers from './components/Numbers.jsx';
import BgDecor from './components/BgDecor.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import About from './components/About.jsx';
import Members from './components/Members.jsx';
import Works from './components/Works.jsx';
import Voice from './components/Voice.jsx';
import Scenes from './components/Scenes.jsx';
import Contact from './components/Contact.jsx';
import Footer from './components/Footer.jsx';
import FabContact from './components/FabContact.jsx';

export default function App() {
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30 });
  return (
    <MotionConfig reducedMotion="user">
      <motion.div className="progress" style={{ scaleX: progress }} aria-hidden="true" />
      <BgDecor />
      <Header />
      <main id="top">
        <Hero />
        <Marquee />
        <About />
        <Numbers />
        <Members />
        <Works />
        <Voice />
        <Scenes />
        <Contact />
      </main>
      <Footer />
      <FabContact />
    </MotionConfig>
  );
}
