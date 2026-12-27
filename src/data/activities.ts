import { ActivityDefinition } from '../types';
import { COLORING_SCENES } from './coloringScenes';
import { PUZZLE_SCENES } from './puzzleScenes';

const HIJAIYAH_LETTERS = [
  { ar: 'ا', name: 'Alif' },
  { ar: 'ب', name: 'Ba' },
  { ar: 'ت', name: 'Ta' },
  { ar: 'ث', name: 'Tsa' },
  { ar: 'ج', name: 'Jim' },
  { ar: 'ح', name: 'Ha' },
  { ar: 'خ', name: 'Kha' },
  { ar: 'د', name: 'Dal' },
  { ar: 'ذ', name: 'Dzal' },
  { ar: 'ر', name: 'Ra' },
  { ar: 'ز', name: 'Zai' },
  { ar: 'س', name: 'Sin' },
  { ar: 'ش', name: 'Syin' },
  { ar: 'ص', name: 'Shad' },
  { ar: 'ض', name: 'Dhad' },
  { ar: 'ط', name: 'Tha' },
  { ar: 'ظ', name: 'Zha' },
  { ar: 'ع', name: 'Ain' },
  { ar: 'غ', name: 'Ghain' },
  { ar: 'ف', name: 'Fa' },
];

const ABC_DATA = [
  { letter: 'A', word: 'Apel', visual: 'apel', color: '#FB7185' },
  { letter: 'B', word: 'Bunga', visual: 'bunga', color: '#F472B6' },
  { letter: 'C', word: 'Cahaya', visual: 'star', color: '#FACC15' },
  { letter: 'D', word: 'Domba', visual: 'domba', color: '#38BDF8' },
  { letter: 'E', word: 'Es Krim', visual: 'es-krim', color: '#FB7185' },
  { letter: 'F', word: 'Foto', visual: 'book', color: '#A855F7' },
  { letter: 'G', word: 'Gajah', visual: 'gajah', color: '#60A5FA' },
  { letter: 'H', word: 'Hati', visual: 'heart', color: '#EF4444' },
  { letter: 'I', word: 'Ikan', visual: 'ikan', color: '#38BDF8' },
  { letter: 'J', word: 'Jerapah', visual: 'jerapah', color: '#F59E0B' },
  { letter: 'K', word: 'Kucing', visual: 'kucing', color: '#FB923C' },
  { letter: 'L', word: 'Lentera', visual: 'lentera', color: '#FACC15' },
  { letter: 'M', word: 'Masjid', visual: 'masjid', color: '#2DD4BF' },
  { letter: 'N', word: 'Nakhoda', visual: 'kapal', color: '#0EA5E9' },
  { letter: 'O', word: 'Ombak', visual: 'ikan', color: '#38BDF8' },
  { letter: 'P', word: 'Pelangi', visual: 'pelangi', color: '#C084FC' },
  { letter: 'R', word: 'Rumah', visual: 'rumah', color: '#FB7185' },
  { letter: 'S', word: 'Semangka', visual: 'semangka', color: '#4ADE80' },
  { letter: 'T', word: 'Taman', visual: 'pohon', color: '#22C55E' },
  { letter: 'U', word: 'Unta', visual: 'unta', color: '#F59E0B' },
];

const PICTURE_QUIZZES = [
  { name: 'Masjid', visual: 'masjid', distractors: ['Rumah', 'Kapal', 'Mobil'], color: '#2DD4BF' },
  { name: 'Kucing', visual: 'kucing', distractors: ['Ikan', 'Apel', 'Pohon'], color: '#FB923C' },
  { name: 'Apel', visual: 'apel', distractors: ['Semangka', 'Es Krim', 'Bunga'], color: '#FB7185' },
  { name: 'Mobil', visual: 'mobil', distractors: ['Pesawat', 'Kereta', 'Kapal'], color: '#38BDF8' },
  { name: 'Bunga', visual: 'bunga', distractors: ['Pohon', 'Pelangi', 'Lentera'], color: '#F472B6' },
  { name: 'Pelangi', visual: 'pelangi', distractors: ['Bulan Sabit', 'Bintang', 'Bunga'], color: '#A855F7' },
  { name: 'Ikan', visual: 'ikan', distractors: ['Kucing', 'Kupu-Kupu', 'Gajah'], color: '#38BDF8' },
  { name: 'Kupu-Kupu', visual: 'kupu-kupu', distractors: ['Ikan', 'Bunga', 'Lebah'], color: '#C084FC' },
  { name: 'Rumah', visual: 'rumah', distractors: ['Masjid', 'Kereta', 'Kapal'], color: '#FB7185' },
  { name: 'Pesawat', visual: 'pesawat', distractors: ['Mobil', 'Kapal', 'Kereta'], color: '#38BDF8' },
  { name: 'Semangka', visual: 'semangka', distractors: ['Apel', 'Es Krim', 'Bunga'], color: '#4ADE80' },
  { name: 'Kapal Layar', visual: 'kapal', distractors: ['Pesawat', 'Mobil', 'Kereta'], color: '#0EA5E9' },
  { name: 'Lentera', visual: 'lentera', distractors: ['Buku', 'Piala', 'Bintang'], color: '#FACC15' },
  { name: 'Es Krim', visual: 'es-krim', distractors: ['Apel', 'Semangka', 'Bunga'], color: '#F472B6' },
  { name: 'Kereta Api', visual: 'kereta', distractors: ['Mobil', 'Kapal', 'Pesawat'], color: '#EF4444' },
  { name: 'Pohon', visual: 'pohon', distractors: ['Bunga', 'Rumah', 'Masjid'], color: '#22C55E' },
  { name: 'Bintang Laut', visual: 'bintang-laut', distractors: ['Ikan', 'Bulan Sabit', 'Pelangi'], color: '#FACC15' },
  { name: 'Bulan Sabit', visual: 'bulan-sabit', distractors: ['Pelangi', 'Lentera', 'Piala'], color: '#FDE047' },
  { name: 'Piala Juara', visual: 'trophy', distractors: ['Lentera', 'Buku', 'Kompas'], color: '#F59E0B' },
  { name: 'Buku Cerita', visual: 'book', distractors: ['Lentera', 'Rumah', 'Kompas'], color: '#38BDF8' },
];

const COLOR_3D_ITEMS = [
  { id: 'merah', name: 'Merah', hex: '#EF4444' },
  { id: 'biru', name: 'Biru', hex: '#38BDF8' },
  { id: 'kuning', name: 'Kuning', hex: '#FACC15' },
  { id: 'hijau', name: 'Hijau', hex: '#4ADE80' },
  { id: 'oranye', name: 'Oranye', hex: '#FB923C' },
  { id: 'ungu', name: 'Ungu', hex: '#C084FC' },
  { id: 'pink', name: 'Merah Muda', hex: '#F472B6' },
  { id: 'toska', name: 'Toska', hex: '#2DD4BF' },
  { id: 'cokelat', name: 'Cokelat', hex: '#B45309' },
  { id: 'indigo', name: 'Biru Tua', hex: '#4F46E5' },
];

const SHAPE_3D_ITEMS = [
  { id: 'lingkaran', name: 'Lingkaran', hex: '#FB7185' },
  { id: 'persegi', name: 'Persegi', hex: '#38BDF8' },
  { id: 'segitiga', name: 'Segitiga', hex: '#FACC15' },
  { id: 'bintang', name: 'Bintang', hex: '#F59E0B' },
  { id: 'bulan', name: 'Bulan Sabit', hex: '#A855F7' },
  { id: 'hati', name: 'Hati', hex: '#F43F5E' },
  { id: 'ketupat', name: 'Belah Ketupat', hex: '#2DD4BF' },
  { id: 'oval', name: 'Oval', hex: '#4ADE80' },
  { id: 'segienam', name: 'Segi Enam', hex: '#60A5FA' },
  { id: 'kubah', name: 'Kubah', hex: '#FB923C' },
];

const ANIMAL_FACTS = [
  { name: 'Kucing', clue: 'Hewan kesayangan Nabi Muhammad yang suka mengeong lembut.', visual: 'kucing', color: '#FB923C', wrong: ['Singa', 'Ikan'] },
  { name: 'Lebah', clue: 'Hewan kecil yang membuat madu manis dan disebut di Al-Qur’an.', visual: 'lebah', color: '#FACC15', wrong: ['Kucing', 'Gajah'] },
  { name: 'Unta', clue: 'Hewan kuat yang sabar berjalan di padang pasir.', visual: 'unta', color: '#F59E0B', wrong: ['Ikan', 'Bebek'] },
  { name: 'Domba', clue: 'Hewan berbulu lembut putih yang makan rumput hijau.', visual: 'domba', color: '#E2E8F0', wrong: ['Kupu-Kupu', 'Ikan'] },
  { name: 'Ikan', clue: 'Hewan yang berenang lincah di dalam air laut dan sungai.', visual: 'ikan', color: '#38BDF8', wrong: ['Jerapah', 'Kelinci'] },
  { name: 'Kelinci', clue: 'Hewan bertelinga panjang yang suka melompat dan makan wortel.', visual: 'kelinci', color: '#F472B6', wrong: ['Ikan', 'Unta'] },
  { name: 'Gajah', clue: 'Hewan darat besar yang punya belalai panjang dan telinga lebar.', visual: 'gajah', color: '#60A5FA', wrong: ['Lebah', 'Kucing'] },
  { name: 'Jerapah', clue: 'Hewan berleher sangat panjang untuk makan daun di pohon tinggi.', visual: 'jerapah', color: '#FBBF24', wrong: ['Bebek', 'Domba'] },
  { name: 'Kupu-Kupu', clue: 'Serangga bersayap warna-warni yang suka hinggap di bunga.', visual: 'kupu-kupu', color: '#C084FC', wrong: ['Gajah', 'Unta'] },
  { name: 'Bebek', clue: 'Hewan yang suka berenang di kolam dan bersuara wek-wek.', visual: 'bebek', color: '#FDE047', wrong: ['Singa', 'Jerapah'] },
];

const GOOD_HABITS = [
  { q: 'Sebelum makan makanan yang lezat, anak Muslim membaca...', a: 'Bismillahirrahmanirrahim', wrong: ['Berteriak keras', 'Langsung tidur'], visual: 'apel' },
  { q: 'Saat bertemu teman atau guru di pagi hari, kita mengucapkan...', a: 'Assalamu’alaikum', wrong: ['Permisi pergi', 'Diam saja'], visual: 'heart' },
  { q: 'Setelah selesai bermain mainan di rumah, sebaiknya kita...', a: 'Merapikan mainan kembali', wrong: ['Membiarkan berantakan', 'Menangis'], visual: 'rumah' },
  { q: 'Jika menerima hadiah atau bantuan dari teman, kita ucapkan...', a: 'Terima kasih & Alhamdulillah', wrong: ['Marah-marah', 'Acuh tak acuh'], visual: 'trophy' },
  { q: 'Sebelum tidur malam, agar tubuh sehat dan terlindungi kita...', a: 'Gosok gigi dan berdoa', wrong: ['Makan permen banyak', 'Bermain sampai pagi'], visual: 'bulan-sabit' },
  { q: 'Jika melihat ibu membawa barang berat, sikap terpuji kita adalah...', a: 'Membantu ibu dengan gembira', wrong: ['Pura-pura tidak lihat', 'Lari bermain'], visual: 'heart' },
  { q: 'Saat mendengar suara adzan dari masjid, kita sebaiknya...', a: 'Menjawab adzan dan bersiap shalat', wrong: ['Menyetel musik keras', 'Mengabaikan'], visual: 'masjid' },
  { q: 'Agar badan tetap sehat dan wangi, sebelum makan kita wajib...', a: 'Mencuci tangan pakai sabun', wrong: ['Bermain lumpur lagi', 'Langsung menyentuh kue'], visual: 'bunga' },
  { q: 'Jika tidak sengaja berbuat salah kepada teman, kita harus...', a: 'Meminta maaf dengan tulus', wrong: ['Menyalahkan teman', 'Kabur bersembunyi'], visual: 'star' },
  { q: 'Ketika teman tidak membawa bekal kue, sikap baik kita adalah...', a: 'Berbagi kue dengan ikhlas', wrong: ['Mengejek teman', 'Bersembunyi'], visual: 'es-krim' },
];

const READING_WORDS = [
  { word: 'BAJU', syl: ['BA', 'JU'], visual: 'heart', meaning: 'Pakaian bersih yang kita pakai' },
  { word: 'BUKU', syl: ['BU', 'KU'], visual: 'book', meaning: 'Teman membaca penuh ilmu' },
  { word: 'BOLA', syl: ['BO', 'LA'], visual: 'star', meaning: 'Mainan bulat untuk olahraga' },
  { word: 'APEL', syl: ['A', 'PEL'], visual: 'apel', meaning: 'Buah merah manis dan sehat' },
  { word: 'IKAN', syl: ['I', 'KAN'], visual: 'ikan', meaning: 'Hewan yang berenang di air' },
  { word: 'MATA', syl: ['MA', 'TA'], visual: 'bunga', meaning: 'Anugerah Allah untuk melihat' },
  { word: 'PAGI', syl: ['PA', 'GI'], visual: 'pelangi', meaning: 'Waktu matahari baru terbit' },
  { word: 'ROTI', syl: ['RO', 'TI'], visual: 'es-krim', meaning: 'Makanan lezat untuk sarapan' },
  { word: 'SAPI', syl: ['SA', 'PI'], visual: 'domba', meaning: 'Hewan penghasil susu segar' },
  { word: 'KUDA', syl: ['KU', 'DA'], visual: 'jerapah', meaning: 'Hewan yang berlari kencang' },
  { word: 'RUMAH', syl: ['RU', 'MAH'], visual: 'rumah', meaning: 'Tempat tinggal keluarga tercinta' },
  { word: 'BUNGA', syl: ['BU', 'NGA'], visual: 'bunga', meaning: 'Tumbuhan indah yang harum' },
  { word: 'POHON', syl: ['PO', 'HON'], visual: 'pohon', meaning: 'Tumbuhan besar pemberi oksigen' },
  { word: 'BULAN', syl: ['BU', 'LAN'], visual: 'bulan-sabit', meaning: 'Cahaya lembut di malam hari' },
  { word: 'SALAM', syl: ['SA', 'LAM'], visual: 'heart', meaning: 'Sapaan doa penuh kedamaian' },
  { word: 'JUJUR', syl: ['JU', 'JUR'], visual: 'star', meaning: 'Berkata sesuai kebenaran' },
  { word: 'SABAR', syl: ['SA', 'BAR'], visual: 'compass', meaning: 'Hati tenang saat menghadapi ujian' },
  { word: 'MASJID', syl: ['MAS', 'JID'], visual: 'masjid', meaning: 'Rumah ibadah umat Islam' },
  { word: 'KAPAL', syl: ['KA', 'PAL'], visual: 'kapal', meaning: 'Kendaraan besar di lautan' },
  { word: 'KERETA', syl: ['KE', 'RE', 'TA'], visual: 'kereta', meaning: 'Kendaraan panjang di atas rel' },
];

const FRUITS_VEGGIES = [
  { name: 'Apel', kind: 'Buah', visual: 'apel', color: '#FB7185' },
  { name: 'Semangka', kind: 'Buah', visual: 'semangka', color: '#4ADE80' },
  { name: 'Kurma', kind: 'Buah Sunnah', visual: 'kurma', color: '#B45309' },
  { name: 'Pisang', kind: 'Buah', visual: 'pisang', color: '#FACC15' },
  { name: 'Jeruk', kind: 'Buah', visual: 'jeruk', color: '#FB923C' },
  { name: 'Stroberi', kind: 'Buah', visual: 'stroberi', color: '#EF4444' },
  { name: 'Anggur', kind: 'Buah', visual: 'anggur', color: '#A855F7' },
  { name: 'Wortel', kind: 'Sayur', visual: 'wortel', color: '#F97316' },
  { name: 'Brokoli', kind: 'Sayur', visual: 'brokoli', color: '#22C55E' },
  { name: 'Jagung', kind: 'Sayur', visual: 'jagung', color: '#FDE047' },
];

const VEHICLES = [
  { name: 'Mobil', place: 'Jalan Raya', visual: 'mobil', word: 'MOBIL', syl: ['MO', 'BIL'] },
  { name: 'Pesawat', place: 'Udara', visual: 'pesawat', word: 'PESAWAT', syl: ['PE', 'SA', 'WAT'] },
  { name: 'Kapal Laut', place: 'Lautan', visual: 'kapal', word: 'KAPAL', syl: ['KA', 'PAL'] },
  { name: 'Kereta Api', place: 'Rel Besi', visual: 'kereta', word: 'KERETA', syl: ['KE', 'RE', 'TA'] },
  { name: 'Bus Sekolah', place: 'Jalan Raya', visual: 'bus', word: 'BUS', syl: ['B', 'U', 'S'] },
  { name: 'Roket', place: 'Luar Angkasa', visual: 'roket', word: 'ROKET', syl: ['RO', 'KET'] },
  { name: 'Sepeda', place: 'Taman', visual: 'sepeda', word: 'SEPEDA', syl: ['SE', 'PE', 'DA'] },
  { name: 'Perahu Layar', place: 'Danau & Laut', visual: 'perahu', word: 'PERAHU', syl: ['PE', 'RA', 'HU'] },
  { name: 'Truk', place: 'Jalan Raya', visual: 'truk', word: 'TRUK', syl: ['T', 'R', 'U', 'K'] },
  { name: 'Taksi', place: 'Jalan Kota', visual: 'taksi', word: 'TAKSI', syl: ['TAK', 'SI'] },
];

const NATURE_TOPICS = [
  { q: 'Benda langit yang menerangi bumi di siang hari adalah...', a: 'Matahari', wrong: ['Bulan', 'Lampu'], visual: 'star' },
  { q: 'Muncul melengkung warna-warni indah setelah turun hujan adalah...', a: 'Pelangi', wrong: ['Awan gelap', 'Batu'], visual: 'pelangi' },
  { q: 'Agar lingkungan bersih dan sehat, sampah harus dibuang ke...', a: 'Tempat sampah', wrong: ['Sungai', 'Taman bunga'], visual: 'earth' },
  { q: 'Tumbuhan hijau memberi kita udara bersih dan sejuk. Kita harus...', a: 'Menyiram dan merawatnya', wrong: ['Mematahkan ranting', 'Membiarkan layu'], visual: 'pohon' },
  { q: 'Saat mencuci tangan dan berwudhu, kita sebaiknya menggunakan air...', a: 'Secukupnya dan hemat', wrong: ['Dibiarkan mengalir terus', 'Dibuang-buang'], visual: 'ikan' },
  { q: 'Siapa yang menciptakan langit, bumi, gunung, dan lautan yang indah?', a: 'Allah Subhanahu wa Ta’ala', wrong: ['Robot', 'Tidak ada'], visual: 'crescent' },
  { q: 'Lebah membantu bunga-bunga bermekaran. Kita harus...', a: 'Menyayangi hewan', wrong: ['Mengganggu sarangnya', 'Melempar batu'], visual: 'bunga' },
  { q: 'Pada malam hari, kita dapat melihat bulan dan kelap-kelip...', a: 'Bintang', wrong: ['Pelangi siang', 'Matahari'], visual: 'bulan-sabit' },
  { q: 'Udara di taman penuh pohon terasa sangat...', a: 'Segar dan sejuk', wrong: ['Panas berasap', 'Kotor'], visual: 'pohon' },
  { q: 'Menanam bibit pohon di halaman membuat bumi semakin...', a: 'Hijau dan asri', wrong: ['Gersang', 'Kotor'], visual: 'earth' },
];

const ISLAMIC_VALUES = [
  { q: 'Kalimat thayyibah "Alhamdulillah" artinya segala puji bagi Allah. Diucapkan saat...', a: 'Bersyukur mendapat nikmat', wrong: ['Marah', 'Sedih berlarut'], visual: 'mosque', word: 'SYUKUR', syl: ['SYU', 'KUR'] },
  { q: 'Kitab suci umat Islam yang menjadi pedoman hidup adalah...', a: 'Al-Qur’an', wrong: ['Kamus', 'Majalah'], visual: 'book', word: 'QURAN', syl: ['QUR', 'AN'] },
  { q: 'Dalam sehari semalam, umat Islam mengerjakan shalat wajib sebanyak...', a: '5 waktu', wrong: ['1 waktu', '10 waktu'], visual: 'mosque', word: 'SHALAT', syl: ['SHA', 'LAT'] },
  { q: 'Berbicara apa adanya dan tidak berbohong disebut sikap...', a: 'Jujur (Shiddiq)', wrong: ['Sombong', 'Malas'], visual: 'star', word: 'JUJUR', syl: ['JU', 'JUR'] },
  { q: 'Memberi sebagian rezeki kepada yang membutuhkan disebut...', a: 'Sedekah', wrong: ['Pelit', 'Menimbun'], visual: 'heart', word: 'SEDEKAH', syl: ['SE', 'DE', 'KAH'] },
  { q: 'Rasul terakhir dan teladan terbaik bagi seluruh umat Islam adalah...', a: 'Nabi Muhammad ﷺ', wrong: ['Raja Namrud', 'Firaun'], visual: 'crescent', word: 'NABI', syl: ['NA', 'BI'] },
  { q: 'Bulan suci tempat umat Islam berpuasa dan banyak berdoa adalah...', a: 'Bulan Ramadhan', wrong: ['Bulan Sabit saja', 'Hari Libur'], visual: 'lentera', word: 'PUASA', syl: ['PU', 'A', 'SA'] },
  { q: 'Ketika berjanji kepada teman, anak Muslim yang baik selalu...', a: 'Menepati janji (Amanah)', wrong: ['Melupakan janji', 'Berbohong'], visual: 'compass', word: 'AMANAH', syl: ['A', 'MA', 'NAH'] },
  { q: 'Kepada ayah dan ibu, kita wajib selalu bersikap...', a: 'Hormat, sayang, dan patuh', wrong: ['Membentak', 'Mengabaikan'], visual: 'heart', word: 'BAKTI', syl: ['BAK', 'TI'] },
  { q: 'Ketika masuk ke dalam masjid, kita mendahulukan kaki kanan dan...', a: 'Menjaga ketenangan & kebersihan', wrong: ['Berlari-lari teriak', 'Membuang sampah'], visual: 'masjid', word: 'ADAB', syl: ['A', 'DAB'] },
];

function rotateSlice<T>(arr: T[], start: number, count: number): T[] {
  const res: T[] = [];
  for (let i = 0; i < count; i += 1) {
    res.push(arr[(start + i) % arr.length]);
  }
  return res;
}

export function getActivitiesForIsland(islandId: number): ActivityDefinition[] {
  const list: ActivityDefinition[] = [];

  for (let lvl = 1; lvl <= 20; lvl += 1) {
    const idx = lvl - 1;

    switch (islandId) {
      case 1: {
        // Mewarnai Ceria (20)
        const scene = COLORING_SCENES[idx % COLORING_SCENES.length];
        list.push({
          islandId,
          level: lvl,
          title: `Warnai ${scene.title}`,
          instruction: `Pilih warna ceria di bawah lalu ketuk bagian gambar ${scene.title} untuk mewarnainya!`,
          iconTheme: scene.id,
          iconColor: '#FB7185',
          mode: 'coloring',
          coloringSceneId: scene.id,
        });
        break;
      }

      case 2: {
        // Petualangan Labirin (20)
        const size: 5 | 7 | 9 = lvl <= 7 ? 5 : lvl <= 14 ? 7 : 9;
        const pairs = [
          ['Kelinci', 'Wortel', 'kelinci', 'wortel'],
          ['Lebah', 'Bunga', 'lebah', 'bunga'],
          ['Anak Sholeh', 'Masjid', 'masjid', 'crescent'],
          ['Kucing', 'Ikan', 'kucing', 'ikan'],
          ['Kupu-Kupu', 'Taman', 'kupu-kupu', 'pohon'],
        ];
        const pair = pairs[idx % pairs.length];
        list.push({
          islandId,
          level: lvl,
          title: `Labirin ${pair[0]} #${lvl}`,
          instruction: `Bantu ${pair[0]} melewati jalan yang terbuka menuju ${pair[1]}!`,
          iconTheme: pair[2],
          iconColor: '#38BDF8',
          mode: 'maze',
          mazeSize: size,
          mazeSeed: lvl * 13 + 7,
          mazeStartLabel: pair[0],
          mazeGoalLabel: pair[1],
          mazeStartVisual: pair[2],
          mazeGoalVisual: pair[3],
        });
        break;
      }

      case 3: {
        // Mengenal Huruf ABC (1-15 Quiz, 16-20 Sorting)
        if (lvl <= 15) {
          const item = ABC_DATA[idx];
          const wrong1 = ABC_DATA[(idx + 4) % ABC_DATA.length];
          const wrong2 = ABC_DATA[(idx + 9) % ABC_DATA.length];
          const opts = [
            { id: item.letter, label: `Huruf ${item.letter}`, subLabel: item.word },
            { id: wrong1.letter, label: `Huruf ${wrong1.letter}`, subLabel: wrong1.word },
            { id: wrong2.letter, label: `Huruf ${wrong2.letter}`, subLabel: wrong2.word },
          ].sort((a, b) => (a.id.charCodeAt(0) + lvl) % 3 - (b.id.charCodeAt(0) + lvl) % 3);

          list.push({
            islandId,
            level: lvl,
            title: `Huruf ${item.letter} — ${item.word}`,
            instruction: `Kata "${item.word}" diawali dengan huruf apa? Ketuk jawabannya!`,
            iconTheme: item.visual,
            iconColor: item.color,
            mode: 'quiz',
            quizPrompt: `Kata "${item.word}" diawali huruf...`,
            quizVisualType: item.visual,
            quizOptions: opts,
            quizCorrectId: item.letter,
          });
        } else {
          const startCode = 65 + (lvl - 16) * 4;
          const items = [0, 1, 2, 3].map((offset) => {
            const ch = String.fromCharCode(startCode + offset);
            return { id: ch, label: ch, order: offset + 1 };
          });
          list.push({
            islandId,
            level: lvl,
            title: `Urutkan ${items[0].label}–${items[3].label}`,
            instruction: `Ketuk huruf dari yang paling awal (${items[0].label}) hingga ${items[3].label}!`,
            iconTheme: 'book',
            iconColor: '#FACC15',
            mode: 'sorting',
            sortingPrompt: `Susun urutan abjad yang benar:`,
            sortingItems: items,
          });
        }
        break;
      }

      case 4: {
        // Dunia Angka (1-14 Counting, 15-20 Sorting)
        if (lvl <= 14) {
          const visuals = ['apel', 'star', 'bunga', 'ikan', 'es-krim'];
          const names = ['Apel', 'Bintang', 'Bunga', 'Ikan', 'Es Krim'];
          const vIdx = idx % visuals.length;
          list.push({
            islandId,
            level: lvl,
            title: `Hitung ${lvl} ${names[vIdx]}`,
            instruction: `Ketuk ${lvl} ${names[vIdx]} satu per satu sambil berhitung ya!`,
            iconTheme: visuals[vIdx],
            iconColor: '#4ADE80',
            mode: 'counting',
            countingTarget: lvl,
            countingVisualType: visuals[vIdx],
            countingItemName: names[vIdx],
          });
        } else {
          const base = (lvl - 15) * 3 + 1;
          const items = [0, 1, 2, 3].map((o) => ({
            id: `n-${base + o}`,
            label: `${base + o}`,
            order: o + 1,
          }));
          list.push({
            islandId,
            level: lvl,
            title: `Urutkan Angka ${base}–${base + 3}`,
            instruction: `Ketuk angka mulai dari yang paling kecil (${base}) hingga terbesar (${base + 3})!`,
            iconTheme: 'star',
            iconColor: '#4ADE80',
            mode: 'sorting',
            sortingPrompt: 'Ketuk angka dari kecil ke besar:',
            sortingItems: items,
          });
        }
        break;
      }

      case 5: {
        // Tebak Gambar (20)
        const q = PICTURE_QUIZZES[idx % PICTURE_QUIZZES.length];
        const opts = [
          { id: 'correct', label: q.name },
          { id: 'w1', label: q.distractors[0] },
          { id: 'w2', label: q.distractors[1] },
          { id: 'w3', label: q.distractors[2] },
        ];
        // Deterministic rotation
        const rot = idx % opts.length;
        const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
        list.push({
          islandId,
          level: lvl,
          title: `Tebak: ${q.name}`,
          instruction: 'Perhatikan gambar lucu di layar. Gambar apakah ini?',
          iconTheme: q.visual,
          iconColor: q.color,
          mode: 'quiz',
          quizPrompt: 'Gambar apakah ini?',
          quizVisualType: q.visual,
          quizOptions: rotated,
          quizCorrectId: 'correct',
        });
        break;
      }

      case 6: {
        // Menebalkan Garis (20)
        const templates = [
          ['line-h', 'Garis Lurus', 'compass'],
          ['line-v', 'Garis Tegak', 'compass'],
          ['line-diag', 'Garis Miring', 'compass'],
          ['wave', 'Garis Gelombang', 'ikan'],
          ['zigzag', 'Garis Zig-Zag', 'star'],
          ['circle', 'Bentuk Lingkaran', 'bunga'],
          ['triangle', 'Bentuk Segitiga', 'rumah'],
          ['square', 'Bentuk Persegi', 'book'],
          ['diamond', 'Belah Ketupat', 'lentera'],
          ['star', 'Bentuk Bintang', 'star'],
          ['crescent', 'Bulan Sabit', 'crescent'],
          ['rainbow-arc', 'Lengkungan Pelangi', 'pelangi'],
          ['dome', 'Kubah Masjid', 'masjid'],
          ['heart', 'Bentuk Hati', 'heart'],
          ['spiral', 'Spiral Siput', 'kupu-kupu'],
          ['num-1', 'Tebalkan Angka 1', 'star'],
          ['num-2', 'Tebalkan Angka 2', 'star'],
          ['num-3', 'Tebalkan Angka 3', 'star'],
          ['alif', 'Tebalkan Alif (ا)', 'masjid'],
          ['ba', 'Tebalkan Ba (ب)', 'masjid'],
        ];
        const [tid, title, theme] = templates[idx];
        list.push({
          islandId,
          level: lvl,
          title,
          instruction: `Tarik jari atau mouse mengikuti titik-titik garis untuk membuat ${title}!`,
          iconTheme: theme,
          iconColor: '#FB923C',
          mode: 'tracing',
          tracingTemplateId: tid,
          tracingLabel: title,
          tracingIsArabic: tid === 'alif' || tid === 'ba',
        });
        break;
      }

      case 7: {
        // Huruf Hijaiyah (1-15 Quiz, 16-20 Sorting)
        if (lvl <= 15) {
          const item = HIJAIYAH_LETTERS[idx];
          const w1 = HIJAIYAH_LETTERS[(idx + 5) % HIJAIYAH_LETTERS.length];
          const w2 = HIJAIYAH_LETTERS[(idx + 11) % HIJAIYAH_LETTERS.length];
          const opts = [
            { id: item.name, label: item.ar, subLabel: item.name, isArabic: true },
            { id: w1.name, label: w1.ar, subLabel: w1.name, isArabic: true },
            { id: w2.name, label: w2.ar, subLabel: w2.name, isArabic: true },
          ];
          const rot = idx % 3;
          const rotated = [...opts.slice(rot), ...opts.slice(0, rot)];
          list.push({
            islandId,
            level: lvl,
            title: `Huruf ${item.name} (${item.ar})`,
            instruction: `Temukan huruf Hijaiyah "${item.name}" pada pilihan di bawah!`,
            iconTheme: 'masjid',
            iconColor: '#2DD4BF',
            mode: 'quiz',
            quizPrompt: `Manakah huruf Hijaiyah "${item.name}"?`,
            quizPromptArabic: item.ar,
            quizVisualType: 'crescent',
            quizOptions: rotated,
            quizCorrectId: item.name,
          });
        } else {
          const start = (lvl - 16) * 4;
          const slice = HIJAIYAH_LETTERS.slice(start, start + 4);
          list.push({
            islandId,
            level: lvl,
            title: `Urutkan ${slice[0].name}–${slice[3].name}`,
            instruction: 'Ketuk huruf Hijaiyah secara berurutan sesuai susunannya!',
            iconTheme: 'mosque',
            iconColor: '#2DD4BF',
            mode: 'sorting',
            sortingPrompt: 'Ketuk huruf Hijaiyah secara berurutan:',
            sortingItems: slice.map((h, i) => ({
              id: h.name,
              label: `${h.ar} (${h.name})`,
              order: i + 1,
              isArabic: true,
            })),
          });
        }
        break;
      }

      case 8: {
        // Berhitung Cerdas (1-10 Counting sum, 11-20 Addition/Subtraction Quiz)
        if (lvl <= 10) {
          const a = Math.max(1, Math.ceil(lvl / 2));
          const b = Math.max(1, lvl - a);
          const sum = a + b;
          const visuals = ['apel', 'star', 'es-krim', 'bunga', 'ikan'];
          const v = visuals[idx % visuals.length];
          list.push({
            islandId,
            level: lvl,
            title: `Penjumlahan ${a} + ${b}`,
            instruction: `Hitung gabungan ${a} + ${b} = ${sum} dengan mengetuk semua benda di layar!`,
            iconTheme: v,
            iconColor: '#60A5FA',
            mode: 'counting',
            countingTarget: sum,
            countingVisualType: v,
            countingItemName: 'Benda',
            countingEquation: `${a} + ${b} = ?`,
          });
        } else {
          const isSub = lvl % 2 === 0;
          const a = lvl - 4;
          const b = (idx % 4) + 2;
          const ans = isSub ? a - b : a + b;
          const eq = isSub ? `${a} - ${b} = ?` : `${a} + ${b} = ?`;
          const opts = [
            { id: 'ok', label: `${ans}` },
            { id: 'w1', label: `${ans + 1}` },
            { id: 'w2', label: `${Math.max(1, ans - 1)}` },
            { id: 'w3', label: `${ans + 2}` },
          ];
          const rot = idx % 4;
          list.push({
            islandId,
            level: lvl,
            title: `Hitung ${isSub ? 'Pengurangan' : 'Penjumlahan'} #${lvl}`,
            instruction: `Berapakah hasil dari ${eq.replace('?', '...')}`,
            iconTheme: 'star',
            iconColor: '#60A5FA',
            mode: 'quiz',
            quizPrompt: eq,
            quizVisualType: isSub ? 'semangka' : 'apel',
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }

      case 9: {
        // Puzzle Ceria (1-10 2x2, 11-20 3x3)
        const scene = PUZZLE_SCENES[idx % PUZZLE_SCENES.length];
        const gridSize: 2 | 3 = lvl <= 10 ? 2 : 3;
        list.push({
          islandId,
          level: lvl,
          title: `Puzzle ${scene.title}`,
          instruction: `Geser atau ketuk 2 potongan puzzle ${gridSize}x${gridSize} untuk menyusun gambar ${scene.title}!`,
          iconTheme: lvl <= 10 ? 'pelangi' : 'trophy',
          iconColor: '#F472B6',
          mode: 'puzzle',
          puzzleSceneId: scene.id,
          puzzleGridSize: gridSize,
        });
        break;
      }

      case 10: {
        // Mengenal Warna (20)
        const target = COLOR_3D_ITEMS[idx % COLOR_3D_ITEMS.length];
        const choices = rotateSlice(COLOR_3D_ITEMS, idx, 4);
        if (!choices.some((c) => c.id === target.id)) {
          choices[0] = target;
        }
        list.push({
          islandId,
          level: lvl,
          title: `Warna ${target.name}`,
          instruction: `Ketuk bola 3D mengilap yang berwarna ${target.name}!`,
          iconTheme: 'palette',
          iconColor: target.hex,
          mode: 'color_shape_3d',
          colorShapeKind: 'color',
          colorShapeTargetId: target.id,
          colorShapePrompt: `Pilih bola berwarna ${target.name}!`,
          colorShapeChoices: choices,
        });
        break;
      }

      case 11: {
        // Mengenal Bentuk (20)
        const target = SHAPE_3D_ITEMS[idx % SHAPE_3D_ITEMS.length];
        const choices = rotateSlice(SHAPE_3D_ITEMS, idx, 4).map((s) => ({
          id: s.id,
          name: s.name,
          hex: s.hex,
          shape: s.id,
        }));
        list.push({
          islandId,
          level: lvl,
          title: `Bentuk ${target.name}`,
          instruction: `Ketuk bentuk geometri 3D "${target.name}" di bawah ini!`,
          iconTheme: 'star',
          iconColor: target.hex,
          mode: 'color_shape_3d',
          colorShapeKind: 'shape',
          colorShapeTargetId: target.id,
          colorShapePrompt: `Manakah bentuk ${target.name}?`,
          colorShapeChoices: choices,
        });
        break;
      }

      case 12: {
        // Memori Gambar (20)
        const pool = [
          { pairId: 'masjid', label: 'Masjid', visualType: 'masjid' },
          { pairId: 'kucing', label: 'Kucing', visualType: 'kucing' },
          { pairId: 'apel', label: 'Apel', visualType: 'apel' },
          { pairId: 'bunga', label: 'Bunga', visualType: 'bunga' },
          { pairId: 'pelangi', label: 'Pelangi', visualType: 'pelangi' },
          { pairId: 'ikan', label: 'Ikan', visualType: 'ikan' },
          { pairId: 'pesawat', label: 'Pesawat', visualType: 'pesawat' },
          { pairId: 'bulan', label: 'Bulan', visualType: 'bulan-sabit' },
        ];
        const pairCount = lvl <= 6 ? 2 : lvl <= 14 ? 3 : 4;
        const pairs = rotateSlice(pool, idx, pairCount);
        list.push({
          islandId,
          level: lvl,
          title: `Memori ${pairCount} Pasang #${lvl}`,
          instruction: 'Buka dua kartu untuk mencari pasangan gambar yang sama persis!',
          iconTheme: pairs[0].visualType,
          iconColor: '#34D399',
          mode: 'memory',
          memoryPairs: pairs,
        });
        break;
      }

      case 13: {
        // Dunia Hewan (15 Quiz + 5 Memory)
        if (lvl % 4 === 0) {
          const pairs = rotateSlice(
            ANIMAL_FACTS.map((a) => ({ pairId: a.name, label: a.name, visualType: a.visual })),
            idx,
            3
          );
          list.push({
            islandId,
            level: lvl,
            title: `Cocokkan Hewan #${lvl}`,
            instruction: 'Temukan pasangan gambar hewan yang sama di balik kartu!',
            iconTheme: pairs[0].visualType,
            iconColor: '#F59E0B',
            mode: 'memory',
            memoryPairs: pairs,
          });
        } else {
          const fact = ANIMAL_FACTS[idx % ANIMAL_FACTS.length];
          const opts = [
            { id: 'ok', label: fact.name },
            { id: 'w1', label: fact.wrong[0] },
            { id: 'w2', label: fact.wrong[1] },
          ];
          const rot = idx % 3;
          list.push({
            islandId,
            level: lvl,
            title: `Kenali ${fact.name}`,
            instruction: fact.clue,
            iconTheme: fact.visual,
            iconColor: fact.color,
            mode: 'quiz',
            quizPrompt: fact.clue,
            quizVisualType: fact.visual,
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }

      case 14: {
        // Kebiasaan Baik (20 Quiz)
        const h = GOOD_HABITS[idx % GOOD_HABITS.length];
        const opts = [
          { id: 'ok', label: h.a },
          { id: 'w1', label: h.wrong[0] },
          { id: 'w2', label: h.wrong[1] },
        ];
        const rot = idx % 3;
        list.push({
          islandId,
          level: lvl,
          title: `Adab Baik #${lvl}`,
          instruction: h.q,
          iconTheme: h.visual,
          iconColor: '#38BDF8',
          mode: 'quiz',
          quizPrompt: h.q,
          quizVisualType: h.visual,
          quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
          quizCorrectId: 'ok',
        });
        break;
      }

      case 15: {
        // Belajar Membaca (20 Word Builder)
        const w = READING_WORDS[idx % READING_WORDS.length];
        list.push({
          islandId,
          level: lvl,
          title: `Susun Kata "${w.word}"`,
          instruction: `Ketuk suku kata di bawah untuk menyusun kata "${w.word}" (${w.meaning})!`,
          iconTheme: w.visual,
          iconColor: '#C084FC',
          mode: 'word_builder',
          wordTarget: w.word,
          wordSyllables: w.syl,
          wordHintVisual: w.visual,
          wordMeaning: w.meaning,
        });
        break;
      }

      case 16: {
        // Belajar Menulis (20 Tracing A-U)
        const letters = [
          'A', 'B', 'C', 'D', 'E', 'F', 'G', 'H', 'I', 'J',
          'K', 'L', 'M', 'N', 'O', 'P', 'R', 'S', 'T', 'U',
        ];
        const ch = letters[idx];
        list.push({
          islandId,
          level: lvl,
          title: `Tulis Huruf ${ch}`,
          instruction: `Ikuti garis putus-putus dengan jari atau mouse untuk menulis huruf "${ch}"!`,
          iconTheme: 'book',
          iconColor: '#FB7185',
          mode: 'tracing',
          tracingTemplateId: `letter-${ch}`,
          tracingLabel: `Huruf ${ch}`,
        });
        break;
      }

      case 17: {
        // Buah dan Sayur (Quiz + Counting)
        const item = FRUITS_VEGGIES[idx % FRUITS_VEGGIES.length];
        if (lvl % 2 === 0) {
          const count = (idx % 7) + 2;
          list.push({
            islandId,
            level: lvl,
            title: `Hitung ${count} ${item.name}`,
            instruction: `Ketuk dan hitung semua ${item.name} segar di layar!`,
            iconTheme: item.visual,
            iconColor: item.color,
            mode: 'counting',
            countingTarget: count,
            countingVisualType: item.visual,
            countingItemName: item.name,
          });
        } else {
          const w1 = FRUITS_VEGGIES[(idx + 3) % FRUITS_VEGGIES.length];
          const w2 = FRUITS_VEGGIES[(idx + 6) % FRUITS_VEGGIES.length];
          const opts = [
            { id: 'ok', label: item.name, subLabel: item.kind },
            { id: 'w1', label: w1.name, subLabel: w1.kind },
            { id: 'w2', label: w2.name, subLabel: w2.kind },
          ];
          const rot = idx % 3;
          list.push({
            islandId,
            level: lvl,
            title: `Kenali ${item.name}`,
            instruction: `Perhatikan gambar ini! Manakah nama ${item.kind.toLowerCase()} ini?`,
            iconTheme: item.visual,
            iconColor: item.color,
            mode: 'quiz',
            quizPrompt: `Apakah nama ${item.kind.toLowerCase()} sehat ini?`,
            quizVisualType: item.visual,
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }

      case 18: {
        // Mengenal Kendaraan (Quiz + Word Builder)
        const v = VEHICLES[idx % VEHICLES.length];
        if (lvl % 2 === 0) {
          list.push({
            islandId,
            level: lvl,
            title: `Susun Kata ${v.word}`,
            instruction: `Susun suku kata menjadi nama kendaraan yang berjalan di ${v.place}!`,
            iconTheme: v.visual,
            iconColor: '#60A5FA',
            mode: 'word_builder',
            wordTarget: v.word,
            wordSyllables: v.syl,
            wordHintVisual: v.visual,
            wordMeaning: `Kendaraan di ${v.place}`,
          });
        } else {
          const w1 = VEHICLES[(idx + 2) % VEHICLES.length];
          const w2 = VEHICLES[(idx + 5) % VEHICLES.length];
          const opts = [
            { id: 'ok', label: v.name, subLabel: v.place },
            { id: 'w1', label: w1.name, subLabel: w1.place },
            { id: 'w2', label: w2.name, subLabel: w2.place },
          ];
          const rot = idx % 3;
          list.push({
            islandId,
            level: lvl,
            title: `Kendaraan ${v.name}`,
            instruction: `Manakah nama kendaraan pada gambar yang bergerak di ${v.place}?`,
            iconTheme: v.visual,
            iconColor: '#60A5FA',
            mode: 'quiz',
            quizPrompt: `Kendaraan apakah yang ada pada gambar?`,
            quizVisualType: v.visual,
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }

      case 19: {
        // Alam & Lingkungan (Quiz + Sorting)
        if (lvl % 5 === 0) {
          list.push({
            islandId,
            level: lvl,
            title: `Urutan Menanam Pohon #${lvl}`,
            instruction: 'Ketuk langkah merawat tanaman dari awal hingga tumbuh subur!',
            iconTheme: 'pohon',
            iconColor: '#22C55E',
            mode: 'sorting',
            sortingPrompt: 'Urutkan langkah menanam pohon:',
            sortingItems: [
              { id: 's1', label: '1. Siapkan tanah & pot', order: 1 },
              { id: 's2', label: '2. Tanam bibit pohon', order: 2 },
              { id: 's3', label: '3. Siram dengan air', order: 3 },
              { id: 's4', label: '4. Pohon tumbuh hijau', order: 4 },
            ],
          });
        } else {
          const t = NATURE_TOPICS[idx % NATURE_TOPICS.length];
          const opts = [
            { id: 'ok', label: t.a },
            { id: 'w1', label: t.wrong[0] },
            { id: 'w2', label: t.wrong[1] },
          ];
          const rot = idx % 3;
          list.push({
            islandId,
            level: lvl,
            title: `Cinta Alam #${lvl}`,
            instruction: t.q,
            iconTheme: t.visual,
            iconColor: '#22C55E',
            mode: 'quiz',
            quizPrompt: t.q,
            quizVisualType: t.visual,
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }

      case 20:
      default: {
        // Nilai-Nilai Islami (Quiz + Word Builder)
        const val = ISLAMIC_VALUES[idx % ISLAMIC_VALUES.length];
        if (lvl % 2 === 0) {
          list.push({
            islandId,
            level: lvl,
            title: `Susun Nilai: ${val.word}`,
            instruction: `Susun suku kata menjadi nilai akhlak mulia "${val.word}"!`,
            iconTheme: val.visual,
            iconColor: '#A855F7',
            mode: 'word_builder',
            wordTarget: val.word,
            wordSyllables: val.syl,
            wordHintVisual: val.visual,
            wordMeaning: val.a,
          });
        } else {
          const opts = [
            { id: 'ok', label: val.a },
            { id: 'w1', label: val.wrong[0] },
            { id: 'w2', label: val.wrong[1] },
          ];
          const rot = idx % 3;
          list.push({
            islandId,
            level: lvl,
            title: `Akhlak Mulia #${lvl}`,
            instruction: val.q,
            iconTheme: val.visual,
            iconColor: '#A855F7',
            mode: 'quiz',
            quizPrompt: val.q,
            quizVisualType: val.visual,
            quizOptions: [...opts.slice(rot), ...opts.slice(0, rot)],
            quizCorrectId: 'ok',
          });
        }
        break;
      }
    }
  }

  return list;
}

export function getActivity(islandId: number, level: number): ActivityDefinition {
  const all = getActivitiesForIsland(islandId);
  return all[Math.max(0, Math.min(19, level - 1))];
}
