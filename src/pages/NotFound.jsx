import Button from "../components/ui/Button";

export default function NotFound({ isProject = false }) {
  return (
    <div className="page-container min-h-[70svh] pt-36 lg:pt-40 pb-16 lg:pb-24">
      <p className="text-blue-400 text-sm font-semibold tracking-[0.2em] mb-6">404</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
        {isProject ? 'Proyek tidak ditemukan' : 'Halaman tidak ditemukan'}
      </h1>
      <p className="text-zinc-300 text-lg leading-relaxed max-w-xl mb-10">
        {isProject
          ? 'Proyek yang kamu cari belum tersedia atau alamatnya sudah berubah. Lihat proyek lainnya di portofolio saya.'
          : 'Alamat ini tidak tersedia. Kamu bisa kembali ke beranda atau melihat proyek pilihan saya.'}
      </p>
      <div className="flex flex-wrap items-center gap-4">
        <Button to="/" variant="primary">Kembali ke beranda</Button>
        <Button to="/#projects" variant="outline">Lihat proyek</Button>
      </div>
    </div>
  );
}
