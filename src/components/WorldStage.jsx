import { useEffect, useState } from 'react'
import { ArrowRight, DoorOpen, MapPin, MessageCircle, TreePine } from 'lucide-react'
import { useBirthdayGift } from '../context/BirthdayGiftContext.jsx'
import CharacterSprite from './CharacterSprite.jsx'

const PATHS = { exterior: { start: { x: 25, y: 76 }, door: { x: 51, y: 53 }, arcade: { x: 78, y: 70 } }, interior: { start: { x: 48, y: 70 }, table: { x: 68, y: 62 }, shelf: { x: 83, y: 44 } } }

function Girl({ direction = 'down', moving = false }) {
  return <div className={`stage-girl ${direction} ${moving ? 'walking' : ''}`}><CharacterSprite character="amanda" pose={direction === 'up' ? 'back' : 'idle'} alt="Amanda berhijab" /></div>
}

function InteriorArt() {
  return <div className="interior-art"><div className="back-wall" /><div className="wood-floor" /><div className="rug" /><div className="fireplace" /><div className="fire" /><div className="window-scene" /><div className="sofa"><i /><i /><i /></div><div className="coffee-table"><span>☕</span><span>✿</span></div><div className="bookshelf"><i /><i /><i /><i /><i /><i /></div><div className="armchair" /><div className="plant" /><div className="interior-lamp" /></div>
}

function ExteriorArt() {
  return <div className="exterior-art"><div className="night-sky" /><div className="stars">✦  ·  ⋆   ·  ✧   ·  ✦   ·  ⋆  · ✧</div><div className="distant-trees" /><div className="yard" /><div className="house-exterior"><div className="roof" /><div className="house-wall"><span /><span /><button type="button" aria-label="Masuk rumah"><DoorOpen size={25} /></button></div></div><div className="garden-tree" /><div className="garden-path" /><div className="garden-lamp" /><div className="arcade"><div>♥</div><small>PHOTO</small></div><div className="mailbox">✉</div><div className="garden-npc"><CharacterSprite character="gardenNpc" pose="sprite" alt="Teman di taman" /></div></div>
}

export default function WorldStage({ scene }) {
  const { goToScene, visit, openWindow } = useBirthdayGift()
  const [position, setPosition] = useState(PATHS[scene].start); const [target, setTarget] = useState(null); const [direction, setDirection] = useState('down'); const [dialog, setDialog] = useState(null)
  // Scene changes intentionally reset the player and dialog together.
  // eslint-disable-next-line react/set-state-in-effect
  useEffect(() => { setPosition(PATHS[scene].start); setTarget(null); setDialog(null) }, [scene])
  useEffect(() => { if (!target) return undefined; const frame = () => { setPosition((current) => { const dx = target.x - current.x; const dy = target.y - current.y; const distance = Math.hypot(dx, dy); if (distance < .7) { setTarget(null); return target } if (Math.abs(dx) > Math.abs(dy)) setDirection(dx > 0 ? 'right' : 'left'); else setDirection(dy > 0 ? 'down' : 'up'); return { x: current.x + dx / distance * .8, y: current.y + dy / distance * .8 } }); requestAnimationFrame(frame) }; const id = requestAnimationFrame(frame); return () => cancelAnimationFrame(id) }, [target])
  useEffect(() => { const handleKey = (event) => { const move = { ArrowUp: [0, -4], w: [0, -4], W: [0, -4], ArrowDown: [0, 4], s: [0, 4], S: [0, 4], ArrowLeft: [-4, 0], a: [-4, 0], A: [-4, 0], ArrowRight: [4, 0], d: [4, 0], D: [4, 0] }[event.key]; if (!move) return; event.preventDefault(); setPosition((current) => ({ x: Math.max(10, Math.min(90, current.x + move[0])), y: Math.max(25, Math.min(82, current.y + move[1])) })); setDirection(move[0] ? (move[0] > 0 ? 'right' : 'left') : (move[1] > 0 ? 'down' : 'up')) }; window.addEventListener('keydown', handleKey); return () => window.removeEventListener('keydown', handleKey) }, [])
  const walkTo = (point, nextDialog) => { setTarget(point); if (nextDialog) { setDialog({ ...nextDialog, step: 0 }); visit(nextDialog.id) } }
  const continueDialog = () => {
    if (!dialog) return
    const steps = dialog.steps || [dialog.text]
    const nextStep = (dialog.step || 0) + 1
    if (nextStep < steps.length) {
      setDialog((current) => ({ ...current, step: nextStep }))
      return
    }
    if (dialog.nextScene) goToScene(dialog.nextScene)
    if (dialog.openWindow) openWindow(dialog.openWindow)
    setDialog(null)
  }
  return <main className={`world-stage ${scene}`}>
    {scene === 'interior' ? <InteriorArt /> : <ExteriorArt />}
    <div className="stage-location"><span className="status-dot" /> {scene === 'interior' ? 'Ruang Tamu · Amanda\'s Home' : 'Halaman Rumah · 24 Desember 2026'}</div>
    <div className="stage-character" style={{ left: `${position.x}%`, top: `${position.y}%` }}><Girl direction={direction} moving={Boolean(target)} /></div>
    {scene === 'exterior' ? <>
      <button type="button" className="stage-hotspot door-hotspot" onClick={() => { walkTo(PATHS.exterior.door); setTimeout(() => goToScene('interior'), 650) }}><DoorOpen size={18} /> masuk rumah</button>
      <button type="button" className="stage-hotspot arcade-hotspot" onClick={() => walkTo(PATHS.exterior.arcade, { id: 'arcade', title: 'Tiga jepret, satu kenangan', text: 'Mesin arcade itu ternyata adalah PhotoBooth kecil. Siapkan tiga momen untuk membuat strip kenangan Amanda.', steps: ['Mesin arcade itu ternyata adalah PhotoBooth kecil. Siapkan tiga momen untuk membuat strip kenangan Amanda.', 'Ayo pilih tiga foto, tentukan bingkai, lalu unduh strip kenanganmu.',], openWindow: 'photobooth' })}><MessageCircle size={16} /> photo booth</button>
    </> : <>
      <button type="button" className="stage-hotspot table-hotspot" onClick={() => walkTo(PATHS.interior.table, { id: 'letter-table', title: 'Ada sesuatu di meja', text: 'Di antara kue dan cangkir teh, ada kartu kecil yang bertuliskan namamu.', steps: ['Di antara kue dan cangkir teh, ada kartu kecil yang bertuliskan namamu.', 'Kartu itu menyimpan satu kenangan hangat. Album bisa kamu buka dari dock bawah.'] })}><MapPin size={16} /> meja kue</button>
      <button type="button" className="stage-hotspot shelf-hotspot" onClick={() => walkTo(PATHS.interior.shelf, { id: 'book-shelf', title: 'Rak buku kenangan', text: 'Satu buku terbuka pada halaman yang penuh foto dan potongan cerita kecil.', steps: ['Satu buku terbuka pada halaman yang penuh foto dan potongan cerita kecil.', 'Setiap halaman punya cerita. Lanjutkan menjelajah untuk menemukan semuanya.'] })}><TreePine size={16} /> rak kenangan</button>
    </>}
    <div className="stage-controls"><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd><span>jelajah</span></div>
    {dialog && <div className="rpg-dialog"><div className="dialog-avatar"><CharacterSprite character="sender" pose="portrait" alt="Pengirim surat" /></div><div className="dialog-main"><div className="speaker">Seseorang yang menyayangimu <small>mengirim pesan</small></div><p>{dialog.steps?.[dialog.step || 0] || dialog.text}</p><button type="button" className="retro-action" onClick={continueDialog}>Lanjut <ArrowRight size={14} /></button></div><button type="button" className="dialog-x" onClick={() => setDialog(null)}>×</button></div>}
    <div className="stage-quick"><button type="button" onClick={() => openWindow('album')}>Album</button><button type="button" onClick={() => openWindow('music')}>Musik</button></div>
  </main>
}
