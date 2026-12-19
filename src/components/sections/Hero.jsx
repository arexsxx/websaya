import { motion, useScroll, useTransform } from "framer-motion";
import useReducedMotion from "../../hooks/useReducedMotion";
import { Link } from "react-router-dom";
import FadeIn from "../ui/FadeIn";
import { scrollToSection } from "../../utils/scroll";

export default function Hero() {
  const reducedMotion = useReducedMotion();
  const { scrollY } = useScroll();

  const yBg = useTransform(scrollY, [0, 1000], [0, 200]);

  const handleAnchorClick = (e, targetId) => {
    e.preventDefault();
    const element = document.getElementById(targetId);
    if (element) {
      scrollToSection(element);
      element.focus({ preventScroll: true });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-[min(44rem,100svh)] md:min-h-176 lg:min-h-svh w-full overflow-hidden z-0 flex flex-col justify-end"
    >
      <motion.img
        src="/assets/images/baground.webp"
        alt=""
        aria-hidden="true"
        fetchPriority="high"
        decoding="async"
        className="absolute inset-0 w-full h-[120%] object-center object-cover will-change-transform"
        style={{
          y: reducedMotion ? 0 : yBg,
        }}
      />

      <div className="absolute inset-0 bg-zinc-950/85 z-0"></div>

      <div className="page-container absolute inset-x-0 top-0 pt-28 md:pt-32 pointer-events-none z-0">
        <img
          src="assets/logo/logo-white.webp"
          alt=""
          className="w-full h-auto object-cover opacity-3"
        />
      </div>

      <div className="page-container relative pt-48 pb-16 z-10 sm:pt-52 md:pt-48 md:pb-20 lg:pb-36">
        <div className="max-w-2xl lg:max-w-3xl lg:pr-12 xl:pr-0">
          <FadeIn delay={0.1} direction="up" triggerOnLoad={true}>
            <p className="text-zinc-300 font-medium mb-4 lg:mb-5 tracking-[0.25em] uppercase text-xs">
              Ervin Khoirus
            </p>
          </FadeIn>

          <FadeIn delay={0.2} direction="up" triggerOnLoad={true}>
            <h1 className="text-[clamp(2.25rem,6vw,3.5rem)] lg:text-[4rem] font-bold text-white mb-5 lg:mb-6 tracking-tight leading-[1.05] text-balance">
              UI/UX Designer,
              <br />
              Web & Mobile Developer
            </h1>
          </FadeIn>

          <FadeIn delay={0.3} direction="up" triggerOnLoad={true}>
            <p className="max-w-xl text-zinc-300 text-sm sm:text-base leading-relaxed mb-7 lg:mb-8">
              Merancang pengalaman pengguna yang intuitif sekaligus membangunnya
              menjadi website dan aplikasi mobile yang siap pakai.
            </p>
          </FadeIn>

          <FadeIn delay={0.4} direction="up" triggerOnLoad={true}>
            <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 text-sm md:text-[15px]">
                <a
                  href="#projects"
                  onClick={(e) => handleAnchorClick(e, "projects")}
                  className="group inline-flex min-h-13 items-center justify-center gap-2 border border-blue-500 bg-blue-600 px-3 py-3 font-semibold text-white hover:bg-blue-700 hover:border-blue-400 active:bg-blue-800 sm:min-w-44 sm:gap-3 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:transition-colors motion-safe:duration-200"
                >
                  Lihat proyek
                  <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-y-0.5 motion-safe:group-focus-visible:translate-y-0.5">
                    <path d="M12 5v14m-6-6 6 6 6-6" />
                  </svg>
                </a>
                <Link
                  to="/about"
                  className="inline-flex min-h-13 items-center justify-center border border-zinc-600 bg-zinc-950/40 px-3 py-3 font-semibold text-zinc-200 hover:border-zinc-400 hover:bg-zinc-900 hover:text-white active:bg-zinc-800 sm:min-w-44 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:transition-colors motion-safe:duration-200"
                >
                  Tentang saya
                </Link>
            </div>
          </FadeIn>
        </div>
      </div>

      <div className="absolute right-6 md:right-12 lg:right-16 top-0 h-full py-6 md:py-20 flex flex-col justify-between items-center z-20 pointer-events-none">
        <div className="hidden md:block h-24"></div>

        <FadeIn
          delay={0.6}
          direction="up"
          triggerOnLoad={true}
          className="hidden lg:flex flex-col gap-8 pointer-events-auto"
        >
          <a
            href="https://linkedin.com/in/ervin-khoirus"
            aria-label="LinkedIn Ervin Khoirus (dibuka di tab baru)"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-zinc-400 hover:text-blue-300 motion-safe:hover:scale-110 motion-safe:transition-transform"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
              <rect x="2" y="9" width="4" height="12"></rect>
              <circle cx="4" cy="4" r="2"></circle>
            </svg>
          </a>
          <a
            href="https://dribbble.com/ervinkhoirus"
            aria-label="Dribbble Ervin Khoirus (dibuka di tab baru)"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-zinc-400 hover:text-blue-300 motion-safe:hover:scale-110 motion-safe:transition-transform"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <circle cx="12" cy="12" r="10"></circle>
              <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.93-6.63-.82-8.94 0-2.58.92-5.01 2.86-7.44 6.32"></path>
            </svg>
          </a>
          <a
            href="https://instagram.com/omcipakproject"
            aria-label="Instagram Omcipak Project (dibuka di tab baru)"
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 min-w-11 items-center justify-center text-zinc-400 hover:text-blue-300 motion-safe:hover:scale-110 motion-safe:transition-transform"
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
            </svg>
          </a>
        </FadeIn>

        <FadeIn
          delay={0.8}
          direction="up"
          triggerOnLoad={true}
          className="flex flex-col items-center gap-4 mt-auto"
        >
          <span
            className="hidden lg:block text-zinc-400 text-[10px] font-medium tracking-[0.3em] uppercase"
            style={{ writingMode: "vertical-rl" }}
          >
            Scroll
          </span>
          <div className="w-px h-6 md:h-20 bg-zinc-800 relative overflow-hidden">
            <motion.div
              className="w-full h-full bg-blue-500 absolute top-0 left-0 will-change-transform"
              animate={reducedMotion ? { y: 0 } : { y: ["-100%", "100%"] }}
              transition={{
                duration: 1.5,
                ease: "easeInOut",
                repeat: reducedMotion ? 0 : 2,
              }}
            />
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
