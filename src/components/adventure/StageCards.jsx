import { Lock, Sparkles } from 'lucide-react'
import { GREETING_CARDS } from '../../data/adventure.js'
import { LETTER_CONTENT } from '../../data/memories.js'
import { ACCENTS } from './accents.js'
import {
  CollectibleProgress,
  CollectibleZone,
  CompletionBanner,
  StageHeader,
} from './StageParts.jsx'

export default function StageCards({ stage, collectedIds, onCollect, isComplete, onNext }) {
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

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-3">
          {GREETING_CARDS.map((card, index) => {
            const collectibleId = stage.collectibles[index]?.id
            const unlocked = collectibleId ? collectedIds.includes(collectibleId) : false
            const cardTone = ACCENTS[card.accent] ?? ACCENTS.rose

            if (!unlocked) {
              return (
                <div
                  key={card.id}
                  className="flex min-h-48 flex-col items-center justify-center rounded-2xl border border-dashed border-ink/15 bg-warm/50 p-5 text-center"
                >
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/5 text-ink-muted">
                    <Lock className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <p className="mt-3 text-sm font-medium text-ink-muted">
                    Kepingan kartu {index + 1}
                  </p>
                  <p className="mt-1 text-xs text-ink-muted/80">
                    Cari Sparkles di area bermain
                  </p>
                </div>
              )
            }

            return (
              <article
                key={card.id}
                className={`animate-pop rounded-2xl border bg-warm p-5 shadow-md ${cardTone.border}`}
              >
                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-medium ${cardTone.chip}`}
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  {card.tone}
                </span>
                <h3 className="mt-3 text-lg font-semibold leading-snug text-ink">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{card.message}</p>
              </article>
            )
          })}
        </div>

        {isDone ? (
          <div className="mt-8 animate-pop rounded-3xl border border-rose-accent/20 bg-warm px-6 py-8 shadow-lg sm:px-10">
            <p className="text-xs font-medium uppercase tracking-[0.28em] text-rose-accent">
              {LETTER_CONTENT.dateLabel}
            </p>
            <h3 className="mt-2 text-2xl font-semibold leading-tight text-ink sm:text-3xl">
              {LETTER_CONTENT.title}
            </h3>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-ink-muted sm:text-base">
              {LETTER_CONTENT.paragraphs.map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
            <p className="mt-8 whitespace-pre-line text-sm font-medium leading-relaxed text-ink sm:text-base">
              {LETTER_CONTENT.signOff}
            </p>
          </div>
        ) : null}
      </div>

      {isDone ? (
        <CompletionBanner
          title="Semua kartu tersusun!"
          description="Tiga kartu ucapan dan surat lengkap sudah terbuka. Sekarang saatnya membuka peti kado."
          actionLabel="Lanjut ke Peti Kado"
          onAction={onNext}
          accent={stage.accent}
        />
      ) : null}
    </div>
  )
}
