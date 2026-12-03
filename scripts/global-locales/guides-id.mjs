import {
  AIRPORT_ROWS,
  CLIMATE_ROWS,
  INTERCITY_ROWS,
  SIZE_CLOTH_ROWS,
  SIZE_SHOE_ROWS,
} from './shared-facts.mjs';

export default {
  hub: {
    seoTitle: 'Kalkulator Wisata & Panduan Lokal Korea 2026 (10 Panduan) | FRUITS BASKET',
    seoDesc:
      'Kalkulator wisata Korea 2026 (Climate Card, Bandara Incheon, KTX/SRT/Bus, Konversi Ukuran Korea) serta panduan lokal Olive Young, Pop-up Seongsu, Piknik Hangang, dan Head Spa.',
    kicker: 'PANDUAN LOKAL KOREA 2026 · 4 KALKULATOR LIVE + 6 PANDUAN SEOUL',
    h1: 'Kalkulator Wisata Korea & Panduan Lokal Seoul 2026',
    lead: 'Hitung tarif transportasi resmi Korea 2026 dalam Rupiah, konversi ukuran baju & sepatu Korea, estimasi tax refund Olive Young, dan ikuti rute lokal Seoul bebas jebakan turis.',
    cards: {
      'seoul-climate-card-calculator': {
        tag: 'KALKULATOR TRANSIT',
        title: 'Kalkulator Climate Card vs T-money Seoul',
        desc: 'Hitung untung-rugi pass 1/2/3/5/7 hari, turun gratis Bandara Incheon (+₩4.750), dan info K-Pass.',
      },
      'incheon-airport-to-seoul-calculator': {
        tag: 'BANDARA INCHEON',
        title: 'Kalkulator Biaya & Waktu Bandara Incheon (T1/T2) → Seoul',
        desc: 'Bandingkan AREX All-Stop, Express, Bus ₩17.000, dan Taksi sesuai jumlah orang & jam mendarat.',
      },
      'korea-ktx-srt-bus-calculator': {
        tag: 'ANTARKOTA',
        title: 'Perbandingan Tarif KTX · SRT · Bus Ekspres (6 Kota)',
        desc: 'Tarif terintegrasi Sep 2026 ke Busan, Gangneung, Gyeongju, Jeonju, Daegu, dan Yeosu.',
      },
      'korean-clothing-size-converter': {
        tag: 'KONVERSI UKURAN',
        title: 'Konverter Ukuran Baju (44–88), Sepatu (mm) & Cincin KS Korea',
        desc: 'Ubah ukuran Korea 55/66/Free Size, sepatu 220–290mm, dan cincin KS ke US/UK/EU instan.',
      },
      'oliveyoung-shopping-guide': {
        tag: 'K-BEAUTY',
        title: 'Panduan Belanja Olive Young 2026: Paket 1+1 & Tax-Free Langsung',
        desc: '6 set 1+1 favorit warga lokal, kalkulator potongan pajak di kasir, dan tips toko flagship.',
      },
      'seoul-popup-stores': {
        tag: 'POP-UP SEOUL',
        title: 'Panduan Pop-Up Store Seongsu, The Hyundai Seoul & Hannam',
        desc: 'Cara antre tanpa nomor HP Korea, jam sepi hari kerja, dan tips dapat freebies.',
      },
      'where-korean-20s-hang-out': {
        tag: 'SPOT LOKAL 20AN',
        title: 'Top 3 Area Nongkrong Anak Muda Korea 20-an di Seoul (2026)',
        desc: 'Rute asli warga lokal di Seongsu, Yeonnam/Mangwon, dan Euljiro tanpa macet turis.',
      },
      'korean-couple-date-courses': {
        tag: 'RUTE KENCAN',
        title: '4 Rute Kencan Pasangan ala Korea di Seoul (14:00–21:00)',
        desc: 'Itinerary Seochon, Seongsu, Yeonnam, dan Hannam lengkap dengan kalkulator patungan.',
      },
      'hangang-picnic-guide': {
        tag: 'PIKNIK HANGANG',
        title: 'Panduan Piknik Sungai Han: Sewa Tikar, Ramyeon & 4 Taman',
        desc: 'Bandingkan Yeouido, Banpo, Ttukseom, Mangwon plus cara beli ayam goreng tanpa app Korea.',
      },
      'korean-head-spa-guide': {
        tag: 'HEAD SPA KOREA',
        title: 'Panduan Head Spa 15 Tahap Korea: Harga 2026 & Cara Booking',
        desc: 'Kisaran harga wajar ₩70.000–₩180.000, detail 15 langkah, dan tips booking turis asing.',
      },
    },
  },
  pages: {
    'seoul-climate-card-calculator': {
      seoTitle: 'Kalkulator Climate Card vs T-money Seoul (Tarif Resmi 2026) | FRUITS BASKET',
      seoDesc:
        'Hitung apakah Climate Card 1/2/3/5/7 hari lebih hemat daripada T-money di Seoul tahun 2026. Termasuk turun gratis di Bandara Incheon dan info pass 30 hari.',
      crumb: 'Climate Card',
      kicker: 'KALKULATOR TRANSIT SEOUL · 2026',
      h1: 'Kalkulator Climate Card vs T-money Seoul (Tarif 2026)',
      lead: 'Masukkan lama liburan dan rata-rata naik subway/bus per hari untuk langsung melihat mana yang lebih hemat dalam Won & Rupiah.',
      readTime: '3 mnt baca',
      tldr: [
        { lead: 'Pass turis 1–7 hari aktif:', body: '1 hari ₩5.000 · 2 hari ₩8.000 · 3 hari ₩10.000 · 5 hari ₩15.000 · 7 hari ₩20.000 (+₩3.000 kartu fisik baru).' },
        { lead: 'Gratis turun di Bandara Incheon dari Seoul:', body: 'Naik AREX All-Stop dari Seoul lalu tap keluar di T1/T2 gratis (hemat ₩4.750–₩5.350), tapi tidak bisa tap masuk DARI bandara.' },
        { lead: 'Pass 30 hari berakhir 30 Sep 2026:', body: 'Penduduk beralih ke K-Pass; wisatawan cukup pilih pass 1–7 hari atau T-money biasa.' },
      ],
      tableTitle: 'Tabel Titik Impas Climate Card 2026 (Subway Dasar ₩1.550)',
      tableHeaders: ['Durasi', 'Isi Pass', 'Dengan Kartu Baru', 'Jumlah Naik Agar Impas'],
      tableRows: CLIMATE_ROWS,
      tipsTitle: '3 Aturan Penting Sebelum Membeli',
      tips: [
        { num: '01', tag: 'LOKASI BELI', title: 'Beli di Pusat Informasi Stasiun Seoul atau CU / GS25', body: 'Kartu fisik (₩3.000) tersedia di stasiun Seoul, Myeongdong, atau Hongdae, lalu isi pass harian di mesin tiket stasiun.' },
        { num: '02', tag: 'RUTE PENGECUALIAN', title: 'Tidak Berlaku di Jalur Shinbundang, Bus Merah & GTX', body: 'Mencakup Subway Seoul Jalur 1–9 dan bus kota Seoul, namun jalur Shinbundang (DX) dan AREX Express dikecualikan.' },
        { num: '03', tag: 'STRATEGI HEMAT', title: 'Masuk Pakai T-money, Pulang Pakai Climate Card ke Bandara', body: 'Hari tiba pakai T-money dari Bandara Incheon ke hotel, lalu aktifkan pass 3–5 hari sampai hari kepulangan.' },
      ],
      phrases: [
        { key: 'climateBuy', meaning: 'Apakah ada kartu fisik Climate Card? Saya mau isi paket 3 hari.' },
        { key: 'climateReload', meaning: 'Apakah isi ulang Climate Card bisa pakai kartu kredit, atau tunai saja?' },
      ],
      faqs: [
        { q: 'Bisakah memakai Climate Card dari Bandara Incheon ke Seoul?', a: 'Tidak. Kartu tidak bisa tap masuk di stasiun Bandara Incheon T1/T2; hanya gratis saat tap keluar menuju bandara dari Seoul.' },
        { q: 'Apakah Climate Card berlaku di kereta cepat AREX Express?', a: 'Tidak, turun gratis di bandara hanya berlaku untuk kereta biasa AREX All-Stop.' },
        { q: 'Berapa kali naik supaya pass 3 hari balik modal?', a: 'Dengan kartu baru total ₩13.000: butuh 9 kali naik di dalam kota (3x/hari), atau cukup 5–6 kali saja jika digabung perjalanan pulang ke Bandara Incheon.' },
      ],
    },
    'incheon-airport-to-seoul-calculator': {
      seoTitle: 'Kalkulator Bandara Incheon (T1/T2) ke Seoul (Tarif 2026) | FRUITS BASKET',
      seoDesc:
        'Bandingkan biaya dan waktu tempuh 2026 dari Bandara Incheon T1/T2 ke Hongdae, Seoul Station, Myeongdong, dan Gangnam via AREX, Bus Limousine, dan Taksi.',
      crumb: 'Bandara Incheon → Seoul',
      kicker: 'TRANSPORTASI BANDARA INCHEON · 2026',
      h1: 'Kalkulator Biaya & Waktu Bandara Incheon (T1/T2) → Seoul',
      lead: 'Pilih terminal (T1/T2), area hotel di Seoul, jumlah rombongan, dan jam tiba untuk melihat opsi paling hemat dan nyaman.',
      readTime: '3 mnt baca',
      tldr: [
        { lead: 'Menginap di Hongdae? Naik AREX All-Stop:', body: 'T1→Hongdae ₩4.650 (52 mnt), T2 ₩5.250 (59 mnt). AREX Express tidak berhenti di Hongdae!' },
        { lead: 'Rombongan 3–4 orang atau koper besar:', body: 'Taksi (₩58.000–₩84.000 termasuk tol Jembatan Yeongjong ₩3.200) seharga 4 tiket bus (₩68.000) tapi langsung depan hotel.' },
        { lead: 'Penerbangan larut malam (23:30–05:20):', body: 'AREX berhenti sekitar 23:30; naik Bus Malam N6000–N6002 (₩17.000) atau taksi.' },
      ],
      tableTitle: 'Perbandingan 4 Transportasi Bandara Incheon → Seoul (2026)',
      tableHeaders: ['Moda', 'Tarif 2026', 'Waktu Tempuh', 'Paling Cocok Untuk'],
      tableRows: AIRPORT_ROWS,
      tipsTitle: '3 Tips Tiba di Incheon Tanpa Bingung',
      tips: [
        { num: '01', tag: 'TERMINAL 2', title: 'Garuda / Korean Air di T2 (+7 mnt & +₩600)', body: 'T2 adalah stasiun awal AREX sehingga penumpang kereta All-Stop hampir selalu dapat kursi duduk.' },
        { num: '02', tag: 'AREA GANGNAM', title: '1–2 Orang ke Gangnam Lebih Nyaman Bus Limousine', body: 'Naik subway ke Gangnam butuh transit sambil angkat koper; Bus 6009/6020 (₩17.000) langsung turun di jalan utama Gangnam.' },
        { num: '03', tag: 'TAKSI RESMI', title: 'Selalu Antre di Halte Taksi Resmi atau Uber / Kakao T', body: 'Tolak calo taksi yang menawarkan tumpangan di dalam ruang kedatangan agar tarif selalu sesuai argo.' },
      ],
      phrases: [
        { key: 'airportTrain', meaning: 'Di mana peron untuk naik kereta bandara AREX biasa (All-Stop)?' },
        { key: 'airportTaxi', meaning: 'Tolong antar ke alamat ini. Bisa menggunakan argo?' },
      ],
      faqs: [
        { q: 'Apakah AREX Express berhenti di Hongdae?', a: 'Tidak. AREX Express berjalan nonstop antara Bandara Incheon dan Seoul Station saja. Ke Hongdae naik AREX All-Stop warna biru.' },
        { q: 'Berapa tarif tol Jembatan Yeongjong naik taksi di 2026?', a: 'Tarif tol sudah turun menjadi ₩3.200 (Jembatan Incheon ₩2.000), ditambahkan di luar argo.' },
        { q: 'Apakah tiket Bus Limousine bisa dibayar kartu debit/kredit Indonesia?', a: 'Bisa! Mesin tiket dan loket bandara menerima Visa dan Mastercard berlogo internasional.' },
      ],
    },
    'korea-ktx-srt-bus-calculator': {
      seoTitle: 'Perbandingan Tarif KTX · SRT · Bus Ekspres Korea (6 Kota 2026) | FRUITS BASKET',
      seoDesc:
        'Bandingkan harga tiket 2026 KTX, SRT, dan Bus Ekspres dari Seoul ke Busan, Gangneung, Gyeongju, Jeonju, Daegu, dan Yeosu lengkap dengan opsi PP.',
      crumb: 'KTX · SRT · Bus',
      kicker: 'KERETA CEPAT & BUS KOREA · SEP 2026',
      h1: 'Kalkulator Tarif KTX · SRT · Bus Ekspres Korea (6 Kota)',
      lead: 'Sudah mencakup tarif integrasi KTX–SRT September 2026. Bandingkan total sekali jalan atau pulang-pergi untuk rombongan Anda.',
      readTime: '3 mnt baca',
      tldr: [
        { lead: 'Penurunan tarif KTX Sep 2026:', body: 'Seoul↔Busan KTX Ekonomi kini ₩54.400 (2j 30m) dan SRT dari Stasiun Suseo (Gangnam) ₩52.600 (2j 25m).' },
        { lead: 'Menginap di Gangnam? Pilih SRT:', body: 'Berangkat dari Stasiun Suseo menghemat 30–40 menit perjalanan menuju Seoul Station.' },
        { lead: 'Cek lokasi stasiun Gyeongju & Jeonju:', body: 'Stasiun KTX Gyeongju berjarak 25 mnt bus dari pusat wisata, sedangkan Bus Ekspres langsung berhenti di pusat kota.' },
      ],
      tableTitle: 'Tarif Dewasa Sekali Jalan dari Seoul (Ekonomi 2026)',
      tableHeaders: ['Kota', 'KTX (Seoul/Yongsan)', 'SRT (Suseo)', 'Bus Ekspres'],
      tableRows: INTERCITY_ROWS,
      tipsTitle: 'Panduan Pesan Tiket & Stasiun Keberangkatan',
      tips: [
        { num: '01', tag: 'PESAN AWAL', title: 'Pesan KTX Hingga 30 Hari Sebelumnya di LetsKorail / Trip.com', body: 'Kereta akhir pekan ke Busan & Gangneung cepat habis. LetsKorail tanpa biaya tambahan; Trip.com praktis untuk kartu Indonesia.' },
        { num: '02', tag: 'CEK STASIUN', title: 'Jeonju/Yeosu dari Stasiun Yongsan; Busan/Gyeongju dari Seoul Station', body: 'Pastikan nama stasiun keberangkatan di e-ticket agar tidak salah tujuan.' },
        { num: '03', tag: 'BUS PREMIUM', title: 'Bus Premium Korea Senyaman Kelas Bisnis', body: 'Untuk rute 3–4 jam seperti Busan atau Yeosu, tersedia kursi rebah luas, tirai privasi, dan port USB dengan harga jauh di bawah KTX First Class.' },
      ],
      phrases: [
        { key: 'ktxSeat', meaning: 'Saya mau beli dua tiket KTX kelas ekonomi ke Busan.' },
        { key: 'ktxPlatform', meaning: 'Kereta ini berangkat dari peron nomor berapa?' },
      ],
      faqs: [
        { q: 'Apakah Korail Pass untung jika hanya pulang-pergi Seoul–Busan?', a: 'Biasanya tidak. Tiket PP satuan 2026 kini ₩108.800, lebih murah dibanding Korail Pass 2 hari (~₩131.000). Beli Pass hanya jika naik 3+ rute jarak jauh.' },
        { q: 'Apakah naik KTX harus tap tiket di gerbang stasiun?', a: 'Tidak. Stasiun KTX/SRT Korea tidak memakai gerbang tiket—langsung saja menuju gerbong dan nomor kursi Anda.' },
        { q: 'Di mana menaruh koper besar 28 inci di KTX?', a: 'Tersedia rak koper besar di dekat pintu sambungan tiap gerbong; datanglah 10 menit sebelum berangkat.' },
      ],
    },
    'korean-clothing-size-converter': {
      seoTitle: 'Konverter Ukuran Baju (44–88), Sepatu (mm) & Cincin KS Korea | FRUITS BASKET',
      seoDesc:
        'Konversi cepat ukuran baju wanita Korea 44/55/66/77/Free Size, sepatu 220–290mm, dan cincin standar KS ke ukuran US, UK, dan EU.',
      crumb: 'Konversi Ukuran',
      kicker: 'ALAT BELANJA KOREA · BAJU, SEPATU & CINCIN',
      h1: 'Konverter Ukuran Baju (44–88), Sepatu (mm) & Cincin KS Korea',
      lead: 'Belanja di Seongsu, Hongdae, atau Musinsa tanpa salah ukuran—konversi kode 55/66, sepatu milimeter, dan cincin KS dalam satu detik.',
      readTime: '3 mnt baca',
      tldr: [
        { lead: 'KR 55 = S (US 4), KR 66 = M (US 6–8):', body: 'Potongan baju wanita Korea rata-rata 1 ukuran lebih kecil dibanding ukuran US/EU.' },
        { lead: 'Sepatu Korea memakai panjang telapak (mm):', body: '240mm = panjang kaki 24,0 cm = EU 38 / US W 7. Naikkan +5mm untuk kaki lebar.' },
        { lead: 'Free Size Korea ≈ S sampai M ramping:', body: 'Atasan pas badan cocok untuk XS–S/M; hanya hoodie atau rajut oversize yang muat hingga L.' },
      ],
      tableTitle: 'Tabel Ukuran Baju Wanita Korea (KR 44–88)',
      tableHeaders: ['Korea', 'Intl', 'US', 'UK', 'EU', 'Dada / Pinggang'],
      tableRows: SIZE_CLOTH_ROWS,
      secondaryTableTitle: 'Tabel Konversi Sepatu Korea (mm ↔ US / EU / UK)',
      secondaryTableHeaders: ['Korea (mm)', 'US Wanita', 'US Pria', 'EU', 'UK'],
      secondaryTableRows: SIZE_SHOE_ROWS,
      tipsTitle: '3 Aturan Pas Saat Belanja di Seoul',
      tips: [
        { num: '01', tag: 'BAJU PRIA', title: 'KR 95=S · 100=M · 105=L · 110=XL', body: 'Angka menunjukkan lingkar dada dalam cm. Brand streetwear Seongsu sering berpotongan boxy/oversize.' },
        { num: '02', tag: 'COBA BAJU', title: 'Tanya Staf Sebelum Mencoba Baju Putih atau Rajut', body: 'Banyak butik Hongdae/Seongsu melarang mencoba atasan putih agar tidak terkena makeup—gunakan face cover di ruang pas.' },
        { num: '03', tag: 'CINCIN KS', title: 'Pastikan Toko Memakai Standar Baru KS', body: 'Standar cincin KS Korea: KS 11 = lingkar dalam 54mm = US 6,75.' },
      ],
      phrases: [
        { key: 'sizeTry', meaning: 'Apakah ada ukuran 55 (atau 66) untuk ini? Boleh saya coba?' },
        { key: 'sizeShoe', meaning: 'Boleh saya coba sepatu ini ukuran 240?' },
      ],
      faqs: [
        { q: 'Ukuran Korea 55 dan 66 sama dengan ukuran apa di Indonesia?', a: 'KR 55 setara S standar dan KR 66 setara M standar; KR 77 setara L.' },
        { q: 'Sepatu EU 38 berapa ukuran Koreanya?', a: '240mm. Jika bentuk sepatu sempit atau memakai kaus kaki tebal, coba 245mm.' },
        { q: 'Apakah Free Size Korea muat untuk ukuran M–L?', a: 'Atasan slim fit biasanya kecil (muat XS–M ramping), namun jaket, sweater, dan kaos oversize umumnya muat hingga L.' },
      ],
    },
    'oliveyoung-shopping-guide': {
      seoTitle: 'Panduan Belanja Olive Young 2026: Paket 1+1 & Kalkulator Tax-Free | FRUITS BASKET',
      seoDesc:
        '6 rekomendasi set 1+1 Olive Young Korea paling untung tahun 2026 lengkap dengan kalkulator potongan pajak langsung di kasir dan tips cabang flagship.',
      crumb: 'Olive Young',
      kicker: 'BELANJA K-BEAUTY · PILIHAN LOKAL 2026',
      h1: 'Panduan Olive Young Korea 2026: Set 1+1 & Instant Tax-Free',
      lead: 'Jangan beli satuan harga normal! Incar kotak berlabel "기획" (Special Set 1+1 / bonus refill) dan tunjukkan paspor fisik untuk potongan pajak langsung di kasir.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: 'Cari label "기획" (Special Set):', body: 'Paket 1+1 dan bonus refill 30–40% lebih murah dibanding harga eceran di luar Korea.' },
        { lead: 'Tax-Free langsung mulai ₩15.000:', body: 'Tunjukkan paspor fisik di kasir untuk potongan langsung ~6–7% (maks ₩1.000.000/struk).' },
        { lead: '2 cabang flagship terlengkap:', body: 'Olive Young N Seongsu (5 lantai) dan Myeongdong Town.' },
      ],
      oliveYoungSectionTitle: 'Top 6 Paket Olive Young Favorit Warga Lokal (Ketuk untuk Estimasi Tax-Free)',
      oyPicksOverride: {
        'mediheal-madecassoside-pad': {
          setBonus: '100 Pad + Refill 100 Pad',
          why: 'Toner pad penenang kulit #1 Olive Young Awards. Kotak set sudah termasuk refill 100 lembar hampir seharga 1 jar tunggal.',
          savings: 'Hemat ~35% per pad',
        },
        'roundlab-birch-sunscreen': {
          setBonus: '2 Tube Full-Size 50ml (1+1)',
          why: 'Sunscreen tekstur losion ringan tanpa white-cast. Beli paket kembar 1+1 di Korea jauh lebih murah per tube.',
          savings: '~₩12.500 per tube',
        },
        'torriden-dive-in-serum': {
          setBonus: 'Botol 50ml + Refill / Travel Mini',
          why: 'Serum hyaluronic cepat meresap, aman untuk kulit sensitif. Edisi spesial Olive Young sering bonus refill.',
          savings: 'Bonus volume 30–40%',
        },
        'manyo-pure-cleansing-oil': {
          setBonus: '200ml + Mini 55ml (atau 300ml)',
          why: 'Cleansing oil #1 untuk menghapus sunscreen waterproof & komedo; pilih kotak bonus botol travel 55ml.',
          savings: 'Extra volume 25%+',
        },
        'biodance-collagen-mask': {
          setBonus: 'Isi 4 Lembar atau 7+1 Lembar',
          why: 'Masker kolagen hydrogel viral yang berubah transparan dalam 3–4 jam. Beli kotak isi 4–7 jauh lebih hemat.',
          savings: '~30% lebih hemat vs eceran',
        },
        'romand-juicy-lasting-tint': {
          setBonus: 'Full-Size + Mini Tint / Gantungan',
          why: 'Lip tint glossy warna MLBB ikonik. Coba di pergelangan tangan, tunggu 60 detik, lalu cari kotak bonus mini tint.',
          savings: '30–40% lebih murah dari luar Korea',
        },
      },
      tipsTitle: '3 Trik Belanja Cerdas di Olive Young',
      tips: [
        { num: '01', tag: 'JADWAL SALE', title: 'Big Sale Maret, Juni, Sep, Des & Tanggal 25–27 Tiap Bulan', body: 'Saat Ol-Young Sale dan Ol-Young Day, paket 1+1 mendapat diskon tambahan lagi.' },
        { num: '02', tag: 'PASPOR FISIK', title: 'Wajib Paspor Asli — Foto di HP Ditolak', body: 'Kasir memindai paspor fisik untuk potongan pajak langsung; struk di bawah ₩1 juta tidak perlu antre lagi di bandara.' },
        { num: '03', tag: 'STOK LENGKAP', title: 'Myeongdong Habis Malam Hari? Datang ke Seongsu N Pagi Jam 10', body: 'Cabang Seongsu N dan Hongdae Town mengisi stok pagi lebih cepat dan lebih nyaman dijelajahi.' },
      ],
      phrases: [
        { key: 'taxFree', meaning: 'Saya bawa paspor. Apakah bisa instant tax refund di sini?' },
        { key: 'oySet', meaning: 'Apakah produk ini ada paket spesial 1+1 atau paket refill?' },
      ],
      faqs: [
        { q: 'Minimal belanja berapa untuk Tax-Free langsung di Olive Young 2026?', a: 'Minimal ₩15.000 per struk, batas ₩1.000.000 per struk dan ₩5.000.000 per perjalanan.' },
        { q: 'Apakah Olive Young menerima kartu debit/kredit Indonesia?', a: 'Ya, semua cabang menerima Visa, Mastercard, dan kartu valas (Jenius, Blu, Jago, dll).' },
        { q: 'Bagaimana cek kandungan bahan halal/alkohol produk K-beauty?', a: 'Cek daftar komposisi bahasa Inggris pada kemasan luar atau aplikasi Hwahae / INCIDecoder sebelum membeli.' },
      ],
    },
    'seoul-popup-stores': {
      seoTitle: 'Panduan Pop-Up Store Seoul 2026: Seongsu, The Hyundai Seoul & Hannam | FRUITS BASKET',
      seoDesc:
        'Cara masuk pop-up store Seongsu, The Hyundai Seoul B2, dan Hannam tahun 2026 tanpa nomor HP Korea serta jam sepi agar bebas antre panjang.',
      crumb: 'Pop-up Seoul',
      kicker: 'TREN SEOUL · SEONGSU & YEOUIDO',
      h1: 'Panduan Pop-Up Store Seongsu, The Hyundai Seoul & Hannam (2026)',
      lead: 'Lebih dari 50 pop-up kecantikan, fesyen, dan K-pop berganti tiap pekan di Seoul. Ikuti strategi hari kerja dan trik daftar antrean untuk turis asing.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: '3 Pusat Pop-Up Utama:', body: 'Seongsu (jalan Yeonmujang-gil), The Hyundai Seoul B2 (indoor anti hujan), Hannam-dong (parfum & desainer).' },
        { lead: 'Jam terbaik Selasa–Kamis 11:00–13:00:', body: 'Akhir pekan di Seongsu antrean sering ditutup sebelum jam 14:00; pagi hari kerja hanya 5–15 menit.' },
        { lead: 'Tanpa nomor HP Korea:', body: 'Minta staf pintu mendaftarkan email Anda atau beri nomor kertas, dan cek dulu di aplikasi CatchTable Global.' },
      ],
      tableTitle: 'Perbandingan 3 Distrik Pop-Up Utama Seoul',
      tableHeaders: ['Area', 'Pintu Subway', 'Jam Buka', 'Nuansa Utama'],
      tableRows: [
        ['Seongsu Yeonmujang-gil', 'Stasiun Seongsu Exit 3 & 4', '11:00–20:00', 'K-beauty, sneaker, flagship viral tepi jalan'],
        ['The Hyundai Seoul B2', 'Yeouinaru 1 / Yeouido 3', '10:30–20:00', 'K-POP, karakter, fesyen indie (indoor)'],
        ['Hannam-dong', 'Stasiun Hangangjin Exit 3', '11:30–20:00', 'Parfum niche, busana desainer, kafe tenang'],
      ],
      tipsTitle: '3 Langkah Efisien Berburu Pop-Up',
      tips: [
        { num: '01', tag: 'RUTE SEONGSU', title: 'Exit 3 Seongsu → Yeonmujang-gil → Gang Kafe Seoul Forest', body: 'Mulai dari Olive Young N dan Tamburins lalu berjalan santai 15 menit ke area kafe Seoul Forest.' },
        { num: '02', tag: 'THE HYUNDAI', title: 'Daftar Antrean Kios B2 Tepat Jam 10:30', body: 'Langsung ke B2 Iconic Zone saat mal buka untuk ambil antrean, lalu keliling lantai atas sambil menunggu panggilan.' },
        { num: '03', tag: 'FREEBIES', title: 'Siapkan Akun Instagram & Naver Map', body: 'Lebih dari 70% pop-up kecantikan membagikan sampel mini atau gantungan kunci gratis cukup dengan follow IG.' },
      ],
      phrases: [
        { key: 'popupWalkin', meaning: 'Di mana tempat daftar antre walk-in? Bisa masuk tanpa reservasi?' },
        { key: 'taxFree', meaning: 'Saya bawa paspor. Apakah bisa instant tax refund di sini?' },
      ],
      faqs: [
        { q: 'Bisakah turis tanpa nomor Korea masuk pop-up Seongsu?', a: 'Bisa! Minta staf di depan tablet antrean untuk memasukkan email atau memberi tiket kertas, atau booking lewat CatchTable Global.' },
        { q: 'Apakah Senin hari yang bagus ke Seongsu?', a: 'Banyak toko independen tutup hari Senin; Selasa sampai Jumat jauh lebih optimal.' },
        { q: 'Apakah belanja di pop-up bisa Tax-Free?', a: 'Flagship permanen di Seongsu dan The Hyundai Seoul mendukung Tax-Free (₩15.000+); pop-up sementara 1 minggu umumnya tidak.' },
      ],
    },
    'where-korean-20s-hang-out': {
      seoTitle: 'Top 3 Area Nongkrong Anak Muda Korea 20-an di Seoul (2026) | FRUITS BASKET',
      seoDesc:
        'Lewati jebakan turis: kenali 3 kawasan favorit anak muda Korea usia 20-an di Seoul tahun 2026—Seongsu, Yeonnam/Mangwon, dan Euljiro.',
      crumb: 'Spot Lokal 20-an',
      kicker: 'PANDUAN LOKAL SEOUL · RUTE 2026',
      h1: 'Top 3 Area Nongkrong Anak Muda Korea 20-an di Seoul (2026)',
      lead: 'Selain Myeongdong, inilah tiga lingkungan Seoul tempat warga lokal usia 20-an benar-benar nongkrong, ngopi, dan makan malam di akhir pekan.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: '01 Seongsu-dong:', body: 'Gudang bata merah yang disulap menjadi pusat flagship K-beauty, butik lokal, dan kafe kopi spesialti.' },
        { lead: '02 Yeonnam & Mangwon:', body: 'Tepat di sebelah Hongdae namun jauh lebih santai dengan toko roti artisan, bar piringan hitam, dan Pasar Mangwon.' },
        { lead: '03 Sungai Han & Euljiro:', body: 'Sore makan ramyeon saat matahari terbenam di Sungai Han, malam lanjut ke gang kuliner Euljiro 3-ga.' },
      ],
      tipsTitle: 'Jam Terbaik untuk 3 Area Favorit',
      tips: [
        { num: '01', tag: 'SEONGSU', title: 'Seongsu & Seoul Forest (13:00–18:00)', body: 'Keluar Exit 3 Seongsu untuk flagship, lalu jalan 15 menit ke gang kafe Seoul Forest yang lebih lega.' },
        { num: '02', tag: 'YEONNAM · MANGWON', title: 'Taman Yeonnam & Pasar Mangwon (15:00–21:00)', body: 'Dari Hongik Univ. Exit 3 susuri jalur taman, lalu naik 1 stasiun ke Pasar Mangwon untuk jajanan lokal murah.' },
        { num: '03', tag: 'EULJIRO', title: 'Euljiro 3-ga "Hipjiro" (18:30–22:30)', body: 'Siang hari distrik percetakan tua, setelah jam 18:00 berubah menjadi spot makan malam & kafe tersembunyi.' },
      ],
      phrases: [
        { key: 'cafeOrder', meaning: 'Satu Iced Americano, minum di tempat (atau bawa pulang) ya.' },
        { key: 'popupWalkin', meaning: 'Di mana tempat daftar antre walk-in? Bisa masuk tanpa reservasi?' },
      ],
      faqs: [
        { q: 'Apakah Google Maps bisa untuk navigasi jalan kaki di Seoul?', a: 'Tidak! Navigasi jalan kaki Google Maps dibatasi di Korea Selatan. Instal Naver Map atau KakaoMap (ada bahasa Inggris).' },
        { q: 'Berapa budget nongkrong sore sampai makan malam per orang?', a: 'Sekitar ₩35.000–₩55.000 per orang (Rp400rb–Rp630rb) sudah termasuk kopi, kue, makan malam, dan photobooth.' },
        { q: 'Di mana cari makanan halal dekat spot anak muda?', a: 'Area Itaewon (dekat Hannam) memiliki banyak restoran bersertifikat halal, dan beberapa resto seafood/vegetarian tersedia di Hongdae.' },
      ],
    },
    'korean-couple-date-courses': {
      seoTitle: '4 Rute Kencan Pasangan ala Korea di Seoul (14:00–21:00) | FRUITS BASKET',
      seoDesc:
        'Ikuti 4 itinerary kencan sore hingga malam pasangan lokal Seoul di Seochon, Seongsu, Yeonnam, dan Hannam lengkap dengan kalkulator patungan.',
      crumb: 'Rute Kencan Seoul',
      kicker: 'ITINERARY SEOUL · 14:00 HINGGA 21:00',
      h1: '4 Rute Kencan Pasangan ala Korea di Seoul (Jadwal & Budget)',
      lead: 'Tiru alur jalan santai, kafe, dan makan malam favorit pasangan Seoul dengan kalkulator estimasi biaya berdua secara langsung.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: 'Klasik Hanok:', body: 'Gang Hanok Seochon → Kafe tradisional → Tembok batu Gyeongbokgung → Makan malam Samcheong (~₩95.000/berdua).' },
        { lead: 'Trendi & Seru:', body: 'Jalan santai Seoul Forest → Pop-up Seongsu & Photobooth → Bistro pasta (~₩120.000/berdua).' },
        { lead: 'Seni & Pemandangan:', body: 'Museum Seni Leeum (pesan dulu) → Butik Hannam → Pemandangan malam Namsan (~₩140.000/berdua).' },
      ],
      tableTitle: 'Ringkasan 4 Rute Kencan Seoul (Estimasi 2 Orang)',
      tableHeaders: ['Rute', 'Subway', 'Alur 14:00–21:00', 'Estimasi Berdua'],
      tableRows: [
        ['Seochon Hanok', 'Gyeongbokgung Exit 2', 'Galeri → Kafe Hanok → Tembok Batu → Bistro', '₩90.000–110.000'],
        ['Seongsu + Hutan', 'Seoul Forest Exit 5', 'Taman → Pop-up → Foto 4-Cut → Makan Malam', '₩110.000–135.000'],
        ['Yeonnam + Mangwon', 'Hongik Univ. Exit 3', 'Taman Hutan → Bakery → Sunset → BBQ', '₩85.000–105.000'],
        ['Hannam Art Walk', 'Hangangjin Exit 1', 'Leeum Museum → Toko Parfum → Rooftop Dinner', '₩130.000–160.000'],
      ],
      tipsTitle: '3 Tradisi Kencan Korea yang Wajib Dicoba',
      tips: [
        { num: '01', tag: 'PHOTOBOOTH', title: 'Foto 4-Cut Life4Cuts / Photoism (₩4.000–₩5.000)', body: 'Ada di tiap sudut distrik dengan aksesori lucu serta kode QR untuk mengunduh video timelapse.' },
        { num: '02', tag: 'RESERVASI', title: 'Booking Restoran Populer di CatchTable Global 3 Hari Sebelumnya', body: 'Restoran populer di Seongsu dan Hannam cepat penuh saat akhir pekan; CatchTable Global ramah turis internasional.' },
        { num: '03', tag: 'JALAN MALAM', title: 'Tutup Malam di Tembok Benteng Naksan Park (Gratis)', body: 'Dekat Stasiun Hyehwa, pemandangan lampu kota Seoul terlihat luas, aman, dan terang hingga larut malam.' },
      ],
      phrases: [
        { key: 'coupleSplit', meaning: 'Bisakah tagihannya dibagi bayar pakai dua kartu?' },
        { key: 'cafeOrder', meaning: 'Satu Iced Americano, minum di tempat ya.' },
      ],
      faqs: [
        { q: 'Apakah Museum Seni Leeum gratis?', a: 'Galeri koleksi permanen gratis dan pameran khusus berbayar; keduanya wajib reservasi online sebelumnya.' },
        { q: 'Apakah harus memberi tip di restoran Seoul?', a: 'Tidak perlu. Korea Selatan tidak menerapkan budaya tip; harga menu sudah termasuk pajak.' },
        { q: 'Jam berapa kafe dan restoran Seoul tutup?', a: 'Sebagian besar kafe tutup jam 21:00–22:00 dan last order restoran sekitar 20:30–21:30.' },
      ],
    },
    'hangang-picnic-guide': {
      seoTitle: 'Panduan Piknik Sungai Han 2026: Sewa Tikar, Ramyeon & 4 Taman | FRUITS BASKET',
      seoDesc:
        'Bandingkan 4 Taman Sungai Han terbaik (Yeouido, Banpo, Ttukseom, Mangwon), harga sewa paket piknik, mesin masak ramyeon, dan jadwal air mancur Banpo.',
      crumb: 'Piknik Sungai Han',
      kicker: 'SUNGAI HAN SEOUL · SUNSET & RAMYEON',
      h1: 'Panduan Piknik Sungai Han: Sewa Tikar, Ramyeon & 4 Taman',
      lead: 'Pilih taman Sungai Han sesuai suasana yang diinginkan, sewa paket tikar ₩10.000 di luar stasiun, dan masak ramyeon instan hangat saat matahari terbenam.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: '4 Taman Terbaik:', body: 'Yeouido (paling ramai & gedung tinggi), Banpo (air mancur pelangi), Ttukseom (dekat Seongsu), Mangwon (sunset tenang favorit lokal).' },
        { lead: 'Sewa Paket Piknik:', body: '₩10.000–₩15.000 untuk 4 jam (tikar + meja lipat + selimut) tepat di dekat pintu keluar subway.' },
        { lead: 'Mesin Ramyeon Hangang:', body: 'Beli ramyeon mangkuk foil di CU/GS25 tepi sungai (₩3.500–₩4.500), masak 3 menit di kompor induksi luar ruangan.' },
      ],
      tableTitle: 'Perbandingan 4 Taman Sungai Han Seoul',
      tableHeaders: ['Taman', 'Pintu Subway', 'Daya Tarik Utama', 'Keramaian'],
      tableRows: [
        ['Yeouido Hangang', 'Yeouinaru Exit 2 & 3', 'Delivery Zone 1–3, skyline, banyak penyewaan', 'Tinggi (ramai)'],
        ['Banpo Hangang', 'Express Bus Tml Exit 8-1', 'Air Mancur Pelangi Banpo (Apr–Okt)', 'Tinggi saat malam'],
        ['Ttukseom Hangang', 'Jayang Exit 2', '10 mnt dari Seongsu, pemandangan Lotte Tower', 'Sedang'],
        ['Mangwon Hangang', 'Mangwon Exit 1 (12 mnt)', 'Sunset tenang, jajan dari Pasar Mangwon', 'Rendah–Sedang'],
      ],
      tipsTitle: '3 Aturan & Tips Piknik Sungai Han',
      tips: [
        { num: '01', tag: 'BELI MAKANAN', title: 'Tanpa App Delivery Korea? Beli di Pasar Mangwon / Depan Stasiun', body: 'Aplikasi pesan-antar lokal sering meminta nomor Korea; beli ayam goreng atau kimbap sebelum masuk taman jauh lebih cepat.' },
        { num: '02', tag: 'GOLDEN HOUR', title: 'Tiba 60–90 Menit Sebelum Sunset & Bawa Jaket Tipis', body: 'Angin tepi sungai cepat terasa dingin begitu matahari terbenam; sertakan selimut saat menyewa tikar.' },
        { num: '03', tag: 'ATURAN TENDA', title: 'Tenda Teduh Wajib Buka 2 Sisi & Maksimal Jam 19:00', body: 'Setelah jam 19:00 hanya tikar terbuka yang diizinkan, namun Anda bebas menikmati lampu malam hingga larut.' },
      ],
      phrases: [
        { key: 'hangangRent', meaning: 'Saya mau sewa paket tikar piknik dan selimut selama 4 jam.' },
        { key: 'hangangRamen', meaning: 'Tolong berikan mangkuk foil ramyeon Hangang dan sumpitnya.' },
      ],
      faqs: [
        { q: 'Jam berapa Air Mancur Pelangi Jembatan Banpo menyala?', a: 'April–Oktober setiap malam pukul 19:30, 20:00, 20:30, dan 21:00 selama 20 menit (batal jika hujan deras).' },
        { q: 'Berapa harga ramyeon minimarket Sungai Han?', a: 'Sekitar ₩3.500–₩4.500 sudah termasuk mangkuk masak khusus; topping telur atau keju +₩700–₩1.000.' },
        { q: 'Apakah ada toilet umum di Taman Sungai Han?', a: 'Ya, toilet umum gratis yang bersih dan tempat sampah pilah tersedia setiap 200–300 meter.' },
      ],
    },
    'korean-head-spa-guide': {
      seoTitle: 'Panduan Head Spa 15 Tahap Korea (Harga 2026 & Tips Booking) | FRUITS BASKET',
      seoDesc:
        'Kisaran harga wajar 2026 untuk Korean Head Spa 15 tahap di Seoul (₩70.000–₩180.000), detail perawatan kulit kepala, dan cara reservasi turis asing.',
      crumb: 'Head Spa Korea',
      kicker: 'WELLNESS SEOUL · PERAWATAN KULIT KEPALA',
      h1: 'Panduan Head Spa 15 Tahap Korea: Harga 2026 & Cara Booking',
      lead: 'Pahami isi sesi perawatan 15 tahap mulai dari kamera mikroskop hingga bilas air terjun, hindari harga jebakan turis, dan booking salon tepercaya di Seoul.',
      readTime: '4 mnt baca',
      tldr: [
        { lead: 'Kisaran Harga Wajar 2026:', body: 'Detox dasar 60 mnt ₩70.000–₩110.000; Signature 15 tahap 90 mnt ₩130.000–₩180.000.' },
        { lead: 'Isi 15 Langkah:', body: 'Cek kamera kulit kepala → sisir aromaterapi → uap & eksfoliasi → bilas halo waterfall → pijat bahu leher → cek ulang & pengeringan.' },
        { lead: 'Booking 2–4 Minggu Sebelumnya:', body: 'Salon populer ramah bahasa Inggris cepat penuh; pesan melalui Creatrip, Klook, atau DM Instagram resmi.' },
      ],
      tableTitle: 'Tingkatan Paket Head Spa di Seoul (2026)',
      tableHeaders: ['Paket', 'Durasi', 'Harga 2026', 'Layanan Termasuk'],
      tableRows: [
        ['Express Scalp Scaling', '45–60 mnt', '₩70.000–₩100.000', 'Cek kamera, scaling detox, uap, kering biasa'],
        ['Signature 15-Step Spa', '75–90 mnt', '₩120.000–₩160.000', 'Detox lengkap, waterfall, ampoule, pijat bahu'],
        ['Private VIP Suite', '90–120 mnt', '₩170.000–₩220.000', 'Ruang privat, masker rambut intensif, blow styling'],
      ],
      tipsTitle: '3 Hal Penting Sebelum Reservasi',
      tips: [
        { num: '01', tag: 'TANPA WAX', title: 'Hindari Wax atau Dry Shampoo Pagi Hari Kunjungan', body: 'Agar kamera mikroskop membaca kondisi minyak dan sel kulit mati secara akurat.' },
        { num: '02', tag: 'CEK STYLING', title: 'Pastikan Apakah Sudah Termasuk Blow Styling', body: 'Beberapa paket dasar hanya mencakup kering angin; styling tambahan biasanya dikenakan ₩20.000–₩30.000.' },
        { num: '03', tag: 'RUANG PRIVAT', title: 'Tersedia Ruang Privat (Nyaman untuk Berhijab)', body: 'Banyak salon di Gangnam, Myeongdong, dan Hongdae menyediakan kamar privat tertutup dengan terapis wanita—konfirmasi saat booking.' },
      ],
      phrases: [
        { key: 'headSpa', meaning: 'Saya sudah booking Head Spa 15 tahap dengan cek kulit kepala. Kulit kepala saya sensitif.' },
      ],
      faqs: [
        { q: 'Seberapa jauh hari harus booking Head Spa di Seoul?', a: 'Salon viral di Myeongdong & Gangnam sebaiknya 2–4 minggu sebelumnya; salon lokal di Hongdae/Seongsu biasanya 3–5 hari.' },
        { q: 'Apakah tersedia ruangan privat untuk muslimah berhijab?', a: 'Ya, banyak salon menawarkan kamar VIP tertutup 1 orang atau pasangan—pastikan sebutkan "private room & female therapist" saat reservasi.' },
        { q: 'Apakah aman untuk rambut yang baru diwarnai?', a: 'Aman, beri tahu terapis di awal agar digunakan pembersih asam amino lembut yang menjaga warna rambut.' },
      ],
    },
  },
};
