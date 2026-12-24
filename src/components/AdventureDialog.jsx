import { ArrowRight, X } from 'lucide-react'
import CharacterSprite from './CharacterSprite.jsx'

export default function AdventureDialog({ hotspot, onClose, onOpenStage }) {
  if (!hotspot) return null
  return <section className="character-dialog" role="dialog" aria-label={hotspot.title}>
    <button type="button" className="dialog-close" onClick={onClose} aria-label="Tutup dialog"><X size={15} /></button>
    <div className="dialog-portrait"><CharacterSprite character="sender" pose="portrait" alt="Pengirim surat" /></div>
    <div className="dialog-content"><div className="dialog-name">Amanda <span>just found something</span></div><h2>{hotspot.title}</h2><p>{hotspot.text}</p><button type="button" className="dialog-next" onClick={() => onOpenStage(hotspot.stageId)}>Buka misi <ArrowRight size={15} /></button></div>
  </section>
}
