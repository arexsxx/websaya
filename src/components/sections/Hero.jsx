import { Link } from "react-router-dom";
import FadeIn from "../ui/FadeIn";
import { contact, getWhatsAppUrl } from "../../data/contact";

export default function Hero() {
  const whatsappUrl = getWhatsAppUrl(
    contact.whatsappNumber,
    contact.whatsappMessage,
  );
  const whatsappClassName =
    "button-sweep-blue group inline-flex min-h-13 items-center justify-center gap-2 border border-blue-500 bg-blue-600 px-3 py-3 font-semibold text-white sm:min-w-44 sm:gap-3 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400";

  return (
    <section id="hero" className="relative w-full bg-zinc-950 z-0">
      <div className="page-container relative pt-32 pb-10 z-10 md:pt-36 md:pb-14 xl:pt-40 xl:pb-16">
        <div className="max-w-2xl lg:max-w-none lg:pr-20 xl:pr-0">
          <FadeIn delay={0.1} direction="up" triggerOnLoad={true}>
            <div className="flex items-center gap-3 mb-7 md:mb-10">
              <span className="relative h-11 w-11 sm:h-12 sm:w-12 shrink-0 overflow-hidden rounded-full border border-zinc-600 bg-zinc-900">
                <img
                  src="/assets/images/me.webp"
                  alt="Foto Ervin Khoirus"
                  width="48"
                  height="48"
                  decoding="async"
                  className="h-full w-full object-cover object-[center_18%] scale-[1.8] origin-[50%_25%]"
                />
              </span>
              <p className="text-zinc-400 text-sm sm:text-base">
                Hi, saya{" "}
                <span className="font-medium text-zinc-100">Ervin Khoirus</span>
              </p>
            </div>
          </FadeIn>

          <h1 className="text-[clamp(2.5rem,6.2vw,5.5rem)] font-semibold text-zinc-100 mb-7 md:mb-10 tracking-tighter leading-[1.05]">
            <span className="block overflow-hidden pb-[0.08em] mb-[-0.08em]">
              <span className="hero-title-line">From flow to interface.</span>
            </span>{" "}
            <span className="block overflow-hidden pb-[0.08em] mb-[-0.08em]">
              <span className="hero-title-line hero-title-line-delayed">
                From<span className="text-blue-500"> design</span> to launch.
              </span>
            </span>
          </h1>

          <div className="grid gap-7 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-10">
            <FadeIn delay={0.3} direction="up" triggerOnLoad={true}>
              <p className="max-w-xl text-zinc-400 text-base md:text-lg leading-relaxed">
                Merancang pengalaman pengguna yang intuitif sekaligus
                membangunnya menjadi website dan aplikasi mobile yang siap
                pakai.
              </p>
            </FadeIn>

            <FadeIn delay={0.4} direction="up" triggerOnLoad={true}>
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:gap-4 text-sm md:text-[15px]">
                <Link
                  to="/about"
                  className="inline-flex min-h-13 items-center justify-center border border-zinc-600 bg-zinc-950/40 px-3 py-3 font-semibold text-zinc-200 hover:border-zinc-400 hover:bg-zinc-900 hover:text-white active:bg-zinc-800 sm:min-w-44 sm:px-7 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:transition-colors motion-safe:duration-200"
                >
                  Tentang saya
                </Link>
                {whatsappUrl ? (
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={whatsappClassName}
                  >
                    WhatsApp me
                    <svg
                      aria-hidden="true"
                      width="16"
                      height="16"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="shrink-0 motion-safe:transition-transform motion-safe:duration-200 motion-safe:group-hover:translate-x-0.5"
                    >
                      <path d="M5 12h14m-6-6 6 6-6 6" />
                    </svg>
                    <span className="sr-only"> (dibuka di tab baru)</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="inline-flex min-h-13 flex-col items-center justify-center gap-1 border border-zinc-700 bg-zinc-900 px-3 py-2 font-semibold text-zinc-300 cursor-not-allowed sm:min-w-44 sm:px-7"
                  >
                    <span>WhatsApp me</span>
                    <span className="text-[10px] font-normal text-zinc-400">
                      Segera tersedia
                    </span>
                  </button>
                )}
              </div>
            </FadeIn>
          </div>
        </div>
      </div>

      <div className="absolute right-6 md:right-12 lg:right-16 top-0 h-full pt-40 pb-12 hidden lg:flex flex-col justify-center items-center z-20 pointer-events-none">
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
      </div>
    </section>
  );
}
