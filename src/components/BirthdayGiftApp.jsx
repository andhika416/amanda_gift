import { useEffect, useRef, useState } from 'react'
import { Map, RotateCcw, Volume2, VolumeX } from 'lucide-react'
import { BirthdayGiftProvider, useBirthdayGift } from '../context/BirthdayGiftContext.jsx'
import { MUSIC_TRACKS } from '../data/adventure.js'
import LetterModal from './LetterModal.jsx'
import WorldStage from './WorldStage.jsx'
import MusicWindow from './MusicWindow.jsx'
import PhotoBoothWindow from './PhotoBoothWindow.jsx'
import AlbumAndNotesModal from './AlbumAndNotesModal.jsx'
import '../birthday-gift.css'

function Dock() {
  const { state, goToScene, openWindow } = useBirthdayGift()
  return <nav className="retro-dock-main" aria-label="Navigasi hadiah">
    <button type="button" className={state.scene === 'letter' ? 'active' : ''} onClick={() => goToScene('letter')}>✉<span>Surat</span></button>
    <button type="button" className={state.activeWindow === 'album' ? 'active' : ''} onClick={() => openWindow('album')}>▣<span>Album</span></button>
    <button type="button" className={state.activeWindow === 'music' ? 'active' : ''} onClick={() => openWindow('music')}>♫<span>Musik</span></button>
    <button type="button" className={state.activeWindow === 'notes' ? 'active' : ''} onClick={() => openWindow('notes')}>✎<span>Catatan</span></button>
  </nav>
}

function BirthdayGiftScreen() {
  const { state, openWindow, reset } = useBirthdayGift(); const audioRef = useRef(null)
  const [muted, setMuted] = useState(false); const [playing, setPlaying] = useState(false); const [trackIndex, setTrackIndex] = useState(0); const [volume, setVolume] = useState(.5)
  useEffect(() => { const audio = audioRef.current; if (!audio) return undefined; audio.src = MUSIC_TRACKS[0]?.src || ''; audio.volume = .5; return () => audio.pause() }, [])
  // Track changes keep the shared audio playing when it was already active.
  // eslint-disable-next-line react-hooks/exhaustive-deps
  useEffect(() => { const audio = audioRef.current; if (!audio) return; audio.src = MUSIC_TRACKS[trackIndex]?.src || ''; audio.load(); if (playing) audio.play().catch(() => setPlaying(false)) }, [trackIndex])
  useEffect(() => { if (audioRef.current) audioRef.current.volume = volume }, [volume]); useEffect(() => { if (audioRef.current) audioRef.current.muted = muted }, [muted])
  const toggleMute = () => setMuted((current) => !current)
  const togglePlay = () => { const audio = audioRef.current; if (!audio) return; if (playing) { audio.pause(); setPlaying(false) } else audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false)) }
  const changeTrack = (step) => setTrackIndex((current) => (current + step + MUSIC_TRACKS.length) % MUSIC_TRACKS.length)
  const selectTrack = (index) => {
    const audio = audioRef.current
    setTrackIndex(index)
    if (!audio) return
    audio.src = MUSIC_TRACKS[index]?.src || ''
    audio.load()
    audio.play().then(() => setPlaying(true)).catch(() => setPlaying(false))
  }
  return <div className="birthday-app"><audio ref={audioRef} preload="none" onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => changeTrack(1)} onError={() => setPlaying(false)} />
    {state.scene === 'letter' ? <div className="letter-scene-backdrop"><div className="desk-pixels" /><LetterModal /></div> : <WorldStage scene={state.scene} />}
    <header className="global-topbar"><div className="global-title">AMANDA'S BIRTHDAY GIFT <small>24.12.2026</small></div><div className="global-actions"><button type="button" onClick={toggleMute} title="Audio">{muted ? <VolumeX size={15} /> : <Volume2 size={15} />}</button><button type="button" onClick={() => openWindow('map')} title="Pindah ruang"><Map size={15} /></button><button type="button" onClick={reset} title="Reset sesi"><RotateCcw size={15} /></button></div></header><Dock />
    {state.activeWindow === 'music' && <MusicWindow playing={playing} muted={muted} volume={volume} trackIndex={trackIndex} onTogglePlay={togglePlay} onToggleMute={toggleMute} onVolumeChange={setVolume} onPrev={() => changeTrack(-1)} onNext={() => changeTrack(1)} onSelectTrack={selectTrack} onClose={() => openWindow(null)} />}
    {state.activeWindow === 'album' && <AlbumAndNotesModal onClose={() => openWindow(null)} initialTab="album" />}{state.activeWindow === 'notes' && <AlbumAndNotesModal onClose={() => openWindow(null)} initialTab="notes" />}{state.activeWindow === 'photobooth' && <PhotoBoothWindow onClose={() => openWindow(null)} />}
  </div>
}

export default function BirthdayGiftApp() { return <BirthdayGiftProvider><BirthdayGiftScreen /></BirthdayGiftProvider> }
