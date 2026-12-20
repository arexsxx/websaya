import { useState } from "react";
import SectionTitle from "../ui/SectionTitle";
import FadeIn from "../ui/FadeIn";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("idle");
  const email = "ervinkhoirus@gmail.com";

  const copyEmail = async () => {
    setCopyStatus("copying");
    try {
      await navigator.clipboard.writeText(email);
      setCopyStatus("success");
    } catch {
      setCopyStatus("error");
    }
  };

  return (
    <section
      id="contact"
      tabIndex={-1}
      // Mengurangi padding (tinggi) dari py-32 menjadi py-16 md:py-24
      className="py-16 sm:py-20 lg:py-24 relative z-10 border-t border-zinc-800/50 overflow-hidden"
    >
      <div
        className="absolute inset-0 bg-center bg-cover bg-no-repeat z-0"
        style={{
          backgroundImage: "url('/assets/images/baground.webp')",
        }}
      />

      {/* 2. DARK OVERLAY */}
      {/* Diaktifkan kembali dengan transparansi /85 agar seragam dengan Hero section */}
      <div className="absolute inset-0 bg-zinc-950/85 z-0"></div>

      {/* KONTEN UTAMA (Relative z-10 agar berada di atas gambar background) */}
      <div className="page-container relative z-10">
        <SectionTitle subtitle="Hubungi Saya" title="Mari berkolaborasi" />

        {/* Mengurangi margin-top di sini juga agar lebih proporsional */}
        <div className="max-w-4xl">
          <FadeIn delay={0.1} direction="up">
            <h3 className="text-2xl sm:text-3xl md:text-4xl xl:text-6xl font-bold text-white mb-5 lg:mb-6 leading-[1.1] tracking-tight text-balance">
              Punya proyek atau ingin berdiskusi?
            </h3>
          </FadeIn>

          <FadeIn delay={0.2} direction="up">
            <p className="text-zinc-400 text-sm sm:text-base lg:text-lg leading-relaxed mb-7 lg:mb-10 max-w-xl">
              Hubungi saya untuk membahas desain UI/UX, pengembangan website,
              atau aplikasi mobile. Ceritakan kebutuhan dan tujuan proyekmu
              melalui email.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} direction="up">
            <div className="mb-6">
              <p className="text-xs uppercase tracking-[0.2em] text-zinc-400 mb-3">Email</p>
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-11 items-center max-w-full text-lg sm:text-2xl text-white font-medium underline underline-offset-8 decoration-zinc-600 hover:decoration-blue-400 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400"
              >
                <span className="break-all select-all">{email}</span>
              </a>
            </div>
            <div className="pt-2">
              <div className="grid grid-cols-2 gap-3 sm:flex sm:flex-wrap sm:items-center">
              <a
                href={`mailto:${email}`}
                className="inline-flex min-h-12 items-center justify-center px-4 sm:px-7 py-3 text-sm sm:text-base bg-white text-zinc-950 font-bold hover:bg-blue-600 hover:text-white active:bg-blue-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 motion-safe:transition-colors"
              >
                Kirim email
              </a>
              <button
                type="button"
                onClick={copyEmail}
                disabled={copyStatus === "copying"}
                className="inline-flex min-h-12 items-center justify-center border border-zinc-600 px-4 sm:px-6 py-3 text-sm sm:text-base text-white font-semibold hover:bg-zinc-800 active:bg-zinc-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-blue-400 disabled:opacity-60 disabled:cursor-wait cursor-pointer motion-safe:transition-colors"
              >
                {copyStatus === "copying" ? "Menyalin…" : "Salin email"}
              </button>
              </div>
            </div>
            <p role="status" aria-live="polite" aria-atomic="true" className="min-h-12 pt-3 text-sm text-zinc-300 leading-relaxed">
              {copyStatus === "success" && "Email berhasil disalin."}
              {copyStatus === "error" && "Email belum berhasil disalin. Pilih alamat email di atas untuk menyalinnya secara manual."}
            </p>

              <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2 md:gap-x-8 text-sm md:text-base font-medium [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center [&_a]:focus-visible:outline-2 [&_a]:focus-visible:outline-offset-4 [&_a]:focus-visible:outline-blue-400" aria-label="Profil media sosial">
                <a
                  href="https://linkedin.com/in/ervin-khoirus"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (dibuka di tab baru)"
                  className="text-zinc-400 hover:text-white transition-colors relative group"
                >
                  LinkedIn
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>

                <a
                  href="https://dribbble.com/ervinkhoirus"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble (dibuka di tab baru)"
                  className="text-zinc-400 hover:text-white transition-colors relative group"
                >
                  Dribbble
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>

                <a
                  href="https://instagram.com/omcipakproject"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (dibuka di tab baru)"
                  className="text-zinc-400 hover:text-white transition-colors relative group"
                >
                  Instagram
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>

                <a
                  href="https://github.com/arexsxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (dibuka di tab baru)"
                  className="text-zinc-400 hover:text-white transition-colors relative group"
                >
                  GitHub
                  <span className="absolute -bottom-1 left-0 w-0 h-px bg-white transition-all duration-300 group-hover:w-full"></span>
                </a>
              </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
