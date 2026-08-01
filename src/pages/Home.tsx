import Hero from '../components/sections/Hero';
import About from '../components/sections/About';
import Skills from '../components/sections/Skills';
import Experience from '../components/sections/Experience';
import Services from '../components/sections/Services';
import Statistics from '../components/sections/Statistics';
import Certifications from '../components/sections/Certifications';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Services />
      <Statistics />
      <div className="grid md:grid-cols-2 gap-0">
        <Certifications />
        <Education />
      </div>
      <Contact />
    </div>
  );
}
