import { useState } from "react";
import useReducedMotion from "../../hooks/useReducedMotion";
import FadeIn from "../ui/FadeIn";

export default function About() {
  const reducedMotion = useReducedMotion();
  const [logosPaused, setLogosPaused] = useState(false);
  return (
    <section id="about" className="relative z-10">
      <div className="page-container">
        {/* HEADER SECTION */}
        <FadeIn direction="up" delay={0.1}>
          <h1 className="text-[clamp(1.875rem,4.6vw,3rem)] xl:text-[4rem] font-bold tracking-tight leading-[1.12] mb-8 sm:mb-10 lg:mb-16 xl:mb-28 max-w-5xl text-balance">
            Desain yang baik bukan sekadar tentang estetika,{" "}
            <span className="text-blue-500">
              melainkan seberapa baik ia menyelesaikan masalah.
            </span>
          </h1>
        </FadeIn>

        <div className="grid grid-cols-1 md:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] xl:grid-cols-12 gap-8 md:gap-8 lg:gap-12 xl:gap-24">
          <div className="min-w-0 xl:col-span-5 h-full relative">
            <div className="lg:sticky lg:top-28">
              <FadeIn direction="up" delay={0.2}>
                <div className="relative z-10 group">
                  <div className="absolute -inset-4 bg-blue-500/20 blur-[80px] rounded-full z-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"></div>

                  <div className="relative z-10 flex flex-col shadow-2xl shadow-black/50 rounded-xl md:rounded-2xl overflow-hidden border border-zinc-800/50">
                    <img
                      src="assets/images/me.webp"
                      alt="Ervin Khoirus Syifa' Uddin"
                      className="w-full aspect-16/10 sm:aspect-video md:aspect-3/4 xl:aspect-4/5 object-cover object-[center_20%] md:object-center grayscale group-hover:grayscale-0 transition-all duration-700"
                    />

                    {/* MARQUEE LOGO PROJECT */}
                    <div className="bg-zinc-950/80 backdrop-blur-md py-4 lg:py-6 overflow-hidden flex border-t border-zinc-800/80 group-hover:border-blue-500/30 transition-colors relative">
                      <div
                        className="project-marquee flex w-max shrink-0 items-center"
                        style={{ animationName: reducedMotion ? 'none' : undefined, animationPlayState: logosPaused ? 'paused' : 'running' }}
                      >
                        {[...Array(4)].map((_, i) => (
                          <div
                            key={i}
                            aria-hidden={i > 0 ? true : undefined}
                            className="flex gap-8 lg:gap-16 items-center px-5 lg:px-8 shrink-0"
                          >
                            <img
                              src="assets/logo/logo brocleanx.webp"
                              alt="Brocleanx"
                              className="h-6 md:h-7 object-contain opacity-100 md:opacity-40 grayscale-0 md:grayscale hover:opacity-100 hover:grayscale-0 transition-opacity cursor-pointer"
                            />
                            <img
                              src="assets/logo/logo kawaan.webp"
                              alt="Kawaan"
                              className="h-6 md:h-7 object-contain opacity-100 md:opacity-40 grayscale-0 md:grayscale hover:opacity-100 hover:grayscale-0 transition-opacity cursor-pointer"
                            />
                            <img
                              src="assets/logo/daurcuan-logo.webp"
                              alt="DaurCuan"
                              className="h-6 md:h-7 object-contain opacity-100 md:opacity-40 grayscale-0 md:grayscale hover:opacity-100 hover:grayscale-0 transition-opacity cursor-pointer"
                            />
                            <img
                              src="assets/logo/logo-rent.webp"
                              alt="Rentverse"
                              className="h-6 md:h-7 object-contain opacity-100 md:opacity-40 grayscale-0 md:grayscale hover:opacity-100 hover:grayscale-0 transition-opacity cursor-pointer"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            </div>
          </div>

          {/* KOLOM KANAN: KONTEN, SKILLS, DAN AWARDS (TETAP SAMA SEPERTI SEBELUMNYA) */}
          <div className="min-w-0 xl:col-span-7 flex flex-col justify-start">
            <FadeIn direction="up" delay={0.3}>
              <h2 className="text-2xl sm:text-3xl md:text-[1.75rem] lg:text-3xl xl:text-4xl font-bold leading-tight mb-5 lg:mb-8 text-balance">
                UI/UX Designer, Web & Mobile Developer
              </h2>
              <p className="text-zinc-400 text-sm sm:text-base xl:text-[17px] leading-relaxed mb-4 lg:mb-6 hover:text-zinc-300 transition-colors">
                Saya Ervin Khoirus, lulusan Informatika dengan pengalaman dalam
                desain UI/UX, pengembangan website, dan aplikasi mobile.
                Saya menghubungkan kebutuhan pengguna dengan desain antarmuka
                serta implementasi menggunakan React, Next.js, dan Flutter.
              </p>
              <p className="text-zinc-400 text-sm sm:text-base xl:text-[17px] leading-relaxed mb-6 lg:mb-12 hover:text-zinc-300 transition-colors">
                Pengalaman saya mencakup proyek klien yang dikerjakan secara
                mandiri dan kompetisi UI/UX tingkat nasional bersama tim.
                Dalam proyek klien, saya menangani desain dan pengembangan
                website. Dalam tim kompetisi, saya berkontribusi sebagai
                UI Designer maupun UI/UX Designer sesuai kebutuhan proyek.
              </p>

              <a
                href="/assets/doc/cv-ervin-In.pdf"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center px-8 py-3 lg:px-10 lg:py-4 bg-white text-zinc-950 font-bold hover:bg-blue-600 hover:text-white transition-all duration-300 mb-10 lg:mb-16 xl:mb-24"
              >
                Lihat CV
                <span className="sr-only"> (preview PDF, terbuka di tab baru)</span>
              </a>
            </FadeIn>

            <FadeIn direction="up" delay={0.4}>
              <div className="grid grid-cols-2 gap-x-5 gap-y-8 lg:gap-8 xl:gap-12 mb-10 lg:mb-16 xl:mb-24 [&>div]:min-w-0">
                <div className="group">
                  <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-6 border-b border-zinc-800/50 group-hover:border-blue-500/50 transition-colors pb-4">
                    Design
                  </h3>
                  <ul className="space-y-4 text-zinc-300 text-[15px]">
                    <li>Figma & Photoshop</li>
                    <li>Design System</li>
                    <li>Auto Layout & Variables</li>
                    <li>Prototyping</li>
                    <li>User Flows</li>
                  </ul>
                </div>
                <div className="group">
                  <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-6 border-b border-zinc-800/50 group-hover:border-blue-500/50 transition-colors pb-4">
                    Development
                  </h3>
                  <ul className="space-y-4 text-zinc-300 text-[15px]">
                    <li>React.js & Next.js</li>
                    <li>Flutter </li>
                    <li>Tailwind CSS</li>
                    <li>Python</li>
                    <li>HTML & CSS</li>
                  </ul>
                </div>
              </div>
            </FadeIn>

            <FadeIn direction="up" delay={0.5}>
              <h3 className="text-xs font-semibold text-zinc-400 uppercase tracking-[0.2em] mb-8 border-b border-zinc-800/50 pb-4">
                Awards & Recognition
              </h3>

              <div className="flex flex-col">
                <div className="flex flex-col xl:flex-row xl:items-baseline gap-2 xl:gap-12 border-b border-zinc-800/30 py-5 lg:py-6 group hover:bg-blue-900/10 transition-colors px-3 -mx-3 rounded-lg">
                  <span className="text-zinc-400 font-medium xl:w-24 shrink-0 text-sm">
                    Jan 2026
                  </span>
                  <div>
                    <h4 className="text-zinc-200 font-semibold text-lg md:text-xl mb-1 group-hover:text-blue-400 transition-colors">
                      Juara 2 – Kompetisi Nasional UI/UX
                    </h4>
                    <p className="text-zinc-400 text-sm">
                      Universitas Atma Jaya Yogyakarta
                    </p>
                  </div>
                </div>

                <div className="flex flex-col xl:flex-row xl:items-baseline gap-2 xl:gap-12 border-b border-zinc-800/30 py-5 lg:py-6 group hover:bg-blue-900/10 transition-colors px-3 -mx-3 rounded-lg">
                  <span className="text-zinc-400 font-medium xl:w-24 shrink-0 text-sm">
                    Jan 2026
                  </span>
                  <div>
                    <h4 className="text-zinc-200 font-semibold text-lg md:text-xl mb-1 group-hover:text-blue-400 transition-colors">
                      Best Innovation – Kompetisi Nasional UI/UX
                    </h4>
                    <p className="text-zinc-400 text-sm">
                      Techcomfest 2026 Politeknik Negeri Semarang
                    </p>
                  </div>
                </div>

                <div className="flex flex-col xl:flex-row xl:items-baseline gap-2 xl:gap-12 border-b border-zinc-800/30 py-5 lg:py-6 group hover:bg-blue-900/10 transition-colors px-3 -mx-3 rounded-lg">
                  <span className="text-zinc-400 font-medium xl:w-24 shrink-0 text-sm">
                    Sep 2025
                  </span>
                  <div>
                    <h4 className="text-zinc-200 font-semibold text-lg md:text-xl mb-1 group-hover:text-blue-400 transition-colors">
                      Juara 1 – Kompetisi Nasional UI/UX
                    </h4>
                    <p className="text-zinc-400 text-sm">
                      Universitas Muhammadiyah Tangerang
                    </p>
                  </div>
                </div>
              </div>
            </FadeIn>
          </div>
        </div>
      </div>
    </section>
  );
}
