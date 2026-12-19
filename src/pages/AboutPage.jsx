import About from "../components/sections/About";

export default function AboutPage() {
  return (
    <div className="min-h-screen relative pt-32 pb-16 md:pt-36 md:pb-20 xl:pb-32">
      {/* FIXED BACKGROUND IMAGE */}
      <div
        className="fixed inset-0 w-full h-full bg-center bg-cover bg-no-repeat z-0"
        style={{ backgroundImage: "url('/assets/images/baground.webp')" }}
      ></div>

      {/* DARK OVERLAY (Sangat penting agar teks putih tetap terbaca) */}
      <div className="fixed inset-0 bg-zinc-950/85 z-0"></div>

      {/* KONTEN ABOUT */}
      <div className="relative z-10">
        <About />
      </div>
    </div>
  );
}
