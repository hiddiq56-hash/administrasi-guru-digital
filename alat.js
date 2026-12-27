/* DAFTAR ALAT DAN PERAN. Menu atas, halaman depan, pencarian, halaman tiap alat, dan kaki halaman dibuat dari berkas ini.

   Menambah alat   : salin satu blok { ... } di bagian "alat", ganti isinya, simpan.
   Menambah peran  : tambah satu baris di bagian "peran", lalu tulis id-nya pada alat yang sesuai.
   pendaftaran     : "tutup" mematikan semua tombol Daftar di website; "buka" menyalakannya. Sesudah diganti: node situs-buat.js.
   status "siap"   : tombol Buka muncul dan memakai alamat di "buka".
   status "nanti"  : tertulis Sedang Disiapkan, halaman keterangannya tetap dapat dibaca.
   ikon            : nama berkas di img/ikon (tanpa .webp).   latar : warna muda di belakang ikon. */
window.PORTAL = {

  pendaftaran: 'tutup',

  peran: [
    { id: 'guru',      nama: 'Guru',              ikon: 'graduation_cap', ket: 'Lebih banyak waktu untuk siswa, lebih sedikit untuk berkas.' },
    { id: 'wali',      nama: 'Wali Kelas',        ikon: 'backpack', ket: 'Siapa yang mulai jarang hadir? Ketahui lebih awal.' },
    { id: 'operator',  nama: 'Operator Sekolah',  ikon: 'laptop', ket: 'Data siswa ditemukan tanpa menggulir ratusan baris Excel.' },
    { id: 'kurikulum', nama: 'Wakasek Kurikulum', ikon: 'spiral_calendar', ket: 'Dari modul ajar hingga soal ujian, semuanya dalam Word.' },
    { id: 'kesiswaan', nama: 'Wakasek Kesiswaan', ikon: 'megaphone', ket: 'Kehadiran, Pramuka, dan lomba tanpa tumpukan kertas.' },
    { id: 'sarana',    nama: 'Wakasek Sarana',    ikon: 'toolbox', ket: 'Siapa yang meminjam proyektor? Catatannya ada di sini.' },
    { id: 'pustaka',   nama: 'Pustakawan',        ikon: 'blue_book', ket: 'Buku mana yang belum kembali? Periksa di sini.' }
  ],

  alat: [
    {
      id: 'administrasi', kerja: 'Mengabsen dan Menilai', nama: 'Administrasi Guru', jenis: 'Aplikasi', status: 'siap', ikon: 'clipboard', latar: '#BFE2FF',
      peran: ['guru', 'wali'],
      ket: 'Presensi, jurnal, dan nilai selesai begitu bel berbunyi.',
      bisa: ['Presensi cukup dengan mengetuk nama', 'Nilai akhir dihitung otomatis', 'Rekap PDF dan Excel'],
      perangkat: 'HP dan laptop', internet: 'Sesekali', hasil: 'PDF, Excel',
      utama: 'hp', halaman: 'administrasi.html', cari: 'absen absensi presensi kehadiran jurnal rapor siswa android'
    },
    {
      id: 'generator-soal', kerja: 'Membuat Soal', nama: 'Generator Soal', jenis: 'Generator', status: 'siap', ikon: 'memo', latar: '#FFE291',
      peran: ['guru', 'kurikulum'],
      ket: 'Soal SMA, kunci, dan kisi-kisi siap. Anda tinggal memeriksa.',
      bisa: ['Naskah soal dan paket B', 'Kunci dan pembahasan', 'Kisi-kisi dan kartu soal', 'Lembar jawaban'],
      jenjang: 'Khusus SMA',
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Word',
      buka: 'buka-soal.html', cari: 'ujian asas asts ulangan bank soal sma'
    },
    {
      id: 'generator-prompt', kerja: 'Menyiapkan LKPD dan Slide', nama: 'Prompt Perangkat', jenis: 'Generator', status: 'nanti', ikon: 'light_bulb', latar: '#D8CCFF',
      peran: ['guru'],
      ket: 'Bingung menulis perintah AI? Salin yang sudah jadi.',
      bisa: ['LKPD praktik dan bahan ajar', 'Bank soal', 'Slide presentasi dan naskah video', 'Permainan belajar'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Teks siap salin', cari: 'chatgpt gemini ai lkpd video game slide'
    },
    {
      id: 'modul-ajar', kerja: 'Menyusun Modul Ajar', nama: 'Modul Ajar', jenis: 'Generator', status: 'siap', ikon: 'open_book', latar: '#B5EFD0',
      peran: ['guru', 'kurikulum'],
      ket: 'Dari satu materi menjadi modul ajar lengkap dalam Word.',
      bisa: ['LKPD, asesmen, dan rubrik', 'Prota, Promes, dan kalender', 'Enam jenjang, SD sampai MA'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Word',
      utama: 'laptop', halaman: 'modul-ajar.html', cari: 'rpp atp cp tp kbc madrasah merdeka prota promes kalender'
    },
    {
      id: 'kumpul-tugas', kerja: 'Mengumpulkan Tugas', nama: 'Kumpul Tugas', jenis: 'Aplikasi', status: 'nanti', ikon: 'inbox_tray', latar: '#FFC7D6',
      peran: ['guru'],
      ket: 'Siapa belum mengumpulkan? Langsung terlihat.',
      bisa: ['Materi per kelas', 'Tugas dikirim dengan nama dan PIN', 'Rekap sudah dan belum mengumpulkan', 'Nilai dan komentar'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Rekap CSV', cari: 'tugas daring pengumpulan pr materi'
    },
    {
      id: 'kokurikuler', kerja: 'Menyusun Kokurikuler', nama: 'Modul Kokurikuler', jenis: 'Generator', status: 'nanti', ikon: 'puzzle_piece', latar: '#FFCFB0',
      peran: ['kurikulum', 'guru'],
      ket: 'Rencana kokurikuler sesuai panduan, tidak mulai dari nol.',
      bisa: ['Lintas disiplin ilmu', 'Tujuh Kebiasaan Anak Indonesia Hebat', 'Bentuk kegiatan lainnya'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Word', cari: 'p5 projek g7kaih kebiasaan'
    },
    {
      id: 'prompt-modul', kerja: 'Mengunduh Format Modul', nama: 'Prompt Modul Ajar', jenis: 'Berkas', status: 'nanti', ikon: 'open_file_folder', latar: '#BFE2FF',
      peran: ['guru', 'kurikulum'],
      ket: 'Isi bagian yang kosong, modul ajar Anda mulai terbentuk.',
      bisa: ['SD, SMP, dan SMA', 'MI, MTs, dan MA', 'Disertai satu contoh terisi'],
      perangkat: 'Laptop', internet: 'Saat mengunduh', hasil: 'Berkas Word', cari: 'unduhan format template chatgpt gemini'
    },
    {
      id: 'absensi-siswa', kerja: 'Memindai Kehadiran', nama: 'Presensi Siswa', jenis: 'Aplikasi', status: 'nanti', ikon: 'identification_card', latar: '#FFE291',
      peran: ['operator', 'kesiswaan', 'wali'],
      ket: 'Satu pindaian kartu, orang tua dapat melihat kehadirannya.',
      bisa: ['Pindai dengan kamera atau alat pemindai', 'Izin pulang karena sakit atau keperluan', 'Halaman khusus orang tua', 'Rekap harian dan cetak kartu'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Rekap, kartu', cari: 'barcode qr nisn gerbang absen absensi presensi kehadiran orang tua'
    },
    {
      id: 'cari-siswa', kerja: 'Mencari Data Siswa', nama: 'Cari Siswa Dapodik', jenis: 'Berkas', status: 'nanti', ikon: 'magnifying_glass_tilted_left', latar: '#B5EFD0',
      peran: ['operator'],
      ket: 'Ketik satu nama, datanya muncul dari berkas Dapodik.',
      bisa: ['Membaca berkas Excel Dapodik', 'Tanpa internet dan tanpa memasang', 'Data tetap di komputer Anda'],
      perangkat: 'Laptop', internet: 'Tidak perlu', hasil: 'Data siswa', cari: 'nisn nik peserta didik excel pencarian'
    },
    {
      id: 'inventaris', kerja: 'Mencatat Barang', nama: 'Inventaris Sekolah', jenis: 'Aplikasi', status: 'nanti', ikon: 'package', latar: '#B2EAF0',
      peran: ['sarana', 'operator'],
      ket: 'Setiap barang berlabel QR, setiap peminjam tercatat.',
      bisa: ['Label QR untuk setiap barang', 'Peminjaman dan pengembalian', 'Pemeriksaan stok', 'Nilai kerusakan gedung'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'PDF, Excel', cari: 'barang aset sarpras gedung ruangan qr pinjam'
    },
    {
      id: 'ambalan', kerja: 'Mengurus Pramuka', nama: 'Administrasi Ambalan', jenis: 'Aplikasi', status: 'nanti', ikon: 'tent', latar: '#D8CCFF',
      peran: ['kesiswaan'],
      ket: 'Surat, kas, dan data anggota Pramuka tidak lagi tercecer.',
      bisa: ['Data anggota dan sangga', 'Presensi dan kegiatan', 'Surat, arsip, dan inventaris', 'Kas ambalan'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'Laporan', cari: 'pramuka gudep pembina ekstrakurikuler'
    },
    {
      id: 'lomba', kerja: 'Mencetak Sertifikat', nama: 'Lomba dan Sertifikat', jenis: 'Aplikasi', status: 'nanti', ikon: 'trophy', latar: '#FFC7D6',
      peran: ['kesiswaan'],
      ket: 'Peserta mendaftar sendiri, sertifikatnya siap dicetak.',
      bisa: ['Formulir pendaftaran', 'Pemeriksaan nama peserta', 'Sertifikat PDF per peserta'],
      perangkat: 'HP dan laptop', internet: 'Diperlukan', hasil: 'PDF', cari: 'panitia kegiatan formulir piagam lkbb'
    },
    {
      id: 'perpustakaan', kerja: 'Meminjamkan Buku', nama: 'Perpustakaan', jenis: 'Aplikasi', status: 'nanti', ikon: 'books', latar: '#FFCFB0',
      peran: ['pustaka'],
      ket: 'Setiap buku yang dipinjam ada jejaknya.',
      bisa: ['Data buku', 'Data anggota', 'Peminjaman dan pengembalian'],
      perangkat: 'Laptop', internet: 'Jaringan sekolah', hasil: 'Laporan', cari: 'buku pinjam literasi anggota'
    }
  ],

  kabar: [
    { tanggal: '2026-12-25', alat: 'generator-soal', isi: 'Generator Soal kini terbuka untuk guru SMA.' },
    { tanggal: '2026-12-25', alat: 'modul-ajar',   isi: 'Modul ajar di Word kini rapi hingga tanda tangannya.' },
    { tanggal: '2026-12-24', alat: 'modul-ajar',   isi: 'Bloom atau SOLO? Kini Anda yang memilih taksonominya.' },
    { tanggal: '2026-12-24', alat: 'administrasi', isi: 'Demo Administrasi Guru dapat dicoba langsung di browser.' }
  ]
};
