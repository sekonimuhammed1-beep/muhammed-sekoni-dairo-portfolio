import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import About from "./components/About.jsx";
import Skills from "./components/Skills.jsx";
import Projects from "./components/Projects.jsx";
import Journey from "./components/Journey.jsx";
import Founder from "./components/Founder.jsx";
import Philosophy from "./components/Philosophy.jsx";
import Contact from "./components/Contact.jsx";
import Footer from "./components/Footer.jsx";
import BackToTop from "./components/BackToTop.jsx";
import { useTheme } from "./components/hooks.js";

export default function App() {
  const [theme, toggleTheme] = useTheme();
  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main id="main">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Founder />
        <Philosophy />
        <Contact />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
