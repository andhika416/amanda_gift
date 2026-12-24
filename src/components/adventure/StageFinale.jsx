import { Music, PartyPopper, RotateCcw, Sparkles } from 'lucide-react'
import { FINALE_CONTENT, MUSIC_TRACKS } from '../../data/adventure.js'
import { ACCENTS } from './accents.js'
import { CollectibleProgress, CollectibleZone, StageHeader } from './StageParts.jsx'

export default function StageFinale({
  stage,
  collectedIds,
  onCollect,
  isComplete,
  onCelebrate,
  onRestart,
}) {
  const tone = ACCENTS[stage.accent] ?? ACCENTS.rose
  const isDone = isComplete || collectedIds.length >= stage.collectibles.length

  return (
    <div>
      <StageHeader
        eyebrow={stage.eyebrow}
        title={stage.title}
        description={stage.description}
        accent={stage.accent}
      />
      <CollectibleProgress
        label={stage.collectibleLabel}
        collected={collectedIds.length}
        total={stage.collectibles.length}
        accent={stage.accent}
      />

      <div
        className={`relative mx-auto mt-6 w-full overflow-hidden rounded-[2.5rem] border p-6 shadow-[0_24px_70px_-38px_rgba(43,38,35,0.45)] sm:p-10 ${tone.border} ${tone.gradient}`}
      >
        <CollectibleZone
          collectibles={stage.collectibles}
          collectedIds={collectedIds}
          onCollect={onCollect}
          label={stage.collectibleLabel}
          accent={stage.accent}
        />

        {isDone ? (
          <div className="mt-4 animate-pop">
            <div className="rounded-3xl border border-rose-accent/20 bg-warm px-6 py-8 text-center shadow-lg sm:px-10 sm:py-10">
              <span className="mx-auto inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-accent/15 text-rose-accent">
                <PartyPopper className="h-8 w-8" aria-hidden="true" />
              </span>
              <p className={`mt-4 text-xs font-semibold uppercase tracking-[0.28em] ${tone.text}`}>
                {FINALE_CONTENT.eyebrow}
              </p>
              <h3 className="mt-2 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
                {FINALE_CONTENT.title}
              </h3>
              <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-ink-muted sm:text-base">
                {FINALE_CONTENT.description}
              </p>

              <div className="mx-auto mt-8 max-w-xl rounded-2xl border border-rose-accent/20 bg-cream p-6 text-left">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-rose-accent">
                  {FINALE_CONTENT.closingTitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-ink sm:text-base">
                  {FINALE_CONTENT.closingText}
                </p>
              </div>

              <div className="mx-auto mt-6 max-w-xl text-left">
                <p className="flex items-center gap-2 text-sm font-semibold text-ink">
                  <Music className="h-4 w-4 text-sage-accent" aria-hidden="true" />
                  {FINALE_CONTENT.playlistTitle}
                </p>
                <ul className="mt-3 space-y-2">
                  {MUSIC_TRACKS.map((track, index) => (
                    <li
                      key={track.id}
                      className="flex items-center gap-3 rounded-xl border border-ink/5 bg-warm px-4 py-2.5 text-sm text-ink"
                    >
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-sage-accent/15 text-xs font-semibold text-sage-accent">
                        {index + 1}
                      </span>
                      {track.title}
                    </li>
                  ))}
                </ul>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                  {FINALE_CONTENT.playlistNote}
                </p>
              </div>

              <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button
                  type="button"
                  onClick={onCelebrate}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-rose-accent px-6 py-3 text-sm font-medium text-warm shadow-lg shadow-rose-accent/25 transition duration-300 hover:-translate-y-0.5 hover:bg-rose-accent/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  {FINALE_CONTENT.celebrateLabel}
                </button>
                <button
                  type="button"
                  onClick={onRestart}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-ink/15 bg-warm px-6 py-3 text-sm font-medium text-ink-muted transition hover:border-rose-accent/40 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent"
                >
                  <RotateCcw className="h-4 w-4" aria-hidden="true" />
                  {FINALE_CONTENT.restartLabel}
                </button>
              </div>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center rounded-3xl border border-dashed border-rose-accent/25 bg-warm/60 px-6 py-10 text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-rose-accent/15 text-rose-accent">
              <PartyPopper className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink">Pesta Hampir Dimulai</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
              Kumpulkan lima nada bahagia di area bermain untuk membuka perayaan penutup.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
