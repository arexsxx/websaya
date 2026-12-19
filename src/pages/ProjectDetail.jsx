import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, useScroll, useTransform, useMotionValueEvent, AnimatePresence } from 'framer-motion';
import useReducedMotion from '../hooks/useReducedMotion';
import FadeIn from '../components/ui/FadeIn';
import ProjectLinks from '../components/ui/ProjectLinks';
import { detailProjects } from '../data/detailproject';
import NotFound from './NotFound';
import { scrollToTop } from '../utils/scroll';

export default function ProjectDetail() {
  const reducedMotion = useReducedMotion();
  const { id } = useParams();
  const { scrollYProgress, scrollY } = useScroll();
  
  // PERBAIKAN 1: Parallax diubah menggunakan persentase agar tidak pernah bocor (garis hitam)
  const yImage = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  
  const [showBackToTop, setShowBackToTop] = useState(false);
  const project = detailProjects.find((p) => p.id === id);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest > 600) {
      setShowBackToTop(true);
    } else {
      setShowBackToTop(false);
    }
  });

  if (!project) {
    return <NotFound isProject />;
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white pb-24 relative z-10">
      
      {/* FAB BACK TO TOP */}
      <AnimatePresence>
        {showBackToTop && (
          <motion.button
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            onClick={scrollToTop}
            className="fixed bottom-8 right-8 md:bottom-12 md:right-12 z-50 w-12 h-12 md:w-14 md:h-14 bg-zinc-900/80 backdrop-blur-md border border-zinc-700/50 rounded-full flex items-center justify-center text-zinc-400 hover:text-white hover:bg-blue-600 hover:border-blue-500 transition-colors shadow-2xl group cursor-pointer"
            aria-label="Kembali ke atas"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="transform group-hover:-translate-y-1 transition-transform duration-300">
              <line x1="12" y1="19" x2="12" y2="5"></line>
              <polyline points="5 12 12 5 19 12"></polyline>
            </svg>
          </motion.button>
        )}
      </AnimatePresence>

      {/* HEADER & METADATA */}
      <div className="page-container pt-28 md:pt-36 xl:pt-40 pb-8 lg:pb-16 flex flex-col">
        <FadeIn direction="up" delay={0.1}>
          <Link to="/#projects" className="inline-flex min-h-11 items-center gap-2 text-zinc-400 hover:text-white transition-colors text-xs sm:text-sm font-medium tracking-widest uppercase mb-6 lg:mb-12 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
            <span aria-hidden="true" className="motion-safe:group-hover:-translate-x-1 motion-safe:transition-transform">←</span> Kembali ke proyek
          </Link>
          <h1 className="text-[clamp(2rem,5.4vw,3.5rem)] xl:text-[5rem] font-bold tracking-tight leading-[1.08] max-w-4xl text-balance">
            {project.title}
          </h1>
          <ProjectLinks links={project.links} />
        </FadeIn>

        <FadeIn direction="up" delay={0.2} className="mt-8 sm:mt-10 lg:mt-16 xl:mt-24">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-5 gap-y-6 lg:gap-8 border-t border-zinc-800/50 pt-6 lg:pt-8 [&>div]:min-w-0">
            <div><p className="text-zinc-400 text-xs uppercase tracking-[0.2em] mb-2">Peran Saya</p><p className="text-zinc-300 font-medium text-sm">{project.role}</p></div>
            <div><p className="text-zinc-400 text-xs uppercase tracking-[0.2em] mb-2">Tahun</p><p className="text-zinc-300 font-medium text-sm">{project.timeline}</p></div>
            <div><p className="text-zinc-400 text-xs uppercase tracking-[0.2em] mb-2">Alat & Teknologi</p><p className="text-zinc-300 font-medium text-sm">{project.tech}</p></div>
            <div><p className="text-zinc-400 text-xs uppercase tracking-[0.2em] mb-2">Platform</p><p className="text-zinc-300 font-medium text-sm">{project.platform}</p></div>
          </div>
        </FadeIn>
      </div>

      {/* HERO IMAGE LENGKUNG */}
      <div className="page-container mb-12 sm:mb-16 xl:mb-32">
        <FadeIn direction="up" delay={0.3}>
          {/* PERBAIKAN 2: Aspect ratio diubah (aspect-[16/9]) agar gambarnya lebih tinggi, tidak gepeng */}
          <div className="w-full aspect-4/3 md:aspect-16/10 lg:aspect-video overflow-hidden relative rounded-2xl md:rounded-4xl border border-zinc-800/80 bg-zinc-900 shadow-2xl">
            <motion.img
              src={project.heroImage}
              alt={`Tampilan proyek ${project.title}`}
              fetchPriority="high"
              decoding="async"
              // PERBAIKAN 3: h-[150%] dan -top-[25%] mencegah garis hitam saat di-scroll
              className="absolute top-[-25%] left-0 w-full h-[150%] object-center object-cover"
              style={{ 
                y: reducedMotion ? 0 : yImage
              }}
            />
            <div className="absolute inset-0 bg-zinc-950/10 pointer-events-none"></div>
          </div>
        </FadeIn>
      </div>

      {/* STRUKTUR KONTEN PREMIUM CASE STUDY */}
      <div className="page-container">
        
        {/* OVERVIEW */}
        <FadeIn direction="up" className="max-w-4xl mb-12 sm:mb-16 xl:mb-32">
          <h2 className="text-blue-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">01 / Ringkasan</h2>
          <p className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-medium leading-[1.4] text-zinc-200 tracking-tight">
            {project.overview}
          </p>
        </FadeIn>

        {project.caseStudy && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 xl:gap-24 mb-12 sm:mb-16 xl:mb-32 border-t border-zinc-800/50 pt-8 lg:pt-12">
            <FadeIn direction="up">
              <h2 className="text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">Konteks Proyek</h2>
              <p className="text-zinc-300 text-base xl:text-lg leading-relaxed">{project.caseStudy.context}</p>
            </FadeIn>
            <FadeIn direction="up" delay={0.1}>
              <h2 className="text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">Kontribusi Saya</h2>
              <p className="text-zinc-300 text-base xl:text-lg leading-relaxed">{project.caseStudy.contribution}</p>
            </FadeIn>
          </div>
        )}

        {/* PROBLEM & APPROACH */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10 xl:gap-24 mb-12 sm:mb-16 xl:mb-32 border-t border-zinc-800/50 pt-8 lg:pt-12">
          <FadeIn direction="up">
            <h2 className="text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">02 / Masalah</h2>
            <p className="text-zinc-300 text-base xl:text-lg leading-relaxed">{project.problem}</p>
          </FadeIn>
          <FadeIn direction="up" delay={0.1}>
            <h2 className="text-zinc-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">03 / Pendekatan</h2>
            <p className="text-zinc-300 text-base xl:text-lg leading-relaxed">{project.approach}</p>
          </FadeIn>
        </div>

        {project.caseStudy?.decisions?.length > 0 && (
          <section className="mb-12 sm:mb-16 xl:mb-32" aria-labelledby="design-process-title">
            <FadeIn direction="up">
              <h2 id="design-process-title" className="text-blue-400 font-semibold tracking-[0.2em] uppercase text-xs border-b border-zinc-800/50 pb-6 mb-12">04 / Proses & Keputusan Desain</h2>
            </FadeIn>
            <ol className="space-y-12 md:space-y-16">
              {project.caseStudy.decisions.map((decision, index) => (
                <li key={decision.title}>
                  <FadeIn direction="up" className="grid grid-cols-[2rem_minmax(0,1fr)] lg:grid-cols-12 gap-x-4 gap-y-3 md:gap-x-6 xl:gap-12">
                    <span aria-hidden="true" className="row-span-2 lg:row-span-1 lg:col-span-1 text-blue-400 text-sm font-medium tracking-widest pt-1">{String(index + 1).padStart(2, '0')}</span>
                    <h3 className="col-start-2 lg:col-start-auto lg:col-span-4 text-xl sm:text-2xl xl:text-3xl font-bold tracking-tight">{decision.title}</h3>
                    <p className="col-start-2 lg:col-start-auto lg:col-span-7 text-zinc-400 text-sm sm:text-base xl:text-lg leading-relaxed">{decision.description}</p>
                  </FadeIn>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* FITUR UTAMA (Layout Selang-seling Kiri & Kanan) */}
        <div className="flex flex-col gap-10 sm:gap-14 lg:gap-24 xl:gap-40 mb-12 lg:mb-24">
          <FadeIn direction="up">
            <h2 className="text-blue-400 font-semibold tracking-[0.2em] uppercase text-xs border-b border-zinc-800/50 pb-6 mb-12">
              {project.caseStudy?.decisions?.length ? '05' : '04'} / Fitur Utama
            </h2>
          </FadeIn>

          {project.features && project.features.map((feature, index) => {
            const isEven = index % 2 === 0;
            
            return (
              // Jarak horizontal (gap) diperbesar agar layout bernapas lega
              <FadeIn key={index} direction="up" className="grid grid-cols-1 lg:grid-cols-5 gap-6 sm:gap-8 lg:gap-12 xl:gap-24 items-center">
                
                {/* PERBAIKAN 4: Lebar teks dikurangi jadi 40% (w-[40%]) */}
                <div className={`min-w-0 lg:col-span-2 flex flex-col justify-center ${isEven ? '' : 'lg:order-2'}`}>
                  <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-white mb-6 tracking-tight">
                    {feature.title}
                  </h3>
                  <p className="text-zinc-400 text-base md:text-lg leading-relaxed">
                    {feature.description}
                  </p>
                </div>

                {/* PERBAIKAN 5: Lebar gambar diperbesar jadi 60% (w-[60%]) dan rasionya dibuat lebih lebar (lg:aspect-video) */}
                <div className={`min-w-0 lg:col-span-3 ${isEven ? '' : 'lg:order-1'}`}>
                  <div className="w-full aspect-4/3 lg:aspect-video rounded-xl md:rounded-2xl overflow-hidden bg-zinc-900 border border-zinc-800/50 shadow-xl group">
                    <img 
                      src={feature.image} 
                      alt={feature.title} 
                      loading="lazy"
                      decoding="async"
                      // Tambahan efek zoom perlahan saat gambar disorot mouse (hover)
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>

              </FadeIn>
            );
          })}
        </div>

        {project.caseStudy?.outcome && (
          <section className="mt-12 sm:mt-16 xl:mt-32 border-t border-zinc-800/50 pt-8 lg:pt-12" aria-labelledby="project-outcome-title">
            <FadeIn direction="up" className="max-w-4xl">
              <h2 id="project-outcome-title" className="text-blue-400 font-semibold tracking-[0.2em] uppercase text-xs mb-6">{project.caseStudy.decisions?.length ? '06' : '05'} / Hasil Proyek</h2>
              <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold tracking-tight mb-6">{project.caseStudy.outcome.title}</h3>
              <p className="text-zinc-400 text-base md:text-lg leading-relaxed">{project.caseStudy.outcome.description}</p>
            </FadeIn>
          </section>
        )}

      </div>

      {/* FOOTER NEXT PROJECT */}
      {project.nextProject && (
        <div className="page-container mt-16 sm:mt-20 xl:mt-40">
          <div className="border-t border-zinc-800/50 pt-10 lg:pt-16 flex flex-col items-center text-center">
            <p className="text-zinc-400 font-semibold tracking-[0.3em] uppercase text-xs mb-6">Proyek Berikutnya</p>
            <Link to={project.nextProject.link} className="group inline-flex min-h-11 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400">
              <h2 className="text-4xl md:text-6xl font-bold text-white group-hover:text-blue-500 transition-colors tracking-tight">
                {project.nextProject.name}
              </h2>
            </Link>
          </div>
        </div>
      )}

    </div>
  );
}
