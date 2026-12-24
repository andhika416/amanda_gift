export const WORLD_SIZE = { width: 2400, height: 1400 }

export const ROOMS = [
  { id: 'living-room', label: 'Ruang Tamu', x: 90, y: 120, width: 850, height: 590, floor: 'carpet' },
  { id: 'hallway', label: 'Koridor', x: 900, y: 390, width: 420, height: 300, floor: 'wood' },
  { id: 'bedroom', label: 'Kamar Kenangan', x: 1280, y: 120, width: 760, height: 590, floor: 'wood' },
  { id: 'garden', label: 'Taman Belakang', x: 360, y: 760, width: 1500, height: 500, floor: 'grass' },
  { id: 'gift-room', label: 'Ruang Kado', x: 1880, y: 810, width: 400, height: 350, floor: 'carpet' },
]

export const WALK_NODES = {
  start: { x: 430, y: 585, links: ['sofa', 'hall'] },
  sofa: { x: 660, y: 565, links: ['start', 'hall', 'envelope'] },
  hall: { x: 1010, y: 540, links: ['sofa', 'bedroom', 'garden'] },
  bedroom: { x: 1480, y: 470, links: ['hall', 'album'] },
  album: { x: 1740, y: 470, links: ['bedroom'] },
  garden: { x: 1090, y: 900, links: ['hall', 'gift'] },
  gift: { x: 1840, y: 930, links: ['garden', 'party'] },
  party: { x: 2110, y: 980, links: ['gift'] },
  envelope: { x: 740, y: 540, links: ['sofa'] },
}

export const FURNITURE = [
  { type: 'sofa', x: 180, y: 300, width: 250, height: 135, room: 'living-room' },
  { type: 'table', x: 520, y: 410, width: 190, height: 110, room: 'living-room' },
  { type: 'fireplace', x: 610, y: 145, width: 170, height: 190, room: 'living-room' },
  { type: 'bookshelf', x: 790, y: 170, width: 95, height: 230, room: 'living-room' },
  { type: 'bed', x: 1390, y: 300, width: 300, height: 190, room: 'bedroom' },
  { type: 'desk', x: 1760, y: 235, width: 150, height: 105, room: 'bedroom' },
  { type: 'dresser', x: 1360, y: 555, width: 130, height: 70, room: 'bedroom' },
  { type: 'gift-table', x: 2010, y: 880, width: 180, height: 100, room: 'gift-room' },
]

export const HOTSPOTS = [
  { id: 'envelope', node: 'envelope', stageId: 'envelope', label: 'Amplop Rahasia', title: 'Surat kecil untuk Amanda', text: 'Di atas meja ada amplop dengan segel hati. Sepertinya perjalananmu baru saja dimulai.', once: true },
  { id: 'memories', node: 'album', stageId: 'memories', label: 'Album Kenangan', title: 'Jejak kenangan ditemukan', text: 'Rak buku itu menyimpan foto-foto kecil dari hari-hari yang paling hangat.', once: true },
  { id: 'cards', node: 'hall', stageId: 'cards', label: 'Kartu Ucapan', title: 'Ada kartu di koridor', text: 'Tiga kartu ucapan menunggu untuk disusun menjadi satu cerita lengkap.', once: true },
  { id: 'gifts', node: 'gift', stageId: 'gifts', label: 'Peti Kado', title: 'Peti kado terbuka', text: 'Di ujung taman ada kado kecil. Mungkin salah satunya memang disiapkan untukmu.', once: true },
  { id: 'finale', node: 'party', stageId: 'finale', label: 'Pesta Taman', title: 'Pesta kecil dimulai', text: 'Lampu taman menyala. Semua orang sudah menunggu untuk merayakan hari istimewamu.', once: true },
]
