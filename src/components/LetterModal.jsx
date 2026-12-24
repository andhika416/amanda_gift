import { ArrowRight, BookOpen, Camera, RotateCcw, X } from 'lucide-react'
import { LETTER_CONTENT } from '../data/memories.js'
import { useBirthdayGift } from '../context/BirthdayGiftContext.jsx'

export default function LetterModal({ onReset }) {
  const { goToScene, openWindow, reset } = useBirthdayGift()
  const handleReset = onReset ?? reset
  return <div className="letter-overlay">
    <section className="letter-frame" role="dialog" aria-label="Surat ulang tahun Amanda">
      <button type="button" className="retro-close" onClick={() => goToScene('interior')} aria-label="Tutup surat"><X size={15} /></button>
      <div className="letter-stars" aria-hidden="true">✦ · ✧  ·  ⋆  ·  ✦  · ✧ · ⋆ · ✦</div>
      <div className="letter-badge">★ SURAT UNTUKMU ★</div>
      <p className="letter-eyebrow">BIRTHDAY GIFT EDITION</p>
      <h1>Selamat Ulang Tahun,<br /><span>Amanda</span></h1>
      <p className="letter-lede">Semoga hari-harimu selalu dipenuhi cerita baik,<br />tawa, dan orang-orang yang menyayangimu.</p>
      <p className="letter-body">{LETTER_CONTENT.paragraphs[0]}</p>
      <p className="letter-sign">Dengan sayang, <b>Andhika Firjatullah</b></p>
      <button type="button" className="gold-button" onClick={() => goToScene('exterior')}>Jelajahi rumah <ArrowRight size={16} /></button>
      <div className="letter-actions"><button type="button" onClick={() => goToScene('letter')}><BookOpen size={13} /> Baca surat lagi</button><button type="button" onClick={() => openWindow('album')}><BookOpen size={13} /> Lihat album</button><button type="button" onClick={() => openWindow('photobooth')}><Camera size={13} /> Photo booth</button><button type="button" onClick={handleReset}><RotateCcw size={13} /> Ulang dari awal</button></div>
    </section>
  </div>
}
