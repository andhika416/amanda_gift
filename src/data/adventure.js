import { assetUrl } from './memories.js'

/**
 * Metadata umum petualangan. Ubah teks di sini untuk menyesuaikan pembuka game.
 */
export const ADVENTURE_META = {
  kicker: 'Cerita Interaktif Spesial',
  title: 'Petualangan Ulang Tahun Amanda',
  subtitle:
    'Sebuah perjalanan seru untuk Amanda Sasmi Hanifa. Kumpulkan kepingan kenangan, kartu ucapan, kado, dan lagu di setiap pos.',
  startLabel: 'Mulai Petualangan',
  continueLabel: 'Lanjutkan Petualangan',
  restartLabel: 'Mulai Ulang',
  features: [
    { id: 'stages', label: '5 pos misi' },
    { id: 'collect', label: '19 bintang' },
    { id: 'songs', label: '2 lagu' },
  ],
}

/**
 * Konten kartu ucapan pembuka yang tampil pertama kali sebelum penjelajahan.
 */
export const GREETING_CARD = {
  badge: 'Kartu Ucapan',
  kicker: 'Birthday Gift Edition · 24.12.2026',
  startLabel: 'Mulai Penjelajahan',
  continueLabel: 'Lanjutkan Penjelajahan',
  hint: 'Kartu ini adalah pembuka. Setelah ini, rumah dan kenangan menunggumu untuk dijelajahi.',
}

/**
 * Playlist lagu latar. Ganti `title` dan nama file di `src` sesuai lagu milikmu.
 * File audio disimpan di public/audio/.
 */
export const MUSIC_TRACKS = [
  {
    id: 'dahlia',
    title: 'Dahlia - Sadewok ft Wanadwika',
    src: assetUrl('audio/dahlia.mp3'),
  },
  {
    id: 'laut-kidul',
    title: 'Laut Kidul - Silvy Kumalasari',
    src: assetUrl('audio/laut-kidul.mp3'),
  },
]

/**
 * Tiga kartu ucapan singkat yang tersusun di Pos 3.
 * `tone` ditampilkan sebagai label kecil di kartu.
 */
export const GREETING_CARDS = [
  {
    id: 'card-lucu',
    tone: 'Manis & Lucu',
    title: 'Tertawa Dulu, Yuk',
    accent: 'rose',
    message:
      'Selamat ulang tahun, Amanda! Semoga tahun ini kamu tetap jadi orang yang bisa bikin suasana cerah, bahkan saat wifi ngadat atau rencana mendadak kacau. Jangan lupa makan, minum, dan bercanda tanpa mikir keras.',
  },
  {
    id: 'card-hangat',
    tone: 'Hangat',
    title: 'Pelukan Terhangat',
    accent: 'sage',
    message:
      'Terima kasih sudah tumbuh jadi pribadi yang hangat dan tulus. Semoga harimu dipenuhi orang-orang yang menghargaimu, dan semoga kamu selalu punya tempat pulang untuk bercerita apa saja.',
  },
  {
    id: 'card-tulus',
    tone: 'Tulus',
    title: 'Doa Kecil untuk Amanda',
    accent: 'rose',
    message:
      'Aku berharap tahun ini memberimu banyak alasan untuk tersenyum, keberanian untuk mencoba hal baru, dan ketenangan untuk menikmati setiap prosesnya. Semoga semua impianmu menemukan jalannya.',
  },
]

/**
 * Konten penutup petualangan.
 */
export const FINALE_CONTENT = {
  eyebrow: 'Pos 5 · Pesta Penutup',
  title: 'Petualangan Selesai!',
  description:
    'Semua kepingan sudah terkumpul. Terima kasih sudah berjalan sejauh ini, Amanda. Sekarang waktunya merayakan harimu.',
  closingTitle: 'Kartu Ucapan Penutup',
  closingText:
    'Selamat ulang tahun, Amanda Sasmi Hanifa. Semoga tahun barumu penuh tawa, kejutan kecil yang manis, dan lagu-lagu yang selalu pas dengan suasana hatimu. Tetap jadi dirimu yang hangat, ya.',
  playlistTitle: 'Playlist Perjalanan',
  playlistNote: 'Dua lagu ini menemani seluruh petualangan. Pakai tombol musik di kanan bawah untuk berganti lagu.',
  celebrateLabel: 'Rayakan Lagi',
  restartLabel: 'Main Lagi dari Awal',
}

/**
 * Definisi lima pos petualangan beserta collectible tap-to-collect.
 * `position` dipakai relatif terhadap area koleksi di bagian atas tiap pos.
 */
export const STAGES = [
  {
    id: 'envelope',
    number: 1,
    label: 'Gerbang Amplop',
    shortLabel: 'Amplop',
    accent: 'rose',
    eyebrow: 'Pos 1 · Gerbang Amplop',
    title: 'Buka Segel Petualangan',
    description:
      'Tap tiga segel hati yang berserakan di area bermain untuk membuka gerbang pertama.',
    collectibleLabel: 'Segel hati',
    collectibles: [
      {
        id: 'seal-1',
        label: 'Segel hati pertama',
        iconName: 'Heart',
        position: { left: '6%', top: '20%' },
      },
      {
        id: 'seal-2',
        label: 'Segel hati kedua',
        iconName: 'Heart',
        position: { left: '43%', top: '52%' },
      },
      {
        id: 'seal-3',
        label: 'Segel hati ketiga',
        iconName: 'Heart',
        position: { right: '7%', top: '16%' },
      },
    ],
  },
  {
    id: 'memories',
    number: 2,
    label: 'Jejak Kenangan',
    shortLabel: 'Kenangan',
    accent: 'sage',
    eyebrow: 'Pos 2 · Jejak Kenangan',
    title: 'Kumpulkan Kilau Kenangan',
    description:
      'Tap empat bintang kenangan di area bermain, lalu klik foto untuk mengintip cerita di baliknya.',
    collectibleLabel: 'Bintang kenangan',
    collectibles: [
      {
        id: 'memory-star-1',
        label: 'Bintang kenangan pertama',
        iconName: 'Star',
        position: { left: '5%', top: '16%' },
      },
      {
        id: 'memory-star-2',
        label: 'Bintang kenangan kedua',
        iconName: 'Star',
        position: { left: '29%', top: '54%' },
      },
      {
        id: 'memory-star-3',
        label: 'Bintang kenangan ketiga',
        iconName: 'Star',
        position: { right: '27%', top: '14%' },
      },
      {
        id: 'memory-star-4',
        label: 'Bintang kenangan keempat',
        iconName: 'Star',
        position: { right: '6%', top: '50%' },
      },
    ],
  },
  {
    id: 'cards',
    number: 3,
    label: 'Kartu Ucapan',
    shortLabel: 'Kartu',
    accent: 'rose',
    eyebrow: 'Pos 3 · Kartu Ucapan',
    title: 'Susun Kepingan Kartu',
    description:
      'Temukan tiga kepingan kartu yang berserakan. Setiap kepingan membuka satu kartu ucapan untukmu.',
    collectibleLabel: 'Kepingan kartu',
    collectibles: [
      {
        id: 'card-piece-1',
        label: 'Kepingan kartu pertama',
        iconName: 'Sparkles',
        position: { left: '6%', top: '22%' },
      },
      {
        id: 'card-piece-2',
        label: 'Kepingan kartu kedua',
        iconName: 'Sparkles',
        position: { left: '45%', top: '50%' },
      },
      {
        id: 'card-piece-3',
        label: 'Kepingan kartu ketiga',
        iconName: 'Sparkles',
        position: { right: '7%', top: '18%' },
      },
    ],
  },
  {
    id: 'gifts',
    number: 4,
    label: 'Peti Kado',
    shortLabel: 'Kado',
    accent: 'sage',
    eyebrow: 'Pos 4 · Peti Kado',
    title: 'Buka Peti Kado',
    description:
      'Kumpulkan empat bintang kado untuk membuka peti, lalu buka kartu-kartu kado di dalamnya.',
    collectibleLabel: 'Bintang kado',
    collectibles: [
      {
        id: 'gift-star-1',
        label: 'Bintang kado pertama',
        iconName: 'Gift',
        position: { left: '5%', top: '18%' },
      },
      {
        id: 'gift-star-2',
        label: 'Bintang kado kedua',
        iconName: 'Gift',
        position: { left: '30%', top: '54%' },
      },
      {
        id: 'gift-star-3',
        label: 'Bintang kado ketiga',
        iconName: 'Gift',
        position: { right: '28%', top: '16%' },
      },
      {
        id: 'gift-star-4',
        label: 'Bintang kado keempat',
        iconName: 'Gift',
        position: { right: '6%', top: '52%' },
      },
    ],
  },
  {
    id: 'finale',
    number: 5,
    label: 'Pesta Penutup',
    shortLabel: 'Penutup',
    accent: 'rose',
    eyebrow: 'Pos 5 · Pesta Penutup',
    title: 'Kumpulkan Nada Bahagia',
    description:
      'Tap lima nada bahagia di area bermain untuk menutup petualangan ini dengan meriah.',
    collectibleLabel: 'Nada bahagia',
    collectibles: [
      {
        id: 'note-1',
        label: 'Nada bahagia pertama',
        iconName: 'Music',
        position: { left: '4%', top: '16%' },
      },
      {
        id: 'note-2',
        label: 'Nada bahagia kedua',
        iconName: 'Music',
        position: { left: '24%', top: '52%' },
      },
      {
        id: 'note-3',
        label: 'Nada bahagia ketiga',
        iconName: 'Music',
        position: { left: '46%', top: '12%' },
      },
      {
        id: 'note-4',
        label: 'Nada bahagia keempat',
        iconName: 'Music',
        position: { right: '22%', top: '50%' },
      },
      {
        id: 'note-5',
        label: 'Nada bahagia kelima',
        iconName: 'Music',
        position: { right: '4%', top: '18%' },
      },
    ],
  },
]
