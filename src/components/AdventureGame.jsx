import { useCallback, useEffect, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import {
  Check,
  Compass,
  Map,
  Music2,
  Play,
  RotateCcw,
  Sparkles,
  Star,
} from 'lucide-react'
import { ADVENTURE_META, MUSIC_TRACKS, STAGES } from '../data/adventure.js'
import AdventureMap from './AdventureMap.jsx'
import './adventure-map.css'
import PhotoLightbox from './PhotoLightbox.jsx'
import MusicPlayer from './adventure/MusicPlayer.jsx'
import StageCards from './adventure/StageCards.jsx'
import StageEnvelope from './adventure/StageEnvelope.jsx'
import StageFinale from './adventure/StageFinale.jsx'
import StageGifts from './adventure/StageGifts.jsx'
import StageMemories from './adventure/StageMemories.jsx'

const STORAGE_KEY = 'amanda_gift_adventure_v1'

const FEATURE_ICONS = {
  stages: Map,
  collect: Star,
  songs: Music2,
}

function createDefaultProgress() {
  return {
    started: false,
    currentStageIndex: 0,
    completedStages: [],
    collected: {},
    visitedHotspots: [],
  }
}

function readProgress() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY)
    if (!raw) return createDefaultProgress()

    const parsed = JSON.parse(raw)
    if (!parsed || typeof parsed !== 'object') return createDefaultProgress()

    const stageIndex = Number.isInteger(parsed.currentStageIndex)
      ? Math.min(Math.max(parsed.currentStageIndex, 0), STAGES.length - 1)
      : 0

    return {
      started: Boolean(parsed.started),
      currentStageIndex: stageIndex,
      completedStages: Array.isArray(parsed.completedStages)
        ? parsed.completedStages.filter((id) => STAGES.some((stage) => stage.id === id))
        : [],
      collected:
        parsed.collected && typeof parsed.collected === 'object' ? parsed.collected : {},
      visitedHotspots: Array.isArray(parsed.visitedHotspots) ? parsed.visitedHotspots : [],
    }
  } catch {
    return createDefaultProgress()
  }
}

function prefersReducedMotion() {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
}

function StartScreen({ hasProgress, onStart, onRestart }) {
  return (
    <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-cream px-6 pb-32 pt-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-rose-accent/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-16 h-96 w-96 rounded-full bg-sage-accent/20 blur-3xl"
      />

      <div className="relative z-10 mx-auto w-full max-w-3xl text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-rose-accent/30 bg-warm/80 px-4 py-1.5 text-xs font-medium uppercase tracking-[0.22em] text-ink-muted backdrop-blur">
          <Compass className="h-4 w-4 text-rose-accent" aria-hidden="true" />
          {ADVENTURE_META.kicker}
        </span>

        <h1 className="mx-auto mt-6 max-w-2xl text-4xl font-semibold leading-tight text-ink sm:text-6xl">
          Petualangan Ulang Tahun{' '}
          <span className="text-rose-accent">Amanda</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {ADVENTURE_META.subtitle}
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-2">
          {ADVENTURE_META.features.map((feature) => {
            const Icon = FEATURE_ICONS[feature.id] ?? Sparkles
            return (
              <span
                key={feature.id}
                className="inline-flex items-center gap-1.5 rounded-full border border-ink/10 bg-warm/80 px-3.5 py-1.5 text-xs font-medium text-ink-muted"
              >
                <Icon className="h-3.5 w-3.5 text-rose-accent" aria-hidden="true" />
                {feature.label}
              </span>
            )
          })}
        </div>

        <div className="mx-auto mt-8 flex max-w-xl flex-wrap items-center justify-center gap-2">
          {STAGES.map((stage) => (
            <span
              key={stage.id}
              className="inline-flex items-center gap-1.5 rounded-full bg-warm/70 px-3 py-1 text-[11px] font-medium text-ink-muted"
            >
              <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-rose-accent/15 text-[9px] font-semibold text-rose-accent">
                {stage.number}
              </span>
              {stage.shortLabel}
            </span>
          ))}
        </div>

        <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={onStart}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-accent px-8 py-4 text-sm font-medium text-warm shadow-lg shadow-rose-accent/25 transition duration-300 hover:-translate-y-0.5 hover:bg-rose-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent sm:text-base"
          >
            <Play className="h-5 w-5" fill="currentColor" aria-hidden="true" />
            {hasProgress ? ADVENTURE_META.continueLabel : ADVENTURE_META.startLabel}
          </button>

          {hasProgress ? (
            <button
              type="button"
              onClick={onRestart}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-warm px-6 py-4 text-sm font-medium text-ink-muted transition hover:border-rose-accent/40 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent"
            >
              <RotateCcw className="h-4 w-4" aria-hidden="true" />
              {ADVENTURE_META.restartLabel}
            </button>
          ) : null}
        </div>

        <p className="mt-5 text-xs text-ink-muted/80">
          Progres petualangan tersimpan otomatis di perangkat ini.
        </p>
      </div>
    </section>
  )
}

export default function AdventureGame() {
  const [progress, setProgress] = useState(readProgress)
  const [inGame, setInGame] = useState(false)
  const [lightboxIndex, setLightboxIndex] = useState(null)

  const audioRef = useRef(null)
  const [trackIndex, setTrackIndex] = useState(0)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [volume, setVolume] = useState(1)
  const [musicError, setMusicError] = useState(false)

  const currentStage = STAGES[progress.currentStageIndex] ?? STAGES[0]
  const currentCollected = progress.collected[currentStage.id] ?? []
  const totalCollectibles = STAGES.reduce(
    (sum, stage) => sum + stage.collectibles.length,
    0,
  )
  const totalCollected = STAGES.reduce(
    (sum, stage) => sum + (progress.collected[stage.id]?.length ?? 0),
    0,
  )
  const hasProgress =
    progress.started ||
    progress.currentStageIndex > 0 ||
    progress.completedStages.length > 0 ||
    totalCollected > 0

  useEffect(() => {
    try {
      if (progress.started) {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
      } else {
        window.localStorage.removeItem(STORAGE_KEY)
      }
    } catch {
      return
    }
  }, [progress])

  useEffect(() => {
    const audio = audioRef.current
    return () => audio?.pause()
  }, [])

  const attemptPlay = () => {
    const audio = audioRef.current
    if (!audio) return

    const targetVolume = volume > 0 ? volume : 0.8
    audio.muted = false
    if (volume === 0) setVolume(targetVolume)
    if (Math.abs(audio.volume - targetVolume) > 0.001) {
      audio.volume = targetVolume
    }
    setIsMuted(false)

    try {
      const playPromise = audio.play()
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          setIsPlaying(false)
          setMusicError(true)
        })
      }
    } catch {
      setIsPlaying(false)
      setMusicError(true)
    }
  }

  const startTrack = (index) => {
    const audio = audioRef.current
    if (!audio || MUSIC_TRACKS.length === 0) return

    const safeIndex = ((index % MUSIC_TRACKS.length) + MUSIC_TRACKS.length) % MUSIC_TRACKS.length
    const track = MUSIC_TRACKS[safeIndex]

    setTrackIndex(safeIndex)
    setMusicError(false)
    audio.src = track.src
    attemptPlay()
  }

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return

    if (isPlaying) {
      audio.pause()
      return
    }

    if (!audio.getAttribute('src')) {
      startTrack(trackIndex)
      return
    }

    attemptPlay()
  }

  const toggleMute = () => {
    const audio = audioRef.current
    if (!audio) return

    if (!audio.getAttribute('src')) {
      startTrack(trackIndex)
      return
    }

    if (!isPlaying) {
      attemptPlay()
      return
    }

    if (audio.muted || audio.volume === 0) {
      const restoredVolume = volume > 0 ? volume : 0.8
      audio.volume = restoredVolume
      audio.muted = false
      setVolume(restoredVolume)
      setIsMuted(false)
      return
    }

    audio.muted = true
    setIsMuted(true)
  }

  const handleVolumeSlider = (value) => {
    const nextVolume = Math.min(1, Math.max(0, value))
    const audio = audioRef.current

    setVolume(nextVolume)

    if (!audio) return

    if (nextVolume > 0) {
      audio.muted = false
      setIsMuted(false)
    }

    if (audio.getAttribute('src')) {
      audio.volume = nextVolume
    }
  }

  const handleAudioVolumeChange = () => {
    const audio = audioRef.current
    if (!audio) return

    setIsMuted(audio.muted)
    setVolume(audio.volume)
  }

  const celebrate = (big = false) => {
    if (prefersReducedMotion()) return

    const colors = ['#D98A8C', '#8FA395', '#FAF7F2', '#FFFFFF', '#2B2623']

    if (big) {
      confetti({
        particleCount: 140,
        spread: 100,
        startVelocity: 44,
        origin: { y: 0.6 },
        colors,
      })
      confetti({
        particleCount: 50,
        angle: 60,
        spread: 60,
        origin: { x: 0, y: 0.7 },
        colors,
      })
      confetti({
        particleCount: 50,
        angle: 120,
        spread: 60,
        origin: { x: 1, y: 0.7 },
        colors,
      })
      return
    }

    confetti({
      particleCount: 45,
      spread: 60,
      startVelocity: 30,
      scalar: 0.85,
      origin: { y: 0.7 },
      colors,
    })
  }

  const handleStart = () => {
    setProgress((prev) => ({ ...prev, started: true }))
    setInGame(true)
    startTrack(trackIndex)
  }

  const handleCollect = (stage, collectibleId) => {
    const existing = progress.collected[stage.id] ?? []
    if (existing.includes(collectibleId)) return

    const nextCollected = [...existing, collectibleId]
    const allCollected = stage.collectibles.every((item) =>
      nextCollected.includes(item.id),
    )
    const wasCompleted = progress.completedStages.includes(stage.id)

    setProgress((prev) => {
      const prevCollected = prev.collected[stage.id] ?? []
      if (prevCollected.includes(collectibleId)) return prev

      const merged = [...prevCollected, collectibleId]
      const completedNow = stage.collectibles.every((item) =>
        merged.includes(item.id),
      )

      return {
        ...prev,
        collected: { ...prev.collected, [stage.id]: merged },
        completedStages:
          completedNow && !prev.completedStages.includes(stage.id)
            ? [...prev.completedStages, stage.id]
            : prev.completedStages,
      }
    })

    if (allCollected && !wasCompleted) {
      celebrate(stage.id === 'finale')
    }
  }

  const handleNextStage = () => {
    setProgress((prev) => ({
      ...prev,
      currentStageIndex: Math.min(STAGES.length - 1, prev.currentStageIndex + 1),
    }))
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }

  const handleVisitHotspot = (hotspotId) => {
    setProgress((prev) => (
      prev.visitedHotspots.includes(hotspotId)
        ? prev
        : { ...prev, visitedHotspots: [...prev.visitedHotspots, hotspotId] }
    ))
  }

  const handleOpenStage = (stageId) => {
    const stageIndex = STAGES.findIndex((stage) => stage.id === stageId)
    if (stageIndex < 0) return
    setProgress((prev) => ({ ...prev, currentStageIndex: stageIndex }))
  }

  const restartAdventure = useCallback(({ confirm = true } = {}) => {
    if (
      confirm &&
      typeof window !== 'undefined' &&
      !window.confirm('Mulai ulang petualangan dari awal?')
    ) {
      return
    }

    try {
      window.localStorage.removeItem(STORAGE_KEY)
    } catch {
      /* localStorage bisa tidak tersedia di mode privat */
    }

    setLightboxIndex(null)
    setProgress(createDefaultProgress())
    setInGame(false)
    window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  const closeLightbox = useCallback(() => setLightboxIndex(null), [])

  const stageProps = {
    stage: currentStage,
    collectedIds: currentCollected,
    onCollect: (collectibleId) => handleCollect(currentStage, collectibleId),
    isComplete: progress.completedStages.includes(currentStage.id),
    onNext: handleNextStage,
  }

  let stageElement = null
  if (currentStage.id === 'envelope') {
    stageElement = <StageEnvelope {...stageProps} />
  } else if (currentStage.id === 'memories') {
    stageElement = <StageMemories {...stageProps} onSelectMemory={setLightboxIndex} />
  } else if (currentStage.id === 'cards') {
    stageElement = <StageCards {...stageProps} />
  } else if (currentStage.id === 'gifts') {
    stageElement = <StageGifts {...stageProps} />
  } else if (currentStage.id === 'finale') {
    stageElement = (
      <StageFinale
        {...stageProps}
        onCelebrate={() => celebrate(true)}
        onRestart={() => restartAdventure({ confirm: false })}
      />
    )
  }

  return (
    <div className="min-h-screen bg-cream font-sans text-ink">
      <audio
        ref={audioRef}
        preload="none"
        onPlay={() => setIsPlaying(true)}
        onPause={() => setIsPlaying(false)}
        onEnded={() => startTrack(trackIndex + 1)}
        onError={() => {
          setMusicError(true)
          setIsPlaying(false)
        }}
        onVolumeChange={handleAudioVolumeChange}
      />

      {inGame ? (
        <>
          <AdventureMap
            stages={STAGES}
            completedStages={progress.completedStages}
            visitedHotspots={progress.visitedHotspots}
            onVisitHotspot={handleVisitHotspot}
            onOpenStage={handleOpenStage}
            onRestart={() => restartAdventure()}
          />
          <div className="hidden">
          <header className="sticky top-0 z-30 border-b border-ink/5 bg-cream/85 backdrop-blur">
            <div className="mx-auto flex max-w-6xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
              <div className="flex min-w-0 items-center gap-2.5">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-rose-accent text-warm shadow-sm">
                  <Compass className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="truncate text-xs font-semibold text-ink sm:text-sm">
                    Petualangan Amanda
                  </p>
                  <p className="truncate text-[10px] text-ink-muted sm:text-[11px]">
                    Pos {currentStage.number} dari {STAGES.length} · {currentStage.label}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-rose-accent/15 bg-warm px-3 py-1.5 text-xs font-semibold text-rose-accent shadow-sm">
                  <Star className="h-3.5 w-3.5" fill="currentColor" aria-hidden="true" />
                  {totalCollected}/{totalCollectibles}
                </span>
                <button
                  type="button"
                  onClick={() => restartAdventure()}
                  aria-label="Mulai ulang petualangan"
                  title="Mulai ulang petualangan"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-ink/10 bg-warm text-ink-muted transition hover:border-rose-accent/40 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </header>

          <main className="mx-auto max-w-5xl px-4 pb-32 pt-6 sm:px-6 sm:pt-8">
            <nav aria-label="Peta petualangan" className="mb-8 overflow-x-auto pb-1">
              <ol className="flex min-w-max items-center justify-center gap-2">
                {STAGES.map((stage) => {
                  const isCompleted = progress.completedStages.includes(stage.id)
                  const isCurrent = stage.id === currentStage.id

                  return (
                    <li key={stage.id}>
                      <div
                        aria-current={isCurrent ? 'step' : undefined}
                        className={`flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[11px] font-medium sm:text-xs ${
                          isCurrent
                            ? 'border-rose-accent bg-rose-accent text-warm shadow-sm'
                            : isCompleted
                              ? 'border-sage-accent/30 bg-sage-accent/15 text-sage-accent'
                              : 'border-ink/10 bg-warm/70 text-ink-muted'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        ) : (
                          <span className="inline-flex h-4 w-4 items-center justify-center rounded-full bg-current/10 text-[9px] font-semibold">
                            {stage.number}
                          </span>
                        )}
                        <span>{stage.shortLabel}</span>
                      </div>
                    </li>
                  )
                })}
              </ol>
            </nav>

            <div key={currentStage.id} className="animate-pop">
              {stageElement}
            </div>
          </main>
          </div>
        </>
      ) : (
        <StartScreen
          hasProgress={hasProgress}
          onStart={handleStart}
          onRestart={() => restartAdventure()}
        />
      )}

      {!inGame ? (
        <MusicPlayer
          currentTrack={MUSIC_TRACKS[trackIndex]}
          currentIndex={trackIndex}
          totalTracks={MUSIC_TRACKS.length}
        isPlaying={isPlaying}
        isMuted={isMuted}
        volume={volume}
        hasError={musicError}
        onTogglePlay={togglePlay}
        onPrev={() => startTrack(trackIndex - 1)}
        onNext={() => startTrack(trackIndex + 1)}
        onToggleMute={toggleMute}
        onVolumeChange={handleVolumeSlider}
      />
      ) : null}

      <PhotoLightbox activeIndex={lightboxIndex} onClose={closeLightbox} />
    </div>
  )
}
