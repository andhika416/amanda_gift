/**
 * Menggabungkan BASE_URL (mis. "/" atau "/nama-repo/") dengan path relatif
 * aset di folder public/ tanpa menghasilkan double slash.
 *
 * @param {string} relativePath - Path relatif terhadap public/, mis. "audio/bg-music.mp3".
 * @returns {string} URL aset yang siap dipakai di Vercel maupun GitHub Pages.
 */
export function assetUrl(relativePath) {
  const base = import.meta.env.BASE_URL || '/'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  const normalizedPath = relativePath.replace(/^\/+/, '')

  return `${normalizedBase}${normalizedPath}`
}

/**
 * Konten utama pada hero / amplop pembuka.
 * Ubah teks di sini untuk menyesuaikan ucapan.
 */
export const HERO_CONTENT = {
  recipientName: 'Amanda Sasmi Hanifa',
  badgeText: 'Birthday Gift Edition',
  headline: 'Selamat Ulang Tahun, Amanda Sasmi Hanifa',
  subheadline:
    'Semoga hari ini dan hari-hari setelahnya penuh tawa, kehangatan, dan hal-hal baik yang datang tanpa diminta.',
  ctaLabel: 'Buka Amplop & Hadiah',
  // Path relatif; bungkus dengan assetUrl(HERO_CONTENT.audioFile) saat dipakai.
  audioFile: 'audio/dahlia.mp3',
}

/**
 * Isi surat ulang tahun. Paragraf ditampilkan berurutan.
 */
export const LETTER_CONTENT = {
  title: 'Sepucuk Surat untuk Amanda',
  dateLabel: '24 Desember 2026',
  paragraphs: [
    'HBD My Love, maaf yaa ini agak jelek web nya kek kotak kotak, kotak kayak kamu. My Love udah 24 tahun tapi kecil gemess cayangg. Kamu jangan marahin aku terus, aku ga ngapa ngapain di marahin aku diem aja di marahin. Love U Amanda Casmi Cayang. Semoga kita ga LDR lagii...',
    'Semoga tahun barumu dipenuhi langkah kecil yang membahagiakan, keberanian untuk mencoba hal baru, dan ketenangan untuk menikmati setiap prosesnya.',
    'Kalau suatu hari lelah datang, ingatlah bahwa kamu tidak harus berjalan sendirian. Ada banyak orang yang peduli dan bangga padamu, termasuk aku.',
    'Nikmati harimu, sayangi dirimu, dan simpan baik-baik semua kenangan yang kita buat bersama. Selamat bertambah usia, ya.',
  ],
  signOff: 'Dengan sayang,\nAndhika Firjatullah',
}

/**
 * Daftar kenangan untuk timeline.
 * Ganti imageUrl dengan assetUrl('images/nama-file.webp') saat foto lokal siap.
 */
export const MEMORIES = [
  {
    id: 'memory-first-hello',
    date: '14 Februari 2023',
    title: 'Pertama Kali Ngobrol',
    location: 'Kafe Sudut Kota',
    caption:
      'Obrolan ringan yang awalnya canggung perlahan berubah jadi cerita panjang sampai lupa waktu.',
    imageUrl: 'https://picsum.photos/seed/amanda-memory-1/800/600',
    alt: 'Suasana hangat kafe tempat obrolan pertama dimulai',
  },
  {
    id: 'memory-sunset-walk',
    date: '20 Mei 2023',
    title: 'Jalan Sore Menjelang Senja',
    location: 'Taman Kota',
    caption:
      'Kami berjalan tanpa tujuan sambil menikmati langit jingga dan membicarakan hal-hal kecil yang menyenangkan.',
    imageUrl: 'https://picsum.photos/seed/amanda-memory-2/800/600',
    alt: 'Langit senja di atas taman kota',
  },
  {
    id: 'memory-birthday-surprise',
    date: '24 Desember 2023',
    title: 'Kejutan Kecil di Hari Ulang Tahun',
    location: 'Rumah',
    caption:
      'Lilin, kue sederhana, dan kejutan kecil yang berhasil membuat senyummu melebar seharian.',
    imageUrl: 'https://picsum.photos/seed/amanda-memory-3/800/600',
    alt: 'Kue ulang tahun sederhana dengan lilin yang menyala',
  },
  {
    id: 'memory-rainy-day',
    date: '8 Maret 2024',
    title: 'Berteduh Saat Hujan Deras',
    location: 'Halte Bus',
    caption:
      'Hujan yang tak kunjung reda justru jadi alasan untuk tertawa dan berbagi satu payung.',
    imageUrl: 'https://picsum.photos/seed/amanda-memory-4/800/600',
    alt: 'Suasana hujan di halte bus',
  },
  {
    id: 'memory-dream-talk',
    date: '17 Agustus 2024',
    title: 'Membicarakan Mimpi',
    caption:
      'Malam yang tenang, secangkir minuman hangat, dan daftar impian yang ingin kita wujudkan bersama.',
    imageUrl: 'https://picsum.photos/seed/amanda-memory-5/800/600',
    alt: 'Dua cangkir minuman hangat di meja kayu',
  },
]

/**
 * Voucher kado tersembunyi. `id` dipakai sebagai key localStorage.
 * iconName mengacu pada nama ikon lucide-react: "Coffee", "Music", "Sparkles", "Gift".
 */
export const GIFT_VOUCHERS = [
  {
    id: 'coffee-dessert-date',
    code: 'AMANDA-01',
    title: 'Coffee & Dessert Date',
    category: 'experience',
    shortHint: 'Satu sore manis untuk berdua.',
    detail:
      'Ajak aku jalan sore, pilih kopi atau minuman favoritmu, lalu tutup dengan dessert yang paling bikin kamu senyum.',
    redeemNote: 'Tunjukkan kode ini saat kita jalan-jalan, atau kirim chat untuk mengatur jadwalnya.',
    iconName: 'Coffee',
    accent: 'rose',
  },
  {
    id: 'personal-playlist',
    code: 'AMANDA-02',
    title: 'Personal Playlist',
    category: 'playlist',
    shortHint: 'Kumpulan lagu yang kuingat tentangmu.',
    detail:
      'Sebuah playlist berisi lagu-lagu yang selalu mengingatkanku pada tawamu, perjalanan kita, dan hari-hari biasa yang jadi istimewa.',
    redeemNote: 'Minta link playlist-nya kapan pun kamu butuh teman mendengarkan lagu.',
    iconName: 'Music',
    accent: 'sage',
  },
  {
    id: 'small-luxury-treat',
    code: 'AMANDA-03',
    title: 'Small Luxury Treat',
    category: 'treat',
    shortHint: 'Sedikit hadiah untuk memanjakan diri.',
    detail:
      'Pilih satu hal kecil yang selama ini kamu inginkan: buku, lilin, skincare, atau camilan favorit. Anggap saja ini pelukan dalam bentuk barang.',
    redeemNote: 'Sebutkan kode ini saat kamu sudah memilih barangnya, nanti aku bantu wujudkan.',
    iconName: 'Sparkles',
    accent: 'rose',
  },
  {
    id: 'wishlist-surprise',
    code: 'AMANDA-04',
    title: 'Wishlist Surprise',
    category: 'wishlist',
    shortHint: 'Satu kejutan dari daftar impianmu.',
    detail:
      'Tuliskan satu keinginan di wishlist yang paling kamu harapkan. Mungkin aku tidak bisa langsung memberikannya hari ini, tapi aku ingin jadi bagian dari usaha mewujudkannya.',
    redeemNote: 'Kirim satu item wishlist yang paling kamu mau, lalu kita rencanakan bareng.',
    iconName: 'Gift',
    accent: 'sage',
  },
]
