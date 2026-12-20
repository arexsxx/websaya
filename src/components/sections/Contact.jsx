import { useState } from "react";
import Button from "../ui/Button";
import ContactInfoCard from "../ui/ContactInfoCard";
import FadeIn from "../ui/FadeIn";
import { currentWork } from "../../data/profile";
import { projects } from "../../data/projects";

export default function Contact() {
  const [copyStatus, setCopyStatus] = useState("idle");
  const [emailVisible, setEmailVisible] = useState(false);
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
    <div className="page-container mb-4">
    <section
      id="contact"
      aria-labelledby="contact-heading"
      tabIndex={-1}
      className="relative isolate z-10 overflow-hidden rounded-xl bg-zinc-900 px-[clamp(20px,3vw,48px)] pb-[clamp(20px,3vw,48px)] pt-[clamp(40px,6vw,96px)] before:pointer-events-none before:absolute before:-right-75 before:-top-105 before:-z-10 before:h-205 before:w-275 before:bg-[radial-gradient(closest-side,rgba(37,99,235,0.2),transparent_72%)]"
    >
      <div className="grid grid-cols-1 items-end gap-x-[clamp(16px,2vw,32px)] gap-y-[clamp(32px,4vw,64px)] lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
        <FadeIn className="col-span-full min-w-0 @container">
          <p className="inline-flex min-h-7 items-center gap-2 rounded-full border border-zinc-700/70 bg-zinc-950 px-3 text-[13px] font-medium text-zinc-200">
            <span
              aria-hidden="true"
              className="h-1.75 w-1.75 shrink-0 rounded-full bg-blue-500"
            />
            Open to full-time roles
          </p>
          <h2
            id="contact-heading"
            className="mt-[clamp(20px,2.2vw,32px)] text-[clamp(1.75rem,8cqi,7rem)] font-medium leading-[1.05] tracking-[-0.045em] text-zinc-100 sm:whitespace-nowrap"
          >
            <span className="block">Sedang membangun produk?</span>
            <span className="block">Mari bicara.</span>
          </h2>
        </FadeIn>

        <FadeIn delay={0.08} className="min-w-0">
          <p className="max-w-[30em] text-[clamp(19px,1.45vw,23px)] leading-[1.45] text-zinc-300 text-pretty">
            Terbuka untuk posisi full-time maupun kolaborasi proyek UI/UX,
            website, dan aplikasi mobile.
          </p>

          <div className="mt-[clamp(24px,2.6vw,36px)] grid grid-cols-1 gap-2.5 min-[375px]:grid-cols-2 xl:flex xl:flex-wrap">
            <Button
              size="compact"
              href={`mailto:${email}`}
              onClick={() => setEmailVisible(true)}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" />
                <path d="m3 6 9 7 9-7" />
              </svg>
              Kirim email
            </Button>
            <Button
              size="compact"
              variant="outline"
              onClick={copyEmail}
              disabled={copyStatus === "copying"}
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="8" y="8" width="12" height="13" />
                <path d="M16 8V3H3v13h5" />
              </svg>
              {copyStatus === "copying"
                ? "Menyalin…"
                : copyStatus === "success"
                  ? "Tersalin"
                  : "Salin email"}
            </Button>
            <Button
              size="compact"
              href="https://linkedin.com/in/ervin-khoirus"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="sr-only"> (dibuka di tab baru)</span>
            </Button>
            <Button
              size="compact"
              href="/assets/doc/cv-ervin-In.pdf"
              target="_blank"
              rel="noopener noreferrer"
              variant="outline"
            >
              <svg
                aria-hidden="true"
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8zM14 2v6h6M8 13h8M8 17h5" />
              </svg>
              Resume
              <span className="sr-only">
                {" "}
                (preview PDF, terbuka di tab baru)
              </span>
            </Button>
          </div>
          {(emailVisible || copyStatus === "error") && (
            <a
              href={`mailto:${email}`}
              className="mt-4 inline-flex min-h-11 max-w-full items-center text-base text-zinc-200 underline decoration-zinc-600 underline-offset-4 hover:decoration-blue-400"
            >
              <span className="break-all select-all">{email}</span>
            </a>
          )}
          <p
            role="status"
            aria-live="polite"
            aria-atomic="true"
            className={
              copyStatus === "error"
                ? "mt-3 text-sm leading-relaxed text-zinc-300"
                : "sr-only"
            }
          >
            {copyStatus === "success" && "Email berhasil disalin."}
            {copyStatus === "error" &&
              "Email belum berhasil disalin. Pilih alamat email di atas untuk menyalinnya secara manual."}
          </p>
        </FadeIn>

        <FadeIn delay={0.16} className="min-w-0">
          <ul
            aria-label="Ringkasan pekerjaan dan proyek"
            className="grid grid-cols-1 gap-2.5 min-[480px]:grid-cols-2"
          >
            <li className="min-w-0">
              <ContactInfoCard
                label="Sekarang"
                title={
                  <>
                    {currentWork.role}
                    <span className="block">
                      di {currentWork.company} (intern)
                    </span>
                  </>
                }
                detail={`Sejak ${currentWork.since}`}
                to="/about"
              />
            </li>
            <li className="min-w-0">
              <ContactInfoCard
                label="Proyek"
                title={`${projects.length} studi kasus`}
                detail="Proyek klien dan kompetisi"
                to="/#projects"
              />
            </li>
          </ul>
        </FadeIn>
      </div>
    </section>
    </div>
  );
}
