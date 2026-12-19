import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="relative bg-zinc-950 pt-12 sm:pt-16 xl:pt-20 pb-20 sm:pb-8 border-t border-zinc-800/60">
      <div className="page-container relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-12 gap-x-6 gap-y-8 md:gap-8 mb-8 lg:mb-12">
          <div className="col-span-2 md:col-span-6 min-w-0">
            <div>
              <p className="text-zinc-400 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
                Lokasi & Kolaborasi
              </p>
              <p className="text-white font-semibold text-base sm:text-lg mb-3">
                Bandung, Indonesia
              </p>
              <p className="text-zinc-400 text-sm sm:text-base leading-relaxed max-w-sm">
                Terbuka untuk berdiskusi tentang proyek, kolaborasi desain,
                serta pengembangan website dan aplikasi mobile.
              </p>
            </div>
          </div>

          <nav className="md:col-span-3 min-w-0" aria-label="Menu footer">
            <p className="text-zinc-400 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Menu
            </p>
            <ul className="flex flex-col gap-1 text-sm text-zinc-300 font-medium [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              <li>
                <Link
                  to="/"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Beranda
                </Link>
              </li>
              <li>
                <Link
                  to="/about"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Tentang saya
                </Link>
              </li>
              <li>
                <Link
                  to="/#projects"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Proyek
                </Link>
              </li>
              <li>
                <Link
                  to="/#contact"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Kontak
                </Link>
              </li>
            </ul>
          </nav>

          <nav
            className="md:col-span-3 min-w-0"
            aria-label="Media sosial footer"
          >
            <p className="text-zinc-400 uppercase tracking-[0.2em] text-xs font-semibold mb-4">
              Media sosial
            </p>
            <ul className="flex flex-col gap-1 text-sm text-zinc-300 font-medium [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
              <li>
                <a
                  href="https://linkedin.com/in/ervin-khoirus"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn (dibuka di tab baru)"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  href="https://dribbble.com/ervinkhoirus"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Dribbble (dibuka di tab baru)"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Dribbble
                </a>
              </li>
              <li>
                <a
                  href="https://instagram.com/omcipakproject"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram (dibuka di tab baru)"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/arexsxx"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub (dibuka di tab baru)"
                  className="hover:text-blue-500 transition-colors inline-block hover:translate-x-1 transform duration-300"
                >
                  GitHub
                </a>
              </li>
            </ul>
          </nav>
        </div>

        <div className="flex flex-col sm:flex-row sm:flex-wrap justify-between items-start sm:items-center gap-x-6 gap-y-3 border-t border-zinc-800/60 pt-6 text-zinc-400 text-xs leading-relaxed">
          <p className="min-w-0">
            © {new Date().getFullYear()} Ervin Khoirus Syifa' Uddin. Seluruh hak
            cipta dilindungi.
          </p>
          <div className="flex items-center gap-2">
            <span>Built with</span>
            <span className="text-zinc-400">coffee</span>
            <span>&</span>
            <span className="text-zinc-400">love</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
