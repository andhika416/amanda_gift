import { Gift, LockKeyhole } from 'lucide-react'
import GiftCards from '../GiftCards.jsx'
import { ACCENTS } from './accents.js'
import {
  CollectibleProgress,
  CollectibleZone,
  CompletionBanner,
  StageHeader,
} from './StageParts.jsx'

export default function StageGifts({ stage, collectedIds, onCollect, isComplete, onNext }) {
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
            <div className="flex flex-col items-center text-center">
              <span className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-sage-accent/15 text-sage-accent">
                <Gift className="h-7 w-7" aria-hidden="true" />
              </span>
              <h3 className="mt-3 text-xl font-semibold text-ink sm:text-2xl">
                Peti Kado Terbuka!
              </h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-ink-muted">
                Empat kartu kado sudah menunggu di dalam. Klik tiap kartu untuk membuka
                kejutannya.
              </p>
            </div>
            <GiftCards embedded />
          </div>
        ) : (
          <div className="mt-4 flex flex-col items-center rounded-3xl border border-dashed border-sage-accent/30 bg-warm/60 px-6 py-10 text-center">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-sage-accent/15 text-sage-accent">
              <LockKeyhole className="h-7 w-7" aria-hidden="true" />
            </span>
            <h3 className="mt-4 text-xl font-semibold text-ink">Peti Kado Masih Terkunci</h3>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-ink-muted">
              Kumpulkan empat bintang kado di area bermain untuk membuka peti ini.
            </p>
          </div>
        )}
      </div>

      {isDone ? (
        <CompletionBanner
          title="Peti kado terbuka!"
          description="Semua kado sudah bisa kamu buka. Kalau sudah, lanjut ke pesta penutup untuk merayakan."
          actionLabel="Lanjut ke Pesta Penutup"
          onAction={onNext}
          accent={stage.accent}
        />
      ) : null}
    </div>
  )
}
