import {
  Music2,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Volume2,
  VolumeX,
} from 'lucide-react'

export default function MusicPlayer({
  currentTrack,
  currentIndex,
  totalTracks,
  isPlaying,
  isMuted,
  volume,
  hasError,
  onTogglePlay,
  onPrev,
  onNext,
  onToggleMute,
  onVolumeChange,
}) {
  const isSilent = isMuted || volume === 0
  const effectiveVolume = isMuted ? 0 : volume

  const statusText = hasError
    ? 'File lagu belum ditemukan'
    : `${currentIndex + 1} / ${totalTracks} · ${isPlaying ? 'Sedang diputar' : 'Musik latar'}`

  return (
    <aside
      aria-label="Pemutar musik latar"
      className="fixed bottom-4 left-4 right-4 z-40 mx-auto flex max-w-md flex-col gap-2 rounded-2xl border border-rose-accent/20 bg-warm/95 p-2.5 shadow-[0_18px_50px_-20px_rgba(43,38,35,0.45)] backdrop-blur sm:bottom-6 sm:left-auto sm:right-6 sm:mx-0 sm:w-[23rem]"
    >
      <div className="flex items-center gap-2">
        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-rose-accent/15 text-rose-accent">
          <Music2 className="h-5 w-5" aria-hidden="true" />
        </span>

        <div className="min-w-0 flex-1">
          <p className="truncate text-xs font-semibold text-ink sm:text-sm">
            {currentTrack?.title ?? 'Musik latar'}
          </p>
          <p
            className={`truncate text-[11px] ${
              hasError ? 'text-rose-accent' : 'text-ink-muted'
            }`}
          >
            {statusText}
          </p>
        </div>

        <div className="flex shrink-0 items-center gap-0.5">
          <button
            type="button"
            onClick={onPrev}
            aria-label="Lagu sebelumnya"
            title="Lagu sebelumnya"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition hover:bg-rose-accent/10 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
          >
            <SkipBack className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onTogglePlay}
            aria-label={isPlaying ? 'Jeda musik' : 'Putar musik'}
            title={isPlaying ? 'Jeda musik' : 'Putar musik'}
            className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-rose-accent text-warm shadow-sm transition hover:bg-rose-accent/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
          >
            {isPlaying ? (
              <Pause className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Play className="h-4 w-4" fill="currentColor" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={onNext}
            aria-label="Lagu berikutnya"
            title="Lagu berikutnya"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-ink-muted transition hover:bg-rose-accent/10 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent"
          >
            <SkipForward className="h-4 w-4" aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={onToggleMute}
            aria-label={isSilent ? 'Nyalakan suara musik' : 'Bisukan musik'}
            title={isSilent ? 'Nyalakan suara musik' : 'Bisukan musik'}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-rose-accent/10 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-rose-accent ${
              isSilent ? 'text-rose-accent' : 'text-ink-muted'
            }`}
          >
            {isSilent ? (
              <VolumeX className="h-4 w-4" aria-hidden="true" />
            ) : (
              <Volume2 className="h-4 w-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 px-1 pb-0.5">
        <Volume2
          className={`h-3.5 w-3.5 shrink-0 ${isSilent ? 'text-ink-muted/60' : 'text-rose-accent'}`}
          aria-hidden="true"
        />
        <input
          type="range"
          min="0"
          max="1"
          step="0.01"
          value={effectiveVolume}
          onChange={(event) => onVolumeChange(Number(event.target.value))}
          aria-label="Volume musik"
          title="Volume musik"
          className="h-1.5 min-w-0 flex-1 cursor-pointer accent-rose-accent"
        />
        <span className="w-9 shrink-0 text-right text-[10px] font-medium text-ink-muted">
          {Math.round(effectiveVolume * 100)}%
        </span>
      </div>
    </aside>
  )
}
