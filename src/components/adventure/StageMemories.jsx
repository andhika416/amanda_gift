import { Maximize2, Star } from 'lucide-react'
import { MEMORIES } from '../../data/memories.js'
import { ACCENTS } from './accents.js'
import {
  CollectibleProgress,
  CollectibleZone,
  CompletionBanner,
  StageHeader,
} from './StageParts.jsx'

export default function StageMemories({
  stage,
  collectedIds,
  onCollect,
  isComplete,
  onNext,
  onSelectMemory,
}) {
  const tone = ACCENTS[stage.accent] ?? ACCENTS.rose
  const isDone = isComplete || collectedIds.length >= stage.collectibles.length
  const featured = MEMORIES[0]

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

        <div className="mx-auto mt-4 w-full max-w-xl">
          <button
            type="button"
            onClick={() => onSelectMemory(0)}
            aria-label={`Lihat kenangan: ${featured.title}`}
            className="group relative block w-full overflow-hidden rounded-2xl border border-sage-accent/20 bg-warm p-2 text-left shadow-lg transition duration-300 hover:-translate-y-1 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-accent"
          >
            <div className="relative aspect-[16/10] overflow-hidden rounded-xl bg-cream">
              <img
                src={featured.imageUrl}
                alt={featured.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.03]"
              />
              <span className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-ink/70 text-warm backdrop-blur">
                <Maximize2 className="h-4 w-4" aria-hidden="true" />
              </span>
            </div>
            <div className="px-2 pb-1 pt-3">
              <p className="text-xs font-medium text-sage-accent">{featured.date}</p>
              <p className="mt-1 text-sm font-semibold text-ink sm:text-base">
                {featured.title}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-ink-muted sm:text-sm">
                {featured.caption}
              </p>
            </div>
          </button>

          <div className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4">
            {MEMORIES.slice(1).map((memory, index) => (
              <button
                key={memory.id}
                type="button"
                onClick={() => onSelectMemory(index + 1)}
                aria-label={`Lihat kenangan: ${memory.title}`}
                className="group overflow-hidden rounded-xl border border-sage-accent/15 bg-warm p-1.5 text-left shadow-sm transition duration-300 hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-sage-accent"
              >
                <div className="aspect-[4/3] overflow-hidden rounded-lg bg-cream">
                  <img
                    src={memory.imageUrl}
                    alt={memory.alt}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-1.5 line-clamp-1 px-0.5 text-[11px] font-medium text-ink">
                  {memory.title}
                </p>
              </button>
            ))}
          </div>

          <p className="mt-4 flex items-center justify-center gap-1.5 text-center text-xs text-ink-muted">
            <Star className="h-3.5 w-3.5 text-sage-accent" aria-hidden="true" />
            Ada {MEMORIES.length} kenangan. Klik foto untuk membuka galeri.
          </p>
        </div>
      </div>

      {isDone ? (
        <CompletionBanner
          title="Semua kilau kenangan terkumpul!"
          description="Setiap foto menyimpan cerita yang sayang untuk dilupakan. Sekarang lanjut menyusun kartu ucapan."
          actionLabel="Lanjut ke Kartu Ucapan"
          onAction={onNext}
          accent={stage.accent}
        />
      ) : null}
    </div>
  )
}
