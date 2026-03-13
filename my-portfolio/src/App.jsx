// src/App.jsx
import StarField from "./components/StarField";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Education from "./components/Education";
import Contact from "./components/Contact";


export default function App() {
  return (
    <StarField>
      {/* StarField wraps everything — canvas is fixed behind all content */}
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Skills />
        <Projects />
        <Education />
        <Contact />
      </div>
     
    </StarField>
  );
}