import { Heart, Sparkles } from 'lucide-react'
import { HERO_CONTENT } from '../../data/memories.js'
import { ACCENTS } from './accents.js'
import {
  CollectibleProgress,
  CollectibleZone,
  CompletionBanner,
  StageHeader,
} from './StageParts.jsx'

export default function StageEnvelope({ stage, collectedIds, onCollect, isComplete, onNext }) {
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

        <div className="mt-4 flex justify-center">
          <div className="relative w-full max-w-md">
            <div className="relative overflow-hidden rounded-3xl border border-rose-accent/20 bg-warm px-6 py-10 text-center shadow-xl sm:px-10">
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute inset-x-0 top-0 h-28 origin-top bg-rose-accent/15 [clip-path:polygon(0_0,100%_0,50%_100%)] transition-all duration-700 ease-out ${
                  isDone ? 'scale-y-0 opacity-0' : 'scale-y-100 opacity-100'
                }`}
              />

              <div
                className={`relative mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-accent text-warm shadow-lg shadow-rose-accent/30 transition-all duration-500 ${
                  isDone ? 'scale-0 opacity-0' : 'scale-100 opacity-100'
                }`}
              >
                <Heart className="h-7 w-7" fill="currentColor" aria-hidden="true" />
              </div>

              <p className="mt-5 text-xs font-medium uppercase tracking-[0.32em] text-rose-accent">
                Untuk
              </p>
              <p className="mt-1 text-xl font-semibold text-ink sm:text-2xl">
                {HERO_CONTENT.recipientName}
              </p>

              <div
                className={`mx-auto mt-4 inline-flex h-12 w-12 items-center justify-center rounded-full transition-all duration-500 ${
                  isDone ? 'scale-100 bg-rose-accent/15 text-rose-accent' : 'scale-0 opacity-0'
                }`}
              >
                <Sparkles className="h-6 w-6" aria-hidden="true" />
              </div>

              <h3 className="mt-4 text-2xl font-semibold leading-tight text-ink">
                {isDone ? 'Amplop Terbuka!' : 'Amplop Masih Tersegel'}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                {isDone
                  ? HERO_CONTENT.subheadline
                  : 'Kumpulkan tiga segel hati di area bermain untuk membuka amplop ini.'}
              </p>

              {isDone ? (
                <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-sage-accent/15 px-4 py-2 text-xs font-medium text-sage-accent">
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Selamat datang di petualangan!
                </p>
              ) : null}
            </div>
          </div>
        </div>
      </div>

      {isDone ? (
        <CompletionBanner
          title="Gerbang amplop terbuka!"
          description="Segel sudah terlepas dan amplop siap dibaca. Lanjutkan perjalananmu ke jejak kenangan."
          actionLabel="Lanjut ke Jejak Kenangan"
          onAction={onNext}
          accent={stage.accent}
        />
      ) : null}
    </div>
  )
}
