import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToTop } from "../../utils/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);
  const isHome = pathname === "/";
  const items = [
    { to: "/#projects", label: "Proyek", active: isHome && hash !== "#contact" },
    { to: "/about", label: "Tentang saya", active: pathname === "/about" },
    { to: "/#contact", label: "Kontak", active: isHome && hash === "#contact" },
  ];

  useEffect(() => {
    let previous = false;
    const handleScroll = () => {
      const next = window.scrollY > 50;
      if (next !== previous) {
        previous = next;
        setScrolled(next);
      }
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileOpen) return;
    const closeOutside = (event) => {
      if (!navRef.current?.contains(event.target)) setIsMobileOpen(false);
    };
    const closeOnEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const closeOnDesktop = () => {
      if (!desktop.matches) return;
      if (navRef.current?.contains(document.activeElement)) navRef.current.querySelector("a")?.focus();
      setIsMobileOpen(false);
    };
    document.addEventListener("pointerdown", closeOutside);
    document.addEventListener("keydown", closeOnEscape);
    desktop.addEventListener("change", closeOnDesktop);
    return () => {
      document.removeEventListener("pointerdown", closeOutside);
      document.removeEventListener("keydown", closeOnEscape);
      desktop.removeEventListener("change", closeOnDesktop);
    };
  }, [isMobileOpen]);

  const closeMenu = () => setIsMobileOpen(false);
  const handleLogoClick = (event) => {
    closeMenu();
    if (isHome) {
      event.preventDefault();
      scrollToTop();
    }
  };

  return (
    <nav
      ref={navRef}
      aria-label="Navigasi utama"
      onBlurCapture={(event) => {
        if (isMobileOpen && !event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      className={`fixed inset-x-0 top-0 z-50 border-b bg-zinc-950 motion-safe:transition-colors motion-safe:duration-300 ${scrolled || isMobileOpen ? "border-zinc-800/70" : "border-transparent"}`}
    >
      <div className="page-container flex h-20 items-center justify-between gap-4">
        <Link to="/" onClick={handleLogoClick} aria-label="Ervin Khoirus, kembali ke beranda" className="inline-flex min-h-11 shrink-0 items-center">
          <img src="/assets/logo/logo-white.webp" alt="" className="h-5 w-auto object-contain sm:h-6" />
        </Link>
        <div className="flex items-center gap-2 md:gap-4">
          <div className="hidden items-center gap-1 md:flex">
            {items.map(({ to, label, active }) => (
              <Link key={to} to={to} onClick={closeMenu} aria-current={active ? (to === "/about" ? "page" : "location") : undefined} className="nav-link">
                {label}
              </Link>
            ))}
          </div>
          <a href="/assets/doc/cv-ervin-In.pdf" target="_blank" rel="noopener noreferrer" onClick={closeMenu} className="button-sweep-blue nav-resume inline-flex min-h-11 items-center justify-center gap-2 border border-blue-600 bg-blue-600 px-3 text-sm font-semibold text-white sm:px-4">
            <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <path d="M14 2v6h6M8 13h8M8 17h5" />
            </svg>
            Resume<span className="sr-only"> (preview PDF, terbuka di tab baru)</span>
          </a>
          <button ref={menuButtonRef} type="button" aria-label={isMobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"} aria-expanded={isMobileOpen} aria-controls="mobile-navigation" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 text-zinc-300 hover:text-white md:hidden" onClick={() => setIsMobileOpen((open) => !open)}>
            <span className="hidden text-sm sm:inline">Menu</span>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round">
              {isMobileOpen ? <path d="m6 6 12 12M6 18 18 6" /> : <path d="M3 6h18M3 12h18M3 18h18" />}
            </svg>
          </button>
        </div>
      </div>
      <div id="mobile-navigation" hidden={!isMobileOpen} className="absolute inset-x-0 top-full border-b border-zinc-800 bg-zinc-950 md:hidden">
        <div className="page-container flex flex-col gap-1 py-4">
          {items.map(({ to, label, active }) => (
            <Link key={to} to={to} onClick={closeMenu} aria-current={active ? (to === "/about" ? "page" : "location") : undefined} className="nav-link nav-link-mobile">
              {label}
            </Link>
          ))}
        </div>
      </div>
    </nav>
  );
}
