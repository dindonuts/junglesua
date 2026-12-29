// Tambah materi: satu baris "Judul|Penjelasan|Yang dihindari" di bawah kategorinya. Kategori baru diawali #
const DATA=`
#🔥 Api
Segitiga api|Api butuh panas, bahan bakar, dan oksigen. Hilangkan satu agar padam.|Menyiram minyak terbakar dengan air
Api unggun aman|Nyalakan hanya di tempat berizin, jauh dari tenda, siapkan air.|Meninggalkan bara yang masih hangat
APAR|Tarik pin, arahkan ke pangkal api, tekan, sapukan. Cek kelas APAR.|Melawan api besar sendirian
Kompor camping|Pakai di tempat rata dan terbuka, cek sambungan.|Memasak di dalam tenda
Karbon monoksida|Gas tak berbau dari pembakaran; bisa membunuh.|Menyalakan arang di ruang tertutup
Kebocoran gas|Buka ventilasi, keluar, minta bantuan dari luar.|Menekan sakelar atau menyalakan korek
Korek api|Simpan kering dan jauh dari anak.|Menaruh korek gas di tempat panas
Asap kebakaran|Merunduk di bawah asap dan segera keluar.|Kembali mengambil barang
Pakaian terbakar|Berhenti, jatuhkan badan, berguling.|Berlari
Karhutla|Jauhi asap dan laporkan ke 112 atau pemadam 113.|Membakar lahan atau sampah
#⛺ Tempat berlindung
Lokasi tenda|Pilih tanah rata, tinggi, dan resmi.|Berkemah di tepi sungai
Dahan jatuh|Periksa pohon di atas sebelum mendirikan tenda.|Berteduh di bawah dahan mati
Pakaian berlapis|Lapisan dalam menyerap keringat, tengah menghangatkan, luar menahan hujan.|Memakai katun basah semalaman
Alas tidur|Matras mengurangi panas yang hilang ke tanah.|Tidur langsung di tanah
Selimut darurat|Memantulkan panas tubuh dan menahan angin.|Menganggapnya pengganti baju kering
Kantong tidur|Pilih sesuai suhu nyaman, bukan suhu ekstrem.|Menyimpannya dalam keadaan lembap
Hipotermia|Menggigil, linglung, bicara pelo. Keringkan, hangatkan, panggil bantuan.|Menggosok anggota tubuh atau memberi alkohol
Petir|Masuk bangunan atau mobil beratap logam.|Berdiri di lapangan atau dekat pohon tunggal
Jas hujan|Jaga badan tetap kering sebelum kedinginan.|Menunda memakainya
Simpul tenda|Simpul pangkal dan bowline berguna untuk tali tenda.|Memakai tali biasa untuk menahan orang
#💧 Air
Air jernih|Jernih belum tentu aman diminum.|Langsung minum dari sungai
Merebus air|Didihkan bergolak minimal 1 menit; di atas 2.000 m, 3 menit.|Mengira rebusan menghilangkan bahan kimia
Filter air|Periksa apa yang disaring; banyak filter tidak menahan virus.|Menganggap semua filter sama
Klorin|Ikuti label produk dan waktu tunggunya.|Menebak takaran
Penyimpanan air|Wadah bersih, tertutup, diberi tanggal.|Memakai bekas wadah bahan kimia
Air hujan|Tampung bersih lalu olah sebelum diminum.|Meminumnya tanpa pengolahan
Air banjir|Bisa berisi limbah dan bahan kimia.|Meminum atau bermain di dalamnya
Dehidrasi|Haus, urine pekat, pusing: minum dan beristirahat.|Menunggu sampai sangat haus
Oralit|Larutkan sesuai takaran air pada kemasan.|Mengira-ngira takaran
Cuci tangan|Sabun dan air mengalir minimal 20 detik.|Hanya membilas jari
#🌱 Pangan dan kebun
Gizi seimbang|Makanan pokok, lauk, sayur, buah, dan air.|Hanya makan mi instan
Simpan makanan|Pisahkan mentah dan matang.|Membiarkan lauk lama di suhu ruang
Makanan basi|Cek tanggal, bau, dan kemasan kembung.|Mencicipi makanan yang mencurigakan
Jamur liar|Jangan dimakan tanpa identifikasi pasti dari ahli.|Percaya warna atau aplikasi foto
Tanaman beracun|Amati tanpa menyentuh bila tak dikenal.|Mencicipi untuk menguji
Tanah subur|Gembur, berbahan organik, air tidak menggenang.|Memakai pot tanpa lubang
Kompos|Campur bahan hijau dan cokelat, jaga lembap.|Memasukkan daging dan minyak
Menyemai|Benih butuh air, suhu sesuai, dan udara.|Merendam media terus-menerus
Kebun pot|Cabai, kangkung, dan kemangi cocok untuk pemula.|Menaruh di tempat tanpa cahaya
Hama kebun|Periksa bawah daun dan buang yang terserang.|Menyemprot pestisida sembarangan
#🩹 Pertolongan pertama
Cek bahaya|Pastikan aman, cek respons dan napas, hubungi 112 atau 119.|Menolong tanpa melihat sekitar
RJP|Tak sadar dan tak bernapas normal: tekan tengah dada kuat dan cepat, 100–120 per menit.|Menunda menelepon bantuan
AED|Nyalakan dan ikuti instruksi suaranya.|Menyentuh korban saat kejut diberikan
Perdarahan|Tekan kuat dan terus dengan kain bersih.|Mencabut benda yang tertancap
Luka bakar|Aliri air sejuk 20 menit, tutup longgar.|Mengoles odol atau mentega
Tersedak|Usia di atas 1 tahun: 5 tepukan punggung, lalu 5 hentakan perut, ulangi; panggil bantuan.|Memakai hentakan perut pada bayi
Gigitan ular|Tenangkan, jangan gerakkan bagian tergigit, segera ke RS.|Menyayat, mengisap, atau mengikat kencang
Kejang|Jauhkan benda keras, miringkan setelah kejang reda; lebih 5 menit panggil 119.|Memasukkan benda ke mulut
Mimisan|Duduk condong ke depan, pencet hidung bagian lunak 10–15 menit.|Mendongakkan kepala
Heatstroke|Panas tinggi dan linglung: panggil 119 dan dinginkan segera.|Memberi minum orang yang tidak sadar
#🧭 Navigasi
Rencana perjalanan|Beri tahu rute dan jam pulang pada seseorang.|Pergi tanpa kabar
Kompas|Jarum merah menunjuk utara magnet.|Membaca dekat benda logam
Membaca peta|Cek legenda, skala, dan arah utara.|Mengabaikan skala
Garis kontur|Garis rapat berarti lereng curam.|Memilih jalur hanya karena pendek
Koordinat|Lintang dan bujur menunjukkan posisi; bagikan ke penolong.|Memberi lokasi samar
GPS|Unduh peta luring dan bawa daya cadangan.|Bergantung pada satu ponsel
Saat tersesat|Berhenti, tenang, hubungi bantuan, tetap di tempat aman.|Terus berjalan tanpa arah
Peluit|Tiga tiupan adalah tanda minta tolong.|Hanya berteriak sampai lelah
Landmark|Ingat penanda dan sesekali lihat ke belakang.|Mengandalkan ingatan saat gelap
Kabut|Kurangi gerak bila jalur tak terlihat.|Memotong jalur
#🌋 Bencana Indonesia
Gempa|Merunduk, lindungi kepala, berpegangan.|Berlari saat guncangan kuat
Tsunami|Gempa kuat atau lama di pantai: segera ke tempat tinggi.|Menunggu sirene
Banjir bandang|Air keruh tiba-tiba: jauhi sungai.|Menyeberangi arus
Longsor|Waspadai retakan tanah saat hujan lebat.|Bertahan di bawah lereng retak
Gunung api|Ikuti zona bahaya PVMBG; pakai masker saat abu.|Masuk zona larangan
Angin kencang|Masuk bangunan kokoh, jauhi kaca.|Berteduh di bawah baliho
Info resmi|Pantau BMKG, BNPB, dan BPBD.|Menyebarkan kabar belum jelas
Tas siaga|Air, makanan, senter, obat, dokumen, radio.|Membiarkan isinya kedaluwarsa
Titik kumpul|Sepakati tempat dan kontak keluarga.|Baru merencanakan saat kejadian
Evakuasi|Utamakan nyawa; bantu lansia dan anak bila aman.|Kembali sebelum dinyatakan aman
#🐒 Alam dan satwa
Ekosistem|Makhluk hidup dan lingkungannya saling bergantung.|Mengambil isi alam sembarangan
Rantai makanan|Energi berpindah dari tumbuhan ke pemakan.|Menganggap predator tak berguna
Satwa liar|Amati dari jauh dan beri jalan pergi.|Memberi makan
Satwa dilindungi|Laporkan perdagangan ke BKSDA.|Membeli atau memelihara
Nyamuk|Pakai repelan sesuai label dan baju panjang.|Membiarkan air menggenang
Lebah|Menjauh dengan cepat dan berlindung di dalam.|Mengganggu sarang
Zoonosis|Penyakit bisa menular dari hewan; cuci luka 15 menit dan berobat.|Mengabaikan gigitan atau cakaran
Jejak satwa|Catat bentuk dan ukuran tanpa mengikutinya.|Melacak sampai ke sarang
Sampah|Bawa pulang semua sampah.|Menimbun sisa makanan di hutan
Memancing lestari|Patuhi aturan setempat.|Memakai racun atau setrum
#🏠 Keterampilan rumah
Listrik aman|Matikan sumber sebelum memeriksa; panggil teknisi.|Memegang colokan dengan tangan basah
Menumpuk stopkontak|Bagi beban dan cek kabel panas.|Menyambung steker bertingkat
Memasak nasi|Cuci beras, takar air, masak sampai tanak.|Membiarkan nasi lama tidak hangat
Mencuci pakaian|Pisahkan warna dan baca label.|Mencampur pemutih dengan pembersih lain
Menjahit kancing|Tembus lubang beberapa kali lalu simpul kuat.|Meninggalkan jarum sembarangan
Membersihkan rumah|Buka ventilasi dan baca label.|Mencampur bahan kimia
Alat rumah|Pilih alat yang sesuai dan simpan rapi.|Memakai alat rusak
Anggaran|Catat pemasukan, kebutuhan, dan tabungan.|Belanja tanpa rencana
Dokumen penting|Simpan salinan digital dan kedap air.|Menaruh semua di satu tempat
Keracunan|Hubungi tenaga medis dan bawa kemasannya.|Memaksa muntah
#🧠 Keterampilan diri
Kelola waktu|Tulis tugas dan urutkan prioritas.|Mengerjakan semua sekaligus
Komunikasi|Dengarkan, lalu sampaikan dengan jelas.|Memotong pembicaraan
Pecahkan masalah|Kenali masalah, cari pilihan, coba, evaluasi.|Langsung menyimpulkan
Keputusan darurat|Berhenti sejenak, nilai bahaya, pilih yang paling aman.|Ikut panik
Kelola stres|Tarik napas pelan, istirahat, cerita pada orang tepercaya.|Memendam sendirian
Melapor darurat|Sebut lokasi, kejadian, jumlah korban; ikuti petugas.|Menutup telepon terlalu cepat
Kerja tim|Bagi peran dan saling cek.|Berpencar tanpa kesepakatan
Privasi digital|Pakai sandi unik dan verifikasi dua langkah.|Membagikan kode OTP
Cek fakta|Periksa sumber dan tanggal.|Percaya judul saja
Tidur cukup|Istirahat membantu fokus dan keselamatan.|Berkendara saat mengantuk
`;

