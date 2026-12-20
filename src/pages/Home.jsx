import Hero from '../components/sections/Hero';
import Projects from '../components/sections/Projects';
import Contact from '../components/sections/Contact';
import BackToTop from '../components/ui/BackToTop';

export default function Home() {
  return (
    <div className="relative">
      
      <BackToTop />

      {/* Render Section Halaman Home */}
      <Hero />
      <Projects />
      <Contact />
      
    </div>
  );
}
