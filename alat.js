/* DAFTAR ALAT DAN PERAN. Menu atas, halaman depan, pencarian, halaman tiap alat, dan kaki halaman dibuat dari berkas ini.

   Menambah alat   : salin satu blok { ... } di bagian "alat", ganti isinya, simpan.
   Menambah peran  : tambah satu baris di bagian "peran", lalu tulis id-nya pada alat yang sesuai.
   pendaftaran     : "tutup" mematikan semua tombol Daftar di website; "buka" menyalakannya. Sesudah diganti: node situs-buat.js.
   formulir        : "adm" = hanya Administrasi Guru; "semua" = satu formulir untuk semua alat (baru boleh sesudah servernya dipasang).
   status "siap"   : tombol Buka muncul dan memakai alamat di "buka".
   status "nanti"  : tertulis Sedang Disiapkan, halaman keterangannya tetap dapat dibaca.
   ikon            : nama berkas di img/ikon (tanpa .webp).   latar : warna muda di belakang ikon. */
window.PORTAL = {

  pendaftaran: 'buka',
  formulir: 'semua',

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
      bisa: ['Presensi Cukup dengan Mengetuk Nama', 'Nilai Akhir Dihitung Otomatis', 'Rekap PDF dan Excel'],
      perangkat: 'HP dan Laptop', internet: 'Sesekali', hasil: 'PDF, Excel',
      utama: 'hp', halaman: 'administrasi.html', cari: 'absen absensi presensi kehadiran jurnal rapor siswa android'
    },
    {
      id: 'generator-soal', kerja: 'Membuat Soal', nama: 'Generator Soal', jenis: 'Generator', status: 'siap', ikon: 'memo', latar: '#FFE291',
      peran: ['guru', 'kurikulum'],
      ket: 'Soal SMA, kunci, dan kisi-kisi siap. Anda tinggal memeriksa.',
      bisa: ['Naskah Soal dan Paket B', 'Kunci dan Pembahasan', 'Kisi-Kisi dan Kartu Soal', 'Lembar Jawaban'],
      jenjang: 'Khusus SMA',
      perangkat: 'Disarankan Laptop', internet: 'Diperlukan', hasil: 'Word',
      buka: 'buka-soal.html', cari: 'ujian asas asts ulangan bank soal sma'
    },
    {
      id: 'generator-prompt', kerja: 'Menyiapkan LKPD dan Slide', nama: 'Prompt Perangkat', jenis: 'Generator', status: 'nanti', ikon: 'light_bulb', latar: '#D8CCFF',
      peran: ['guru'],
      ket: 'Bingung menulis perintah AI? Salin yang sudah jadi.',
      bisa: ['LKPD Praktik dan Bahan Ajar', 'Bank Soal', 'Slide Presentasi dan Naskah Video', 'Permainan Belajar'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'Teks Siap Salin', cari: 'chatgpt gemini ai lkpd video game slide'
    },
    {
      id: 'modul-ajar', kerja: 'Menyusun Modul Ajar', nama: 'Modul Ajar', jenis: 'Generator', status: 'siap', ikon: 'open_book', latar: '#B5EFD0',
      peran: ['guru', 'kurikulum'],
      ket: 'Dari satu materi menjadi modul ajar lengkap dalam Word.',
      bisa: ['LKPD, Asesmen, dan Rubrik', 'Prota, Promes, dan Kalender', 'Enam Jenjang, SD sampai MA'],
      perangkat: 'Disarankan Laptop', internet: 'Diperlukan', hasil: 'Word',
      utama: 'laptop', halaman: 'modul-ajar.html', cari: 'rpp atp cp tp kbc madrasah merdeka prota promes kalender'
    },
    {
      id: 'kumpul-tugas', kerja: 'Mengumpulkan Tugas', nama: 'Kumpul Tugas', jenis: 'Aplikasi', status: 'nanti', ikon: 'inbox_tray', latar: '#FFC7D6',
      peran: ['guru'],
      ket: 'Siapa belum mengumpulkan? Langsung terlihat.',
      bisa: ['Materi per Kelas', 'Tugas Dikirim dengan Nama dan PIN', 'Rekap Sudah dan Belum Mengumpulkan', 'Nilai dan Komentar'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'Rekap CSV', cari: 'tugas daring pengumpulan pr materi'
    },
    {
      id: 'kokurikuler', kerja: 'Menyusun Kokurikuler', nama: 'Modul Kokurikuler', jenis: 'Generator', status: 'nanti', ikon: 'puzzle_piece', latar: '#FFCFB0',
      peran: ['kurikulum', 'guru'],
      ket: 'Rencana kokurikuler sesuai panduan, tidak mulai dari nol.',
      bisa: ['Lintas Disiplin Ilmu', 'Tujuh Kebiasaan Anak Indonesia Hebat', 'Bentuk Kegiatan Lainnya'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'Word', cari: 'p5 projek g7kaih kebiasaan'
    },
    {
      id: 'prompt-modul', kerja: 'Mengunduh Format Modul', nama: 'Prompt Modul Ajar', jenis: 'Berkas', status: 'nanti', ikon: 'open_file_folder', latar: '#BFE2FF',
      peran: ['guru', 'kurikulum'],
      ket: 'Isi bagian yang kosong, modul ajar Anda mulai terbentuk.',
      bisa: ['SD, SMP, dan SMA', 'MI, MTs, dan MA', 'Disertai Satu Contoh Terisi'],
      perangkat: 'Laptop', internet: 'Saat Mengunduh', hasil: 'Berkas Word', cari: 'unduhan format template chatgpt gemini'
    },
    {
      id: 'absensi-siswa', kerja: 'Memindai Kehadiran', nama: 'Presensi Siswa', jenis: 'Aplikasi', status: 'nanti', ikon: 'identification_card', latar: '#FFE291',
      peran: ['operator', 'kesiswaan', 'wali'],
      ket: 'Satu pindaian kartu, orang tua dapat melihat kehadirannya.',
      bisa: ['Pindai dengan Kamera atau Alat Pemindai', 'Izin Pulang karena Sakit atau Keperluan', 'Halaman Khusus Orang Tua', 'Rekap Harian dan Cetak Kartu'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'Rekap, Kartu', cari: 'barcode qr nisn gerbang absen absensi presensi kehadiran orang tua'
    },
    {
      id: 'cari-siswa', kerja: 'Mencari Data Siswa', nama: 'Cari Siswa Dapodik', jenis: 'Berkas', status: 'nanti', ikon: 'magnifying_glass_tilted_left', latar: '#B5EFD0',
      peran: ['operator'],
      ket: 'Ketik satu nama, datanya muncul dari berkas Dapodik.',
      bisa: ['Membaca Berkas Excel Dapodik', 'Tanpa Internet dan tanpa Memasang', 'Data Tetap di Komputer Anda'],
      perangkat: 'Laptop', internet: 'Tidak Perlu', hasil: 'Data Siswa', cari: 'nisn nik peserta didik excel pencarian'
    },
    {
      id: 'inventaris', kerja: 'Mencatat Barang', nama: 'Inventaris Sekolah', jenis: 'Aplikasi', status: 'nanti', ikon: 'package', latar: '#B2EAF0',
      peran: ['sarana', 'operator'],
      ket: 'Setiap barang berlabel QR, setiap peminjam tercatat.',
      bisa: ['Label QR untuk Setiap Barang', 'Peminjaman dan Pengembalian', 'Pemeriksaan Stok', 'Nilai Kerusakan Gedung'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'PDF, Excel', cari: 'barang aset sarpras gedung ruangan qr pinjam'
    },
    {
      id: 'ambalan', kerja: 'Mengurus Pramuka', nama: 'Administrasi Ambalan', jenis: 'Aplikasi', status: 'nanti', ikon: 'tent', latar: '#D8CCFF',
      peran: ['kesiswaan'],
      ket: 'Surat, kas, dan data anggota Pramuka tidak lagi tercecer.',
      bisa: ['Data Anggota dan Sangga', 'Presensi dan Kegiatan', 'Surat, Arsip, dan Inventaris', 'Kas Ambalan'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'Laporan', cari: 'pramuka gudep pembina ekstrakurikuler'
    },
    {
      id: 'lomba', kerja: 'Mencetak Sertifikat', nama: 'Lomba dan Sertifikat', jenis: 'Aplikasi', status: 'nanti', ikon: 'trophy', latar: '#FFC7D6',
      peran: ['kesiswaan'],
      ket: 'Peserta mendaftar sendiri, sertifikatnya siap dicetak.',
      bisa: ['Formulir Pendaftaran', 'Pemeriksaan Nama Peserta', 'Sertifikat PDF per Peserta'],
      perangkat: 'HP dan Laptop', internet: 'Diperlukan', hasil: 'PDF', cari: 'panitia kegiatan formulir piagam lkbb'
    },
    {
      id: 'perpustakaan', kerja: 'Meminjamkan Buku', nama: 'Perpustakaan', jenis: 'Aplikasi', status: 'nanti', ikon: 'books', latar: '#FFCFB0',
      peran: ['pustaka'],
      ket: 'Setiap buku yang dipinjam ada jejaknya.',
      bisa: ['Data Buku', 'Data Anggota', 'Peminjaman dan Pengembalian'],
      perangkat: 'Laptop', internet: 'Jaringan Sekolah', hasil: 'Laporan', cari: 'buku pinjam literasi anggota'
    }
  ],

  kabar: [
    { tanggal: '2026-12-28', alat: 'administrasi', isi: 'Tujuh video tutorial Administrasi Guru sudah dapat ditonton.' },
    { tanggal: '2026-12-25', alat: 'generator-soal', isi: 'Generator Soal kini terbuka untuk guru SMA.' },
    { tanggal: '2026-12-25', alat: 'modul-ajar',   isi: 'Modul ajar di Word kini rapi hingga tanda tangannya.' },
    { tanggal: '2026-12-24', alat: 'modul-ajar',   isi: 'Bloom atau SOLO? Kini Anda yang memilih taksonominya.' },
    { tanggal: '2026-12-24', alat: 'administrasi', isi: 'Demo Administrasi Guru dapat dicoba langsung di browser.' }
  ]
};
