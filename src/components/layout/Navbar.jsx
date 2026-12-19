import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { scrollToTop } from "../../utils/scroll";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);

  const location = useLocation();
  const pathname = location.pathname;
  const isHome = pathname === "/";

  // FUNGSI BARU: Referensi untuk membungkus seluruh elemen navbar
  const navRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Efek untuk mendeteksi scroll
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // FUNGSI BARU: Efek untuk mendeteksi klik di luar area Navbar saat menu mobile terbuka
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (navRef.current && !navRef.current.contains(event.target)) {
        setIsMobileOpen(false);
      }
    };

    if (isMobileOpen) {
      document.addEventListener("pointerdown", handleClickOutside);
    } else {
      document.removeEventListener("pointerdown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("pointerdown", handleClickOutside);
    };
  }, [isMobileOpen]);

  useEffect(() => {
    if (!isMobileOpen) return;
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setIsMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    const desktop = window.matchMedia("(min-width: 768px)");
    const handleResize = () => {
      if (desktop.matches) {
        if (navRef.current?.contains(document.activeElement)) {
          navRef.current.querySelector("a")?.focus();
        }
        setIsMobileOpen(false);
      }
    };
    document.addEventListener("keydown", handleEscape);
    desktop.addEventListener("change", handleResize);
    return () => {
      document.removeEventListener("keydown", handleEscape);
      desktop.removeEventListener("change", handleResize);
    };
  }, [isMobileOpen]);

  // Fungsi khusus untuk menu anchor (Projects & Contact)
  const handleAnchorClick = () => {
    setIsMobileOpen(false);
  };

  // FUNGSI BARU: Fungsi khusus untuk menangani klik Logo
  const handleLogoClick = (e) => {
    setIsMobileOpen(false); // Tutup menu mobile jika sedang terbuka

    // Jika sedang di halaman Home, paksa scroll kembali ke paling atas (0)
    if (isHome) {
      e.preventDefault();
      scrollToTop();
    }
    // Jika tidak di Home, biarkan <Link to="/"> bekerja normal kembali ke Home
  };

  return (
    <nav
      // Mendaftarkan referensi di sini untuk mendeteksi area navbar
      ref={navRef}
      aria-label="Navigasi utama"
      onBlurCapture={(event) => {
        if (isMobileOpen && !event.currentTarget.contains(event.relatedTarget)) setIsMobileOpen(false);
      }}
      className={`fixed w-full top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-zinc-950/80 backdrop-blur-md border-b border-zinc-900/50 py-4"
          : "bg-transparent py-6 md:py-10"
      }`}
    >
      <div className="page-container flex justify-between items-center">
        {/* LOGO */}
        <Link
          to="/"
          onClick={handleLogoClick}
          aria-label="Ervin Khoirus, kembali ke beranda"
          className="inline-flex min-h-11 items-center text-2xl font-bold text-white tracking-tighter z-50 cursor-pointer"
        >
          <img
            src="/assets/logo/logo-white.webp"
            alt=""
            className="h-6 w-auto object-contain"
          />
        </Link>

        {/* MENU DESKTOP */}
        <div className="hidden md:flex gap-8 text-sm font-medium items-center [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {!isHome && (
            <Link
              to="/"
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Beranda
            </Link>
          )}

          <Link
            to="/about"
            aria-current={pathname === "/about" ? "page" : undefined}
            className={`transition-colors ${pathname === "/about" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            Tentang saya
          </Link>

          <Link
            to="/#projects"
            onClick={handleAnchorClick}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Proyek
          </Link>

          <Link
            to="/#contact"
            onClick={handleAnchorClick}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Kontak
          </Link>
        </div>

        {/* TOMBOL HAMBURGER MOBILE */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={isMobileOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
          aria-expanded={isMobileOpen}
          aria-controls="mobile-navigation"
          className="md:hidden inline-flex min-h-11 items-center justify-center gap-2 text-zinc-300 hover:text-white z-50 transition-colors p-1 -mr-1"
          onClick={() => setIsMobileOpen(!isMobileOpen)}
        >
          <span className="text-xs font-medium">Menu</span>
          {isMobileOpen ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="18" y1="6" x2="6" y2="18"></line>
              <line x1="6" y1="6" x2="18" y2="18"></line>
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <line x1="3" y1="12" x2="21" y2="12"></line>
              <line x1="3" y1="6" x2="21" y2="6"></line>
              <line x1="3" y1="18" x2="21" y2="18"></line>
            </svg>
          )}
        </button>
      </div>

      {/* DROPDOWN MENU MOBILE */}
      <div
        id="mobile-navigation"
        hidden={!isMobileOpen}
        className={`md:hidden absolute top-full left-0 w-full bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-900 transition-all duration-300 ease-in-out overflow-hidden ${
          isMobileOpen ? "max-h-100 opacity-100" : "max-h-0 opacity-0"
        }`}
      >
        <div className="page-container flex flex-col py-4 gap-2 text-base font-medium shadow-2xl [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center">
          {!isHome && (
            <Link
              to="/"
              onClick={() => setIsMobileOpen(false)}
              className="text-zinc-400 hover:text-white transition-colors"
            >
              Beranda
            </Link>
          )}

          <Link
            to="/about"
            onClick={() => setIsMobileOpen(false)}
            aria-current={pathname === "/about" ? "page" : undefined}
            className={`transition-colors ${pathname === "/about" ? "text-white" : "text-zinc-400 hover:text-white"}`}
          >
            Tentang saya
          </Link>

          <Link
            to="/#projects"
            onClick={handleAnchorClick}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Proyek
          </Link>

          <Link
            to="/#contact"
            onClick={handleAnchorClick}
            className="text-zinc-400 hover:text-white transition-colors"
          >
            Kontak
          </Link>
        </div>
      </div>
    </nav>
  );
}
