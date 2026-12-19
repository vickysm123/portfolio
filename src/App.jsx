import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";
import CallButton from "./components/CallButton";
function App() {
  return(
    <div>
     <Navbar />
     <Hero />
     <About />
     <Skills />
     <Projects />
     <Experience />
     <Contact />
     <ScrollToTop />
     <CallButton />
     <Footer />
    </div>
  )
}

export default App;
