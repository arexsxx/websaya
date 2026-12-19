import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { MotionConfig } from "framer-motion";
import useReducedMotion from "./hooks/useReducedMotion";
import Lenis from "lenis";
import Navbar from "./components/layout/Navbar";
import Footer from "./components/layout/Footer";
import Home from "./pages/Home";
import AboutPage from "./pages/AboutPage";
import ProjectDetail from "./pages/ProjectDetail";
import NotFound from "./pages/NotFound";
import { scrollToSection } from "./utils/scroll";
import PageMetadata from "./seo/PageMetadata";

declare global {
  interface Window {
    portfolioLenis?: Lenis;
  }
}

function ScrollHandler() {
  const { pathname, hash, key } = useLocation();
  const previousPath = useRef(pathname);

  useEffect(() => {
    const routeChanged = previousPath.current !== pathname;
    previousPath.current = pathname;
    const frame = requestAnimationFrame(() => {
      if (hash) {
        const element = document.getElementById(hash.slice(1));
        if (element) {
          scrollToSection(element, routeChanged);
          element.focus({ preventScroll: true });
        }
      } else {
        window.portfolioLenis?.scrollTo(0, { immediate: true });
        window.scrollTo({ top: 0, behavior: "instant" });
        if (routeChanged) document.getElementById("main-content")?.focus({ preventScroll: true });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [pathname, hash, key]);

  return null;
}

export function AppContent() {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;
    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      wheelMultiplier: 1,
    });
    window.portfolioLenis = lenis;
    let frame: number;
    function raf(time: number) {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    }
    frame = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
      delete window.portfolioLenis;
    };
  }, [reducedMotion]);

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-zinc-950 selection:text-blue-200 flex flex-col relative">
      <ScrollHandler />
      <PageMetadata />
      <a href="#main-content" className="skip-link">Lewati navigasi, ke konten utama</a>
      <Navbar />

      <main id="main-content" tabIndex={-1} className="grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/project/:id" element={<ProjectDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>

      <div className="relative z-10 bg-zinc-950">
        <Footer />
      </div>
    </div>
  );
}

export default function App() {
  const reducedMotion = useReducedMotion();
  return (
    <MotionConfig reducedMotion={reducedMotion ? "always" : "never"}>
      <BrowserRouter>
        <AppContent />
      </BrowserRouter>
    </MotionConfig>
  );
}
