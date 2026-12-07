// =========================================================
// 1. HELPER FOTO & 5 TEMPLATE TEMA (75 SOAL)
// =========================================================
const U = (id) => `https://images.unsplash.com/photo-${id}?w=450&q=75`;

const THEME_LABELS = {
  sehari_hari: "Sehari-hari",
  kebiasaan: "Kebiasaan",
  healing: "Healing",
  tugas: "Tugas",
  random: "Hal Random"
};

const TEMPLATES = {
  // TEMA 1: SEHARI-HARI (15 SOAL)
  sehari_hari: [
    { prompt: "Pagi-pagi baru bangun tidur, minuman andalanku apa?", textA: "Tim Kopi", imgA: U("1509042239860-f550ce710b93"), textB: "Tim Matcha / Teh", imgB: U("1515823064-d6e0c04616a7"), answer: "" },
    { prompt: "Urusan sarapan sebelum mulai aktivitas, aku tipe yang mana?", textA: "Sarapan Berat (Nasi)", imgA: U("1512058564366-18510be2db19"), textB: "Roti Ringan / Skip", imgB: U("1525351484163-7529414344d8"), answer: "" },
    { prompt: "Pas jam makan siang tapi mager keluar rumah, aku ngapain?", textA: "Pesan Makan Online", imgA: U("1526367790999-0150786686a2"), textB: "Masak Sendiri di Dapur", imgB: U("1556910103-1c02745aae4d"), answer: "" },
    { prompt: "Kalau lagi jajan, selera lidahku lebih condong ke rasa apa?", textA: "Makanan Pedas", imgA: U("1588166524941-3bf61a9c41db"), textB: "Makanan Manis", imgB: U("1551024601-bec78aea704b"), answer: "" },
    { prompt: "Lagi pengen makan mie instan, aku tim yang mana?", textA: "Mie Rebus / Kuah", imgA: U("1569718212165-3a8278d5f624"), textB: "Mie Goreng", imgB: U("1585032226651-759b368d7246"), answer: "" },
    { prompt: "Kalau pergi keluar jarak dekat, aku lebih nyaman naik apa?", textA: "Naik Motor", imgA: U("1558981403-c5f9899a28bc"), textB: "Naik Kereta / Umum", imgB: U("1474487548417-781cb71495f3"), answer: "" },
    { prompt: "Pas waktu luang sore hari, aku paling betah di mana?", textA: "Nongkrong di Kafe", imgA: U("1554118811-1e0d58224f24"), textB: "Rebahan di Kasur", imgB: U("1505693416388-ac5ce068fe85"), answer: "" },
    { prompt: "Abis makan berat, minuman penyegar favoritku apa?", textA: "Air Putih Dingin", imgA: U("1548839140-29a749e1cf4d"), textB: "Boba / Minuman Manis", imgB: U("1558857563-b371033873b8"), answer: "" },
    { prompt: "Lagi pengen fast food bareng teman, aku bakal pesan apa?", textA: "Burger", imgA: U("1568901346375-23c9450c58cd"), textB: "Pizza", imgB: U("1513104890138-7c749659a591"), answer: "" },
    { prompt: "Kalau butuh beli baju atau barang baru, gayaku gimana?", textA: "Checkout Online di HP", imgA: U("1511707171634-5f897ff02aa9"), textB: "Keliling Mall Langsung", imgB: U("1555529669-e69e7aa0ba9a"), answer: "" },
    { prompt: "Pas lagi dengerin lagu favorit di kamar, aku pakai apa?", textA: "Pakai Headset", imgA: U("1505740420928-5e560c06d30e"), textB: "Setel Speaker Kencang", imgB: U("1459749411175-04bf5292ceea"), answer: "" },
    { prompt: "Suasana cuaca sehari-hari yang paling bikin mood naik?", textA: "Cerah Berawan", imgA: U("1513002749550-c59d786b8e6c"), textB: "Hujan Adem", imgB: U("1515694346937-94d85e41e6f0"), answer: "" },
    { prompt: "Hiburan wajibku sebelum tidur malam biasanya ngapain?", textA: "Nonton Film / Series", imgA: U("1522869635100-9f4c5e86aa37"), textB: "Main Game", imgB: U("1542751371-adc38448a05e"), answer: "" },
    { prompt: "Kalau lagi badmood dan butuh cemilan manis, aku pilih apa?", textA: "Es Krim", imgA: U("1497034825429-c343d7c6a68f"), textB: "Cokelat", imgB: U("1511381939415-e44015466834"), answer: "" },
    { prompt: "Kalau diajak main keluar, aku lebih suka suasana jam berapa?", textA: "Siang / Sore Hari", imgA: U("1477959858617-67f85cf4f1df"), textB: "Malam (City Light)", imgB: U("1514565131-fce0801e5785"), answer: "" }
  ],

  // TEMA 2: KEBIASAAN (15 SOAL)
  kebiasaan: [
    { prompt: "Soal jam tidur, kebiasaan asliku kayak gimana?", textA: "Begadang Sampai Pagi", imgA: U("1519681393784-d120267933ba"), textB: "Tidur Awal Bangun Pagi", imgB: U("1470252649378-9c29740c9fa8"), answer: "" },
    { prompt: "Kalau ada chat masuk di HP, responsku biasanya gimana?", textA: "Fast Response", imgA: U("1511707171634-5f897ff02aa9"), textB: "Slow Response / Nanti Dulu", imgB: U("1505693416388-ac5ce068fe85"), answer: "" },
    { prompt: "Kebiasaanku pas pasang alarm buat bangun pagi gimana?", textA: "Alarm Bunyi 10 Kali", imgA: U("1508962914676-134849a727f0"), textB: "Sekali Bunyi Langsung Melek", imgB: U("1470252649378-9c29740c9fa8"), answer: "" },
    { prompt: "Kondisi meja belajar atau meja kerjaku sehari-hari gimana?", textA: "Rapi & Teratur", imgA: U("1518455027359-f3f8164ba6bd"), textB: "Berantakan Tapi Hafal", imgB: U("1498050108023-c5249f4df085"), answer: "" },
    { prompt: "Pas lagi hangout bareng teman, peranku biasanya jadi apa?", textA: "Tukang Foto (Kameramen)", imgA: U("1516035069371-29a1b244cc32"), textB: "Jarang Foto / Pemalu", imgB: U("1514565131-fce0801e5785"), answer: "" },
    { prompt: "Kalau lagi nonton film panjang di rumah, aku seringnya gimana?", textA: "Tamat Sampai Credit", imgA: U("1522869635100-9f4c5e86aa37"), textB: "Ketiduran di Tengah Jalan", imgB: U("1505693416388-ac5ce068fe85"), answer: "" },
    { prompt: "Pertanyaan klasik: kalau makan bubur ayam, aku tim mana?", textA: "Bubur Diaduk", imgA: U("1512058564366-18510be2db19"), textB: "Bubur Nggak Diaduk", imgB: U("1547592180-85f173990554"), answer: "" },
    { prompt: "Kebiasaanku soal minum air putih kalau lagi pergi keluar?", textA: "Wajib Bawa Tumbler", imgA: U("1548839140-29a749e1cf4d"), textB: "Beli di Jalan Kalau Haus", imgB: U("1558857563-b371033873b8"), answer: "" },
    { prompt: "Kalau ketemu hewan lucu di jalan, aku paling gemas sama apa?", textA: "Kucing", imgA: U("1514888286974-6c03e2ca1dba"), textB: "Anjing", imgB: U("1543466835-00a7907e9de1"), answer: "" },
    { prompt: "Kebiasaanku pas dengerin musik di aplikasi streaming?", textA: "Putar Lagu Itu-Itu Aja", imgA: U("1505740420928-5e560c06d30e"), textB: "Eksplor Playlist Baru", imgB: U("1510915361894-db8b60106cb1"), answer: "" },
    { prompt: "Kalau ada janjian ketemu jam 4 sore, aku biasanya datang jam berapa?", textA: "Datang Lebih Awal", imgA: U("1508962914676-134849a727f0"), textB: "Mepet / Ngaret Dikit", imgB: U("1477959858617-67f85cf4f1df"), answer: "" },
    { prompt: "Pas tengah malam perut tiba-tiba bunyi, aku ngapain?", textA: "Langsung Bikin Mie / Ngemil", imgA: U("1569718212165-3a8278d5f624"), textB: "Tahan Sampai Pagi", imgB: U("1548839140-29a749e1cf4d"), answer: "" },
    { prompt: "Kalau mau cerita panjang ke teman, aku lebih nyaman lewat apa?", textA: "Telepon / Voice Note", imgA: U("1511707171634-5f897ff02aa9"), textB: "Ketik Chat Panjang", imgB: U("1498050108023-c5249f4df085"), answer: "" },
    { prompt: "Kalau ada hal penting yang harus diingat, aku nyatat di mana?", textA: "Buku Catatan / Kertas", imgA: U("1517842645767-c639042777db"), textB: "Notes di HP", imgB: U("1511707171634-5f897ff02aa9"), answer: "" },
    { prompt: "Pas baterai sosialku habis, cara recharge energiku gimana?", textA: "Sendirian di Kamar", imgA: U("1507842217343-583bb7270b66"), textB: "Ketemu & Ngobrol Ramean", imgB: U("1522202176988-66273c2fd55f"), answer: "" }
  ],

  // TEMA 3: HEALING (15 SOAL)
  healing: [
    { prompt: "Kalau libur panjang tiba, destinasi liburan alam impianku ke mana?", textA: "Liburan ke Pantai", imgA: U("1507525428034-b723cf961d3e"), textB: "Naik Gunung", imgB: U("1464822759023-fed622ff2c3b"), answer: "" },
    { prompt: "Soal tempat menginap pas liburan, aku lebih milih yang mana?", textA: "Camping di Tenda", imgA: U("1504280390367-361c6d9f38f4"), textB: "Staycation Nyaman", imgB: U("1505693416388-ac5ce068fe85"), answer: "" },
    { prompt: "Momen langit favoritku pas lagi liburan di alam terbuka?", textA: "Kejar Sunrise Pagi", imgA: U("1470252649378-9c29740c9fa8"), textB: "Nikmatin Sunset Sore", imgB: U("1495616811223-4d98c6e9c869"), answer: "" },
    { prompt: "Kalau weekend libur di kota, hiburan favoritku ngapain?", textA: "Nonton Konser Musik", imgA: U("1459749411175-04bf5292ceea"), textB: "Maraton Film di Rumah", imgB: U("1522869635100-9f4c5e86aa37"), answer: "" },
    { prompt: "Untuk perjalanan santai keluar kota, aku paling suka naik apa?", textA: "Roadtrip Naik Kereta", imgA: U("1474487548417-781cb71495f3"), textB: "Motoran / Gowes Santai", imgB: U("1558981403-c5f9899a28bc"), answer: "" },
    { prompt: "Spot santai sore hari yang paling ampuh buat hilangin stres?", textA: "Ngopi di Kafe Estetik", imgA: U("1554118811-1e0d58224f24"), textB: "Piknik di Taman Hijau", imgB: U("1441974231531-c6227db76b6e"), answer: "" },
    { prompt: "Kalau lagi capek banget sama rutinitas, aku butuh healing yang gimana?", textA: "Solo Healing (Me Time)", imgA: U("1505740420928-5e560c06d30e"), textB: "Healing Bareng Circle", imgB: U("1522202176988-66273c2fd55f"), answer: "" },
    { prompt: "Libur seharian tanpa keluar rumah, paling enak ngapain?", textA: "Main Game Sepuasnya", imgA: U("1542751371-adc38448a05e"), textB: "Tidur Seharian", imgB: U("1505693416388-ac5ce068fe85"), answer: "" },
    { prompt: "Aktivitas kreatif yang paling bikin pikiranku rileks?", textA: "Melukis / Bikin Karya", imgA: U("1460661419201-fd4cecdf8a8b"), textB: "Main Alat Musik", imgB: U("1510915361894-db8b60106cb1"), answer: "" },
    { prompt: "Kalau jalan-jalan santai sendirian, aku lebih suka ngapain?", textA: "Baca Buku di Tempat Tenang", imgA: U("1507842217343-583bb7270b66"), textB: "Hunting Foto Jalanan", imgB: U("1516035069371-29a1b244cc32"), answer: "" },
    { prompt: "Pemandangan malam hari yang paling bikin aku betah lama-lama?", textA: "Lihat Bintang di Alam", imgA: U("1419242902214-272b3f66ee7a"), textB: "City Light dari Atas Bukit", imgB: U("1514565131-fce0801e5785"), answer: "" },
    { prompt: "Kalau lagi wisata kuliner pas liburan, aku nyari apa dulu?", textA: "Jajanan Kaki Lima Gurih", imgA: U("1569718212165-3a8278d5f624"), textB: "Kafe Dessert Manis", imgB: U("1551024601-bec78aea704b"), answer: "" },
    { prompt: "Cara self-reward favoritku setelah lewatin minggu yang berat?", textA: "Checkout Barang Wishlist", imgA: U("1555529669-e69e7aa0ba9a"), textB: "Nabung Buat Trip Jauh", imgB: U("1507525428034-b723cf961d3e"), answer: "" },
    { prompt: "Suara alam mana yang paling bikin aku cepat tenang?", textA: "Suara Hujan Deras", imgA: U("1515694346937-94d85e41e6f0"), textB: "Angin & Pepohonan Hutan", imgB: U("1441974231531-c6227db76b6e"), answer: "" },
    { prompt: "Weekend santai di rumah, paling seru bikin apa di dapur?", textA: "Masak Menu Baru", imgA: U("1556910103-1c02745aae4d"), textB: "Pesan Es Krim & Boba", imgB: U("1497034825429-c343d7c6a68f"), answer: "" }
  ],

  // TEMA 4: TUGAS (15 SOAL)
  tugas: [
    { prompt: "Pas dikasih tugas baru, gaya ngerjainku kayak gimana?", textA: "Cicil Jauh Sebelum Deadline", imgA: U("1470252649378-9c29740c9fa8"), textB: "Sistem Kebut Semalam (SKS)", imgB: U("1519681393784-d120267933ba"), answer: "" },
    { prompt: "Kalau disuruh milih jenis tugas, aku jauh lebih suka yang mana?", textA: "Tugas Individu", imgA: U("1498050108023-c5249f4df085"), textB: "Tugas Kelompok", imgB: U("1522202176988-66273c2fd55f"), answer: "" },
    { prompt: "Suasana ruangan yang paling bikin aku fokus ngerjain tugas?", textA: "Sambil Dengerin Lagu", imgA: U("1505740420928-5e560c06d30e"), textB: "Wajib Hening Total", imgB: U("1507842217343-583bb7270b66"), answer: "" },
    { prompt: "Tempat paling produktif buat aku nyelesain tugas?", textA: "Nugas di Kafe", imgA: U("1554118811-1e0d58224f24"), textB: "Nugas di Meja Kamar", imgB: U("1518455027359-f3f8164ba6bd"), answer: "" },
    { prompt: "Amunisi wajib di meja biar nggak ngantuk pas nugas?", textA: "Kopi / Minuman Kafein", imgA: U("1509042239860-f550ce710b93"), textB: "Cemilan Manis / Cokelat", imgB: U("1511381939415-e44015466834"), answer: "" },
    { prompt: "Untuk ngerjain catatan atau rangkuman, aku lebih nyaman gimana?", textA: "Ngetik di Laptop", imgA: U("1498050108023-c5249f4df085"), textB: "Nulis Tangan di Buku", imgB: U("1517842645767-c639042777db"), answer: "" },
    { prompt: "Di dalam kerja kelompok, aku biasanya ambil bagian apa?", textA: "Koordinator / Pembagi Tugas", imgA: U("1522202176988-66273c2fd55f"), textB: "Bagian Cari Materi / Edit", imgB: U("1456513080510-7bf3a84b82f8"), answer: "" },
    { prompt: "Kalau disuruh milih bentuk ujian, aku mending yang mana?", textA: "Presentasi di Depan", imgA: U("1522202176988-66273c2fd55f"), textB: "Bikin Makalah Tertulis", imgB: U("1456513080510-7bf3a84b82f8"), answer: "" },
    { prompt: "Jam otak paling encer buat belajar atau mikir ide menurutku?", textA: "Tengah Malam", imgA: U("1519681393784-d120267933ba"), textB: "Subuh / Pagi Hari", imgB: U("1470252649378-9c29740c9fa8"), answer: "" },
    { prompt: "Pas bikin slide presentasi, mana yang aku kerjain duluan?", textA: "Desain Template Estetik", imgA: U("1460661419201-fd4cecdf8a8b"), textB: "Isi Teks Beres Dulu", imgB: U("1517842645767-c639042777db"), answer: "" },
    { prompt: "Sumber referensi utama kalau aku lagi nyari bahan materi?", textA: "Baca Buku Fisik", imgA: U("1456513080510-7bf3a84b82f8"), textB: "Browsing di Internet", imgB: U("1498050108023-c5249f4df085"), answer: "" },
    { prompt: "Tampilan buku catatanku kalau lagi belajar kayak gimana?", textA: "Warna-Warni Estetik", imgA: U("1460661419201-fd4cecdf8a8b"), textB: "Polos Singkat Yang Penting Paham", imgB: U("1517842645767-c639042777db"), answer: "" },
    { prompt: "Ritme kerjaku pas lagi ngerjain tugas panjang?", textA: "Istirahat Tiap 30 Menit", imgA: U("1508962914676-134849a727f0"), textB: "Gas Terus Sampai Kelar", imgB: U("1518455027359-f3f8164ba6bd"), answer: "" },
    { prompt: "Untuk bahas tugas kelompok, aku lebih suka diskusi lewat apa?", textA: "Ketemu Langsung di Kafe", imgA: U("1554118811-1e0d58224f24"), textB: "Chat / Call di Grup", imgB: U("1511707171634-5f897ff02aa9"), answer: "" },
    { prompt: "Begitu tombol 'Submit' tugas diklik, hal pertama yang aku lakuin?", textA: "Langsung Tidur Balas Dendam", imgA: U("1505693416388-ac5ce068fe85"), textB: "Main Game Buat Refreshing", imgB: U("1542751371-adc38448a05e"), answer: "" }
  ],

  // TEMA 5: HAL RANDOM (15 SOAL)
  random: [
    { prompt: "Kalau dikasih satu kekuatan super secara acak, aku bakal pilih apa?", textA: "Bisa Terbang", imgA: U("1513002749550-c59d786b8e6c"), textB: "Bisa Menghilang", imgB: U("1531259683007-016a7b628fc3"), answer: "" },
    { prompt: "Andai punya mesin waktu sekali pakai, aku pengen pergi ke mana?", textA: "Kembali ke Masa Lalu", imgA: U("1508962914676-134849a727f0"), textB: "Intip Masa Depan", imgB: U("1419242902214-272b3f66ee7a"), answer: "" },
    { prompt: "Kalau harus pindah tempat tinggal ke dunia baru, aku pilih mana?", textA: "Stasiun Luar Angkasa", imgA: U("1419242902214-272b3f66ee7a"), textB: "Kota Bawah Laut", imgB: U("1507525428034-b723cf961d3e"), answer: "" },
    { prompt: "Peliharaan ajaib mana yang paling seru buat nemenin aku di rumah?", textA: "Kucing Bisa Ngomong", imgA: U("1514888286974-6c03e2ca1dba"), textB: "Anjing Bisa Terbang", imgB: U("1543466835-00a7907e9de1"), answer: "" },
    { prompt: "Tantangan kuliner ekstrem mana yang masih berani aku coba?", textA: "Makan Es Krim Pas Hujan Deras", imgA: U("1497034825429-c343d7c6a68f"), textB: "Makan Pedas Pas Siang Bolong", imgB: U("1588166524941-3bf61a9c41db"), answer: "" },
    { prompt: "Kalau terpaksa harus merelakan satu hiburan selamanya, aku lepas yang mana?", textA: "Hidup Tanpa Musik", imgA: U("1505740420928-5e560c06d30e"), textB: "Hidup Tanpa Film / Video", imgB: U("1522869635100-9f4c5e86aa37"), answer: "" },
    { prompt: "Skenario nyasar mana yang menurutku lebih gampang aku hadapi?", textA: "Tersesat di Hutan", imgA: U("1441974231531-c6227db76b6e"), textB: "Tersesat di Kota Asing", imgB: U("1477959858617-67f85cf4f1df"), answer: "" },
    { prompt: "Bakat instan mana yang paling pengen aku kuasai sekarang juga?", textA: "Bisa Semua Bahasa Dunia", imgA: U("1456513080510-7bf3a84b82f8"), textB: "Jago Main Semua Alat Musik", imgB: U("1510915361894-db8b60106cb1"), answer: "" },
    { prompt: "Kalau menang undian voucher gratis seumur hidup, aku pilih yang mana?", textA: "Gratis Kopi Seumur Hidup", imgA: U("1509042239860-f550ce710b93"), textB: "Gratis Pizza Seumur Hidup", imgB: U("1513104890138-7c749659a591"), answer: "" },
    { prompt: "Kalau masuk ke dunia fiksi, aku lebih cocok jadi siapa?", textA: "Karakter Game Petualangan", imgA: U("1542751371-adc38448a05e"), textB: "Superhero Film", imgB: U("1531259683007-016a7b628fc3"), answer: "" },
    { prompt: "Kondisi cuaca ekstrem mana yang masih lebih bisa aku tahan?", textA: "Cuaca Panas Terik", imgA: U("1495616811223-4d98c6e9c869"), textB: "Cuaca Dingin Menggigil", imgB: U("1515694346937-94d85e41e6f0"), answer: "" },
    { prompt: "Kemampuan tubuh ajaib mana yang paling berguna buat hidupku?", textA: "Nggak Pernah Ngantuk", imgA: U("1519681393784-d120267933ba"), textB: "Nggak Pernah Lapar", imgB: U("1568901346375-23c9450c58cd"), answer: "" },
    { prompt: "Benda ajaib dari masa depan mana yang paling aku mau?", textA: "Kamera Pemotret Masa Lalu", imgA: U("1516035069371-29a1b244cc32"), textB: "Sepatu Lari Super Cepat", imgB: U("1555529669-e69e7aa0ba9a"), answer: "" },
    { prompt: "Petualangan keliling dunia mana yang bakal aku ambil duluan?", textA: "Keliling Dunia Naik Kereta", imgA: U("1474487548417-781cb71495f3"), textB: "Camping di Puncak Gunung", imgB: U("1464822759023-fed622ff2c3b"), answer: "" },
    { prompt: "Kalau seumur hidup cuma boleh makan satu rasa, aku pilih mana?", textA: "Serba Manis (Dessert)", imgA: U("1551024601-bec78aea704b"), textB: "Serba Pedas", imgB: U("1588166524941-3bf61a9c41db"), answer: "" }
  ]
};

const THEME_KEYS = ["sehari_hari", "kebiasaan", "healing", "tugas", "random"];
const ALL_PRESETS = [];
THEME_KEYS.forEach(tKey => {
  TEMPLATES[tKey].forEach((item) => {
    item.presetId = ALL_PRESETS.length;
    ALL_PRESETS.push(item);
  });
});

const FALLBACK_IMG = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300'><rect width='100%' height='100%' fill='%23cbd5e1'/><text x='50%' y='50%' dominant-baseline='middle' text-anchor='middle' fill='%23334155' font-family='sans-serif' font-weight='bold' font-size='18'>Foto Pilihan</text></svg>";

let selectedThemes = ["sehari_hari"];
let targetQuestionCount = 10;
let activeStyleTheme = "theme-brutalism";
let currentQuestions = [];
let activeQuizData = null;
let currentQuizEncoded = "";
let playIndex = 0;
let playScore = 0;
let friendName = "";
let isAnswering = false;
let latestResultLink = "";

// =========================================================
// 2. HELPER COPY ANTI GAGAL (MENDUKUNG WEBVIEW WA / IG)
// =========================================================
function copyTextReliable(text, btnEl, defaultText) {
  const onSuccess = () => {
    btnEl.textContent = "Tersalin!";
    setTimeout(() => (btnEl.textContent = defaultText), 2200);
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(onSuccess).catch(() => fallbackCopy(text, onSuccess));
  } else {
    fallbackCopy(text, onSuccess);
  }
}

function fallbackCopy(text, callback) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.style.position = "fixed";
  temp.style.opacity = "0";
  document.body.appendChild(temp);
  temp.focus();
  temp.select();
  temp.setSelectionRange(0, 99999);
  try {
    document.execCommand("copy");
    callback();
  } catch (e) {
    prompt("Salin manual link di bawah ini:", text);
  }
  document.body.removeChild(temp);
}

// =========================================================
// 3. LOGIKA MULTI-TEMA & JUMLAH SOAL
// =========================================================
function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildMixedQuestions() {
  const pools = selectedThemes.map(themeKey => {
    const cloned = JSON.parse(JSON.stringify(TEMPLATES[themeKey]));
    return shuffleArray(cloned).map(q => ({
      ...q,
      themeLabel: THEME_LABELS[themeKey]
    }));
  });

  const mixed = [];
  let round = 0;
  while (mixed.length < targetQuestionCount) {
    let addedInRound = false;
    for (let i = 0; i < pools.length; i++) {
      if (round < pools[i].length && mixed.length < targetQuestionCount) {
        mixed.push(pools[i][round]);
        addedInRound = true;
      }
    }
    if (!addedInRound) break;
    round++;
  }

  currentQuestions = mixed;
  renderQuestionEditors();
}

function updateThemeButtonsUI() {
  document.getElementById("selected-theme-count").textContent = `${selectedThemes.length}/5 dipilih`;
  document.querySelectorAll("#template-buttons .btn-chip").forEach(btn => {
    const key = btn.dataset.template;
    btn.classList.toggle("active", selectedThemes.includes(key));
  });
}

document.querySelectorAll("#template-buttons .btn-chip").forEach(btn => {
  btn.addEventListener("click", () => {
    const key = btn.dataset.template;
    if (selectedThemes.includes(key)) {
      if (selectedThemes.length === 1) return;
      selectedThemes = selectedThemes.filter(item => item !== key);
    } else {
      if (selectedThemes.length >= 5) return;
      selectedThemes.push(key);
    }
    updateThemeButtonsUI();
    buildMixedQuestions();
  });
});

document.querySelectorAll("#count-buttons .count-btn").forEach(btn => {
  btn.addEventListener("click", () => {
    const count = parseInt(btn.dataset.count, 10);
    if (count === targetQuestionCount) return;

    targetQuestionCount = count;
    document.querySelectorAll("#count-buttons .count-btn").forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    buildMixedQuestions();
  });
});

document.getElementById("btn-reshuffle").addEventListener("click", () => {
  buildMixedQuestions();
});

// =========================================================
// 4. SWITCHER GAYA UI & NAVIGASI VIEW
// =========================================================
function applyStyleTheme(themeClass) {
  activeStyleTheme = themeClass;
  document.body.className = themeClass;
  document.querySelectorAll(".theme-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.theme === themeClass);
  });
}

document.querySelectorAll(".theme-btn").forEach(btn => {
  btn.addEventListener("click", () => applyStyleTheme(btn.dataset.theme));
});

function switchView(viewId) {
  document.querySelectorAll(".view").forEach(v => v.classList.remove("active"));
  document.getElementById(viewId).classList.add("active");
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function renderQuestionEditors() {
  const container = document.getElementById("questions-list");
  document.getElementById("question-count").textContent = currentQuestions.length;
  container.innerHTML = "";

  currentQuestions.forEach((q, idx) => {
    const item = document.createElement("div");
    item.className = "q-item";
    item.id = `q-card-${idx}`;
    item.innerHTML = `
      <div class="q-top">
        <div class="q-title-group">
          <span>SOAL #${idx + 1}</span>
          ${q.themeLabel ? `<span class="q-theme-tag">${q.themeLabel}</span>` : ""}
        </div>
        ${currentQuestions.length > 2 ? `<button type="button" class="btn-delete-q" onclick="deleteQuestion(${idx})">Hapus</button>` : ""}
      </div>

      <input type="text" class="q-prompt-input" value="${q.prompt}" placeholder="Tulis pertanyaan cerita..." oninput="updatePrompt(${idx}, this.value)" />

      <div class="option-pair">
        <div class="option-editor ${q.answer === 'A' ? 'selected-answer' : ''}">
          <img src="${q.imgA}" onerror="this.src='${FALLBACK_IMG}'" class="preview-thumb" />
          <input type="text" value="${q.textA}" placeholder="Pilihan A" oninput="updateText(${idx}, 'A', this.value)" />
          <div class="photo-tools">
            <button type="button" class="btn-mini" onclick="promptPhotoUrl(${idx}, 'A')">Link Foto</button>
            <label class="btn-mini">Upload<input type="file" accept="image/*" hidden onchange="uploadPhoto(${idx}, 'A', this)" /></label>
          </div>
          <button type="button" class="btn-pick-answer" onclick="setAnswer(${idx}, 'A')">
            ${q.answer === 'A' ? '✓ Jawaban Gue' : 'Pilih Ini'}
          </button>
        </div>

        <div class="option-editor ${q.answer === 'B' ? 'selected-answer' : ''}">
          <img src="${q.imgB}" onerror="this.src='${FALLBACK_IMG}'" class="preview-thumb" />
          <input type="text" value="${q.textB}" placeholder="Pilihan B" oninput="updateText(${idx}, 'B', this.value)" />
          <div class="photo-tools">
            <button type="button" class="btn-mini" onclick="promptPhotoUrl(${idx}, 'B')">Link Foto</button>
            <label class="btn-mini">Upload<input type="file" accept="image/*" hidden onchange="uploadPhoto(${idx}, 'B', this)" /></label>
          </div>
          <button type="button" class="btn-pick-answer" onclick="setAnswer(${idx}, 'B')">
            ${q.answer === 'B' ? '✓ Jawaban Gue' : 'Pilih Ini'}
          </button>
        </div>
      </div>
    `;
    container.appendChild(item);
  });
}

function updatePrompt(idx, value) {
  currentQuestions[idx].prompt = value;
}

function updateText(idx, side, value) {
  if (side === "A") currentQuestions[idx].textA = value;
  else currentQuestions[idx].textB = value;
}

function setAnswer(idx, side) {
  currentQuestions[idx].answer = side;
  renderQuestionEditors();
}

function deleteQuestion(idx) {
  currentQuestions.splice(idx, 1);
  renderQuestionEditors();
}

function promptPhotoUrl(idx, side) {
  const url = prompt("Tempelkan link gambar (https://...):");
  if (url && url.trim() !== "") {
    if (side === "A") currentQuestions[idx].imgA = url.trim();
    else currentQuestions[idx].imgB = url.trim();
    renderQuestionEditors();
  }
}

function uploadPhoto(idx, side, inputEl) {
  const file = inputEl.files[0];
  if (!file) return;

  const reader = new FileReader();
  reader.onload = function (event) {
    const img = new Image();
    img.onload = function () {
      const canvas = document.createElement("canvas");
      const maxWidth = 140;
      const scale = maxWidth / img.width;
      canvas.width = maxWidth;
      canvas.height = img.height * scale;

      const ctx = canvas.getContext("2d");
      ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

      const compressedDataUrl = canvas.toDataURL("image/jpeg", 0.45);
      if (side === "A") currentQuestions[idx].imgA = compressedDataUrl;
      else currentQuestions[idx].imgB = compressedDataUrl;
      renderQuestionEditors();
    };
    img.src = event.target.result;
  };
  reader.readAsDataURL(file);
}

document.getElementById("btn-add-question").addEventListener("click", () => {
  currentQuestions.push({
    prompt: "Kalau lagi santai, aku lebih pilih yang mana?",
    textA: "Pilihan A",
    imgA: U("1518455027359-f3f8164ba6bd"),
    textB: "Pilihan B",
    imgB: U("1498050108023-c5249f4df085"),
    answer: "",
    themeLabel: "Custom"
  });
  renderQuestionEditors();
});

// =========================================================
// 5. KOMPRESI SUPER PENDEK (PRESET ID + URL-SAFE BASE64)
// =========================================================
const UNSPLASH_PREFIX = "https://images.unsplash.com/photo-";
const UNSPLASH_SUFFIX = "?w=450&q=75";

function packUrl(url) {
  if (url.startsWith(UNSPLASH_PREFIX) && url.endsWith(UNSPLASH_SUFFIX)) {
    return "~" + url.slice(UNSPLASH_PREFIX.length, -UNSPLASH_SUFFIX.length);
  }
  return url;
}

function unpackUrl(str) {
  if (str.startsWith("~")) {
    return UNSPLASH_PREFIX + str.slice(1) + UNSPLASH_SUFFIX;
  }
  return str;
}

function toUrlSafeBase64(str) {
  const bytes = new TextEncoder().encode(str);
  let bin = "";
  bytes.forEach(b => (bin += String.fromCharCode(b)));
  return btoa(bin).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function fromUrlSafeBase64(b64) {
  let std = b64.replace(/-/g, "+").replace(/_/g, "/");
  while (std.length % 4) std += "=";
  const bin = atob(std);
  const bytes = Uint8Array.from(bin, c => c.charCodeAt(0));
  return new TextDecoder().decode(bytes);
}

function encodeQuizData(quizObj) {
  const compact = {
    c: quizObj.creator,
    m: quizObj.minScore,
    s: quizObj.secret,
    t: quizObj.styleTheme === "theme-neumorphism" ? 1 : 0,
    q: quizObj.questions.map(item => {
      if (typeof item.presetId === "number" && ALL_PRESETS[item.presetId]) {
        const orig = ALL_PRESETS[item.presetId];
        if (
          orig.prompt === item.prompt &&
          orig.textA === item.textA &&
          orig.imgA === item.imgA &&
          orig.textB === item.textB &&
          orig.imgB === item.imgB
        ) {
          return [item.presetId, item.answer];
        }
      }
      return [
        item.prompt || "Mana yang lebih aku pilih?",
        item.textA,
        packUrl(item.imgA),
        item.textB,
        packUrl(item.imgB),
        item.answer
      ];
    })
  };
  return toUrlSafeBase64(JSON.stringify(compact));
}

function decodeQuizData(encodedStr) {
  const jsonStr = fromUrlSafeBase64(encodedStr);
  const compact = JSON.parse(jsonStr);
  return {
    creator: compact.c,
    minScore: compact.m,
    secret: compact.s,
    styleTheme: compact.t === 1 ? "theme-neumorphism" : "theme-brutalism",
    questions: compact.q.map(arr => {
      if (arr.length === 2 && typeof arr[0] === "number" && ALL_PRESETS[arr[0]]) {
        const orig = ALL_PRESETS[arr[0]];
        return {
          prompt: orig.prompt,
          textA: orig.textA,
          imgA: orig.imgA,
          textB: orig.textB,
          imgB: orig.imgB,
          answer: arr[1]
        };
      }
      return {
        prompt: arr[0],
        textA: arr[1],
        imgA: unpackUrl(arr[2]),
        textB: arr[3],
        imgB: unpackUrl(arr[4]),
        answer: arr[5]
      };
    })
  };
}

document.getElementById("btn-generate").addEventListener("click", () => {
  const unansweredIdx = currentQuestions.findIndex(q => q.answer !== "A" && q.answer !== "B");
  if (unansweredIdx !== -1) {
    const targetCard = document.getElementById(`q-card-${unansweredIdx}`);
    if (targetCard) {
      targetCard.classList.add("missing-answer");
      targetCard.scrollIntoView({ behavior: "smooth", block: "center" });
    }
    alert(`Pilih jawabanmu dulu di Soal #${unansweredIdx + 1} sebelum membuat link!`);
    return;
  }

  const name = document.getElementById("creator-name").value.trim() || "Aku";
  const minScore = parseInt(document.getElementById("min-score").value, 10);
  const secret = document.getElementById("secret-message").value.trim() || "Makasih udah kenal aku sejauh ini!";

  const payload = {
    creator: name,
    minScore: minScore,
    secret: secret,
    styleTheme: activeStyleTheme,
    questions: currentQuestions
  };

  currentQuizEncoded = encodeQuizData(payload);
  const fullUrl = `${window.location.origin}${window.location.pathname}?quiz=${currentQuizEncoded}`;

  document.getElementById("share-url").value = fullUrl;
  document.getElementById("share-box").classList.remove("hidden");
  document.getElementById("url-warning").classList.toggle("hidden", fullUrl.length < 1800);
  activeQuizData = payload;
});

document.getElementById("btn-copy").addEventListener("click", (e) => {
  const val = document.getElementById("share-url").value;
  copyTextReliable(val, e.currentTarget, "Salin");
});

document.getElementById("btn-preview-play").addEventListener("click", () => {
  if (activeQuizData) setupPlayerIntro(activeQuizData);
});

// =========================================================
// 6. LOGIKA BERMAIN TEMAN & KARTU HASIL
// =========================================================
function setupPlayerIntro(quizData) {
  activeQuizData = quizData;
  if (currentQuizEncoded) {
    history.replaceState(null, "", `${window.location.pathname}?quiz=${currentQuizEncoded}`);
  }
  if (quizData.styleTheme) {
    applyStyleTheme(quizData.styleTheme);
  }
  document.getElementById("intro-title").textContent = `Seberapa kenal kamu sama ${quizData.creator}?`;
  document.getElementById("intro-subtitle").innerHTML = `Tebak pilihan favoritnya lewat <strong>${quizData.questions.length} ronde cepat</strong> This or That.`;
  document.getElementById("play-intro").classList.remove("hidden");
  document.getElementById("play-arena").classList.add("hidden");
  switchView("view-play");
}

document.getElementById("btn-start-quiz").addEventListener("click", () => {
  friendName = document.getElementById("friend-name").value.trim() || "Teman Misterius";
  playIndex = 0;
  playScore = 0;
  isAnswering = false;

  document.getElementById("play-intro").classList.add("hidden");
  document.getElementById("play-arena").classList.remove("hidden");
  document.getElementById("creator-tag").textContent = `Kuis ${activeQuizData.creator}`;
  renderPlayQuestion();
});

function renderPlayQuestion() {
  isAnswering = false;
  const total = activeQuizData.questions.length;
  const q = activeQuizData.questions[playIndex];

  document.getElementById("progress-text").textContent = `Soal ${playIndex + 1} dari ${total}`;
  document.getElementById("progress-fill").style.width = `${((playIndex + 1) / total) * 100}%`;
  document.getElementById("arena-prompt-text").textContent = q.prompt || "Mana yang lebih dipilih dia?";

  const imgA = document.getElementById("img-a");
  const imgB = document.getElementById("img-b");
  imgA.src = q.imgA;
  imgA.onerror = () => (imgA.src = FALLBACK_IMG);
  imgB.src = q.imgB;
  imgB.onerror = () => (imgB.src = FALLBACK_IMG);

  document.getElementById("text-a").textContent = q.textA;
  document.getElementById("text-b").textContent = q.textB;
}

function handleChoice(selectedSide) {
  if (isAnswering) return;
  isAnswering = true;

  const pickedCard = document.getElementById(selectedSide === "A" ? "choice-a" : "choice-b");
  pickedCard.classList.add("picked");

  const q = activeQuizData.questions[playIndex];
  if (selectedSide === q.answer) playScore++;

  setTimeout(() => {
    pickedCard.classList.remove("picked");
    playIndex++;
    if (playIndex < activeQuizData.questions.length) {
      renderPlayQuestion();
    } else {
      renderResultScreen({
        creator: activeQuizData.creator,
        friend: friendName,
        score: playScore,
        total: activeQuizData.questions.length,
        minScore: activeQuizData.minScore,
        secret: activeQuizData.secret,
        styleTheme: activeQuizData.styleTheme
      });
    }
  }, 350);
}

document.getElementById("choice-a").addEventListener("click", () => handleChoice("A"));
document.getElementById("choice-b").addEventListener("click", () => handleChoice("B"));

function renderResultScreen(resData) {
  if (resData.styleTheme) {
    applyStyleTheme(resData.styleTheme);
  }

  const percentage = Math.round((resData.score / resData.total) * 100);
  document.getElementById("res-friend").textContent = resData.friend;
  document.getElementById("res-creator").textContent = resData.creator;
  document.getElementById("res-score").textContent = `${percentage}%`;
  document.getElementById("res-fraction").textContent = `${resData.score}/${resData.total} BENAR`;

  let title = "";
  let desc = "";
  if (percentage >= 80) {
    title = "Bestie Sejati / Soulmate";
    desc = `Gokil! Kamu hapal luar dalam sama kebiasaan ${resData.creator}.`;
  } else if (percentage >= 50) {
    title = "Teman Nongkrong Asik";
    desc = "Lumayan kenal, tapi masih ada beberapa sisi rahasia yang belum ketebak.";
  } else {
    title = "Stranger yang Nyasar";
    desc = "Waduh, kayaknya kalian perlu jadwalin nongkrong bareng lagi deh!";
  }

  document.getElementById("res-title").textContent = title;
  document.getElementById("res-desc").textContent = desc;

  const vaultBox = document.getElementById("vault-box");
  if (percentage >= resData.minScore) {
    vaultBox.classList.remove("locked");
    vaultBox.classList.add("unlocked");
    document.getElementById("vault-icon").textContent = "🔓";
    document.getElementById("vault-status").textContent = `Pesan Rahasia dari ${resData.creator}:`;
    document.getElementById("vault-content").textContent = `"${resData.secret}"`;
  } else {
    vaultBox.classList.add("locked");
    vaultBox.classList.remove("unlocked");
    document.getElementById("vault-icon").textContent = "🔒";
    document.getElementById("vault-status").textContent = "Pesan Rahasia Terkunci";
    document.getElementById("vault-content").textContent = `Butuh skor minimal ${resData.minScore}% untuk membuka pesan dari ${resData.creator}.`;
  }

  const encodedResult = toUrlSafeBase64(JSON.stringify(resData));
  latestResultLink = `${window.location.origin}${window.location.pathname}?res=${encodedResult}`;

  // Otomatis update address bar browser ke link hasil agar aman jika disalin manual
  history.replaceState(null, "", `?res=${encodedResult}`);

  const retryBtn = document.getElementById("btn-retry");
  retryBtn.classList.toggle("hidden", !activeQuizData);

  switchView("view-result");
}

document.getElementById("btn-share-result").addEventListener("click", (e) => {
  if (!latestResultLink) return;
  copyTextReliable(latestResultLink, e.currentTarget, "Salin Link Hasil untuk Dikirim Balik");
});

document.getElementById("btn-retry").addEventListener("click", () => {
  if (activeQuizData) setupPlayerIntro(activeQuizData);
});

document.getElementById("btn-create-own").addEventListener("click", () => {
  currentQuizEncoded = "";
  history.replaceState(null, "", window.location.pathname);
  updateThemeButtonsUI();
  buildMixedQuestions();
  switchView("view-creator");
});

// =========================================================
// 7. INISIALISASI LANGSUNG SAAT HALAMAN SIAP
// =========================================================
function initApp() {
  const params = new URLSearchParams(window.location.search);
  const hash = window.location.hash;

  const resParam = params.get("res") || (hash.startsWith("#res=") ? hash.slice(5) : null);
  if (resParam) {
    try {
      const parsedResult = JSON.parse(fromUrlSafeBase64(resParam));
      renderResultScreen(parsedResult);
      return;
    } catch (err) {
      alert("Link hasil kuis rusak atau terpotong saat disalin.");
    }
  }

  const quizParam = params.get("quiz") || (hash.startsWith("#quiz=") ? hash.slice(6) : null);
  if (quizParam) {
    try {
      currentQuizEncoded = quizParam;
      const parsedQuiz = decodeQuizData(quizParam);
      setupPlayerIntro(parsedQuiz);
      return;
    } catch (err) {
      alert("Link kuis terpotong atau tidak lengkap. Pastikan menyalin seluruh link dari pembuat kuis.");
    }
  }

  updateThemeButtonsUI();
  buildMixedQuestions();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initApp);
} else {
  initApp();
}