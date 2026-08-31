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
  return (
    <>
      <BgDecor />
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Members />
        <Works />
        <Voice />
        <Scenes />
        <Contact />
      </main>
      <Footer />
      <FabContact />
    </>
  );
}
