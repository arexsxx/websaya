// Isi links.website, links.figma, dan links.github dengan URL lengkap (https://...).
// Biarkan kosong jika belum tersedia; tombol hanya muncul untuk URL HTTP/HTTPS yang valid.
export const detailProjects = [
  {
    id: "brocleanx",
    title: "Brocleanx: Website Layanan Perawatan Sepatu",
    role: "UI/UX Designer & Web Developer",
    timeline: "2026",
    tech: "Next.js, Supabase, Vercel",
    platform: "Website responsif",
    heroImage: "/assets/images/brocleanx/brocleanx4.webp",
    links: { website: "https://www.brocleanx.my.id/", figma: "", github: "" },
    caseStudy: {
      context: "Proyek klien yang saya kerjakan secara mandiri untuk Brocleanx, layanan perawatan sepatu di Yogyakarta. Website menyajikan informasi layanan dan jalur konsultasi melalui WhatsApp.",
      contribution: "Saya bertanggung jawab atas desain UI/UX dan pengembangan website, mencakup penyajian paket layanan, layout responsif, serta akses langsung ke admin melalui WhatsApp.",
      decisions: [
        { title: "Memperjelas pilihan layanan", description: "Paket Medium, Deep, Hard, dan Express ditampilkan bersama informasi harga agar calon pelanggan dapat membandingkan pilihan sebelum berkonsultasi." },
        { title: "Menghubungkan konsultasi ke WhatsApp", description: "Tombol pemesanan mengarahkan pengguna ke admin melalui WhatsApp, sehingga konsultasi dapat dilanjutkan setelah pengguna membaca informasi layanan." },
      ],
      outcome: { title: "Landing page dengan jalur konsultasi langsung", description: "Hasil proyek berupa website responsif yang menyajikan paket perawatan sepatu dan akses WhatsApp. Fokus solusi terletak pada kejelasan informasi sebelum pelanggan menghubungi admin." },
    },

    overview:
      "Website Brocleanx membantu calon pelanggan di Yogyakarta mengenali layanan perawatan sepatu, membandingkan paket dan harga, serta menghubungi admin melalui WhatsApp.",
    problem:
      "Banyak orang memiliki koleksi sepatu namun kesulitan merawatnya sendiri karena keterbatasan waktu, risiko kerusakan material jika dicuci dengan metode yang salah, serta kurangnya informasi mengenai tempat cuci sepatu yang terpercaya.",
    approach:
      "Tampilan yang bersih dipadukan dengan informasi paket dan harga yang mudah dibandingkan. Tombol WhatsApp memberi jalur langsung untuk berkonsultasi setelah calon pelanggan menemukan layanan yang sesuai.",

    features: [
      {
        title: "Pilihan Paket dan Harga",
        description:
          "Paket Medium, Deep, Hard, dan Express ditampilkan bersama harga agar pelanggan dapat membandingkan pilihan perawatan.",
        image: "/assets/images/brocleanx/brocleanx1.webp",
      },
      {
        title: "Tampilan Responsif",
        description:
          "Tata letak menyesuaikan ukuran layar agar informasi layanan tetap mudah dibaca melalui ponsel maupun desktop.",
        image: "/assets/images/brocleanx/brocleanx3.webp",
      },
      {
        title: "Konsultasi melalui WhatsApp",
        description:
          "Tombol konsultasi membuka percakapan dengan admin melalui WhatsApp untuk membahas kebutuhan perawatan sepatu.",
        image: "/assets/images/brocleanx/brocleanx2.webp",
      },
    ],

    nextProject: {
      name: "Kawaan",
      link: "/project/kawaan",
    },
  },
  {
    id: "kawaan",
    title: "Kawaan: Desain Aplikasi Perencanaan Karier",
    role: "UI Designer",
    timeline: "2025",
    tech: "Figma, Design System, User Research, Prototyping",
    platform: "Desain aplikasi mobile",
    heroImage: "/assets/images/kawaan/kawaan1.webp",
    links: { website: "", figma: "", github: "" },
    caseStudy: {
      context: "Proyek tim untuk kompetisi UI/UX tingkat nasional, berupa desain aplikasi perencanaan karier bagi pelajar SMA dan mahasiswa.",
      contribution: "Saya berperan sebagai UI Designer dalam tim, dengan tanggung jawab pada desain antarmuka aplikasi mobile. Proses riset dan pengujian yang dijelaskan dalam studi kasus ini merupakan bagian dari proses proyek tim.",
      decisions: [
        { title: "Memulai dari kebutuhan pengguna", description: "Wawancara dan survei menjadi dasar penyusunan persona serta user flow sebelum dilanjutkan ke wireframe dan prototype di Figma." },
        { title: "Membagi eksplorasi karier menjadi aktivitas bertahap", description: "Jalur karier personal, misi harian, dan jurnal memberi struktur pada eksplorasi diri. Poin XP serta streak menjadi elemen pendamping untuk aktivitas belajar." },
        { title: "Menguji alur pada prototype", description: "Prototype divalidasi melalui pengujian pengguna dengan fokus pada kemudahan navigasi dan kenyamanan visual." },
      ],
      outcome: { title: "Juara 1 kompetisi UI/UX tingkat nasional", description: "Kawaan meraih Juara 1 dalam kompetisi UI/UX yang diadakan Universitas Muhammadiyah Tangerang. Hasil desain mencakup prototype aplikasi perencanaan karier dengan pembelajaran bergamifikasi dan pendamping percakapan." },
    },
    overview:
      "Kawaan adalah desain aplikasi yang membantu pelajar SMA dan mahasiswa mengenali potensi diri serta merencanakan karier. Rancangannya menggabungkan jalur belajar, aktivitas harian, dan asisten percakapan.",
    problem:
      "Pelajar membutuhkan panduan untuk menghubungkan minat, pilihan studi, dan rencana karier. Tantangan desainnya adalah menyusun eksplorasi diri menjadi aktivitas yang terarah dan mudah diikuti secara mandiri.",
    approach:
      "Menggunakan metodologi Design Thinking yang dimulai dari riset mendalam melalui wawancara dan survei untuk memahami kebutuhan pengguna. Proses dilanjutkan dengan pembuatan user persona, user flow, wireframing, hingga high-fidelity prototype di Figma yang divalidasi langsung melalui pengujian pengguna untuk memastikan kemudahan navigasi dan kenyamanan visual.",
    features: [
      {
        title: "Jalur Karier Personal",
        description:
          "Alur pengenalan minat dan kekuatan diri menjadi titik awal bagi pengguna untuk menjelajahi pilihan karier.",
        image: "/assets/images/kawaan/kawaan3.webp",
      },
      {
        title: "Belajar dengan Misi dan Poin",
        description:
          "Kuis dan materi belajar dilengkapi poin XP serta streak harian untuk memberi penanda kemajuan pengguna.",
        image: "/assets/images/kawaan/kawaan4.webp",
      },
      {
        title: "Asisten Percakapan Dino",
        description:
          "Desain antarmuka asisten percakapan yang ramah, suportif, dan empatik untuk mendampingi diskusi pengembangan diri serta eksplorasi karier.",
        image: "/assets/images/kawaan/kawaan2.webp",
      },
      {
        title: "Jurnal dan Misi Harian",
        description:
          "Tampilan pencatatan harian dan papan misi terstruktur dengan lencana penghargaan untuk mendorong kebiasaan positif dan konsistensi.",
        image: "/assets/images/kawaan/kawaan1.webp",
      },
    ],
    nextProject: {
      name: "Rentverse",
      link: "/project/rentverse",
    },
  },
  {
    id: "rentverse",
    title: "Rentverse: Desain Aplikasi Penyewaan Properti",
    role: "UI/UX Designer",
    timeline: "2026",
    tech: "Figma, Design System, Prototyping",
    platform: "Desain aplikasi mobile",
    heroImage: "/assets/images/rentverse/main.webp",
    links: { website: "", figma: "", github: "" },
    caseStudy: {
      context: "Proyek kompetisi yang dikerjakan bersama tim, berupa desain aplikasi mobile untuk membantu pengguna mencari dan menyewa properti.",
      contribution: "Saya berperan sebagai UI/UX Designer dalam tim untuk merancang pengalaman pengguna dan antarmuka Rentverse. Studi kasus ini membahas alur autentikasi, pencarian dan filter, hingga booking pada rancangan aplikasi.",
      decisions: [
        { title: "Memudahkan akses awal", description: "Desain autentikasi dibuat minimal dengan pilihan OAuth agar pengguna memiliki jalur masuk yang ringkas sebelum menjelajahi properti." },
        { title: "Menyusun pencarian berdasarkan kebutuhan", description: "Filter lokasi, harga, dan ketersediaan membantu pengguna mempersempit pilihan. Alur booking dilanjutkan dari pemilihan jadwal sampai konfirmasi pembayaran." },
      ],
      outcome: { title: "Rancangan alur pencarian hingga booking", description: "Hasil desain mencakup layar autentikasi, pencarian dengan filter, dan pemesanan. Ketiga alur tersebut menyusun pengalaman penyewaan dalam satu aplikasi mobile." },
    },
    overview:
      "Rentverse adalah desain aplikasi penyewaan properti yang menghubungkan pencarian, pemeriksaan ketersediaan, dan pemesanan dalam satu alur.",
    problem:
      "Banyak pengguna mengalami kesulitan dalam menemukan platform penyewaan yang terpercaya dengan navigasi yang intuitif, proses transaksi yang rumit, serta kurangnya informasi detail mengenai ketersediaan barang atau properti yang ingin disewa.",
    approach:
      "Rancangan berfokus pada navigasi yang sederhana, informasi properti yang mudah dipindai, dan urutan pemesanan yang jelas. Filter membantu pengguna menyesuaikan pencarian dengan lokasi, harga, dan ketersediaan yang dibutuhkan.",
    features: [
      {
        title: "Alur Masuk yang Ringkas",
        description:
          "Layar masuk dirancang dengan pilihan OAuth untuk memberi pengguna cara mengakses aplikasi sebelum menjelajahi properti.",
        image: "/assets/images/rentverse/rent_auth.webp",
      },
      {
        title: "Pencarian Sesuai Kebutuhan",
        description:
          "Desain pencarian menyediakan filter lokasi, harga, dan ketersediaan untuk mempersempit pilihan properti.",
        image: "/assets/images/rentverse/search.webp",
      },
      {
        title: "Pemesanan Langkah demi Langkah",
        description:
          "Rancangan pemesanan menyusun pemilihan jadwal hingga konfirmasi pembayaran secara berurutan, sehingga langkah berikutnya mudah dikenali.",
        image: "/assets/images/rentverse/booking.webp",
      },
    ],
    nextProject: {
      name: "DaurCuan",
      link: "/project/DaurCuan",
    },
  },
  {
    id: "DaurCuan",
    title:
      "DaurCuan: Desain Aplikasi Pengelolaan Sampah",
    role: "UI/UX Designer",
    timeline: "2026",
    tech: "Figma, Design System, User Research, Prototyping",
    platform: "Desain aplikasi mobile",
    heroImage: "/assets/images/daurcuan/mainDaur.webp",
    links: { website: "", figma: "", github: "" },
    caseStudy: {
      context: "Proyek tim untuk kompetisi UI/UX, berupa desain platform pengelolaan sampah dengan dua peran pengguna: Feeder sebagai penyetor dan Hunter sebagai pengambil sampah.",
      contribution: "Saya berperan sebagai UI/UX Designer dalam tim untuk merancang pengalaman pengguna dan antarmuka DaurCuan. Tahapan Design Thinking, pengujian, dan iterasi yang dibahas merupakan bagian dari proses proyek tim.",
      decisions: [
        { title: "Menghubungkan penyetor dan pengambil sampah", description: "Pembagian peran Feeder dan Hunter membentuk alur pengumpulan sampah antarpengguna melalui pendekatan crowdsourcing." },
        { title: "Memberi alasan untuk kembali berpartisipasi", description: "Maskot virtual ScrapZilla, misi, poin, dan leaderboard menjadi bagian dari rancangan gamifikasi. Fitur redeem menghubungkan poin dengan pilihan reward." },
        { title: "Meninjau interaksi sebelum iterasi", description: "Usability testing dan analisis heatmap digunakan dalam proses desain untuk mengevaluasi interaksi pada prototype dan mendukung iterasi." },
      ],
      outcome: { title: "Juara 2 Nasional UI/UX Design", description: "DaurCuan meraih Juara 2 Nasional UI/UX Design. Hasil rancangan menggabungkan alur pengumpulan sampah antarpengguna, pemindai sampah, serta sistem gamifikasi dan penukaran reward." },
    },
    overview:
      "DaurCuan adalah desain aplikasi yang menghubungkan penyetor sampah (Feeder) dengan pengambil sampah (Hunter). Misi, maskot virtual, dan penukaran poin dirancang sebagai pendamping aktivitas pengelolaan sampah.",
    problem:
      "Kepedulian terhadap lingkungan perlu didukung akses pengumpulan sampah yang mudah dijangkau. Tantangan desainnya adalah mempertemukan penyetor dan pengambil sampah sekaligus memberi alasan bagi pengguna untuk berpartisipasi secara rutin.",
    approach:
      "Pendekatan desain difokuskan menggunakan kerangka kerja Design Thinking yang komprehensif mulai dari tahap Empathize, Define, Ideate, Prototype, hingga Usability Testing dan analisis heatmap untuk iterasi desain.",
    features: [
      {
        title: "Rancangan Pemindai Sampah",
        description:
          "Alur pemindaian dirancang agar pengguna dapat memotret sampah anorganik kering, lalu melihat hasil identifikasi dan estimasi poin.",
        image: "/assets/images/daurcuan/scan.webp",
      },
      {
        title: "Maskot Virtual ScrapZilla",
        description:
          "Mengubah aktivitas membuang sampah menjadi permainan dengan merawat, memberi makan, dan mengembangkan maskot virtual bernama 'ScrapZilla' lewat setoran sampah secara rutin.",
        image: "/assets/images/daurcuan/dino.webp",
      },
      {
        title: "Pengumpulan Sampah Antarpengguna",
        description:
          "Sistem logistik User-to-User yang fleksibel sebagai penghubung langsung antara Feeder (penyetor sampah) dan Hunter (pengambil sampah) tanpa perantara atau armada resmi.",
        image: "/assets/images/daurcuan/usertouser.webp",
      },
      {
        title: "Penukaran Poin",
        description:
          "Desain halaman penukaran poin menampilkan pilihan hadiah, seperti saldo dompet digital dan potongan harga, beserta alur penukarannya.",
        image: "/assets/images/daurcuan/redeem.webp",
      },
      {
        title: "Peringkat dan Tantangan Komunitas",
        description:
          "Sistem papan peringkat lokal dan challenge mingguan untuk memacu motivasi, kompetisi sehat, serta memberikan lencana penghargaan bagi pengguna.",
        image: "/assets/images/daurcuan/rank.webp",
      },
    ],
    nextProject: {
      name: "Brocleanx",
      link: "/project/brocleanx",
    },
  },
];
