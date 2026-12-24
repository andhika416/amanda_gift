import {
  ArrowRight,
  Check,
  CheckCircle2,
  Gift,
  Heart,
  Music,
  Sparkles,
  Star,
} from 'lucide-react'
import { ACCENTS } from './accents.js'

const COLLECTIBLE_ICONS = {
  Heart,
  Star,
  Sparkles,
  Gift,
  Music,
}

export function StageHeader({ eyebrow, title, description, accent = 'rose' }) {
  const tone = ACCENTS[accent] ?? ACCENTS.rose

  return (
    <div className="mx-auto max-w-2xl text-center">
      <p className={`text-xs font-semibold uppercase tracking-[0.28em] ${tone.text}`}>
        {eyebrow}
      </p>
      <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">{title}</h2>
      <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">{description}</p>
    </div>
  )
}

export function CollectibleProgress({ label, collected, total, accent = 'rose' }) {
  const tone = ACCENTS[accent] ?? ACCENTS.rose
  const isDone = collected >= total

  return (
    <div className="mt-6 flex justify-center">
      <span
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-medium ${
          isDone ? 'bg-sage-accent/15 text-sage-accent' : `${tone.softBg} ${tone.text}`
        }`}
      >
        {isDone ? (
          <Check className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Sparkles className="h-4 w-4" aria-hidden="true" />
        )}
        {isDone ? `${label} lengkap` : `${label}: ${collected} / ${total}`}
      </span>
    </div>
  )
}

export function CollectibleZone({ collectibles, collectedIds, onCollect, label, accent = 'rose' }) {
  const tone = ACCENTS[accent] ?? ACCENTS.rose
  const allCollected = collectibles.every((item) => collectedIds.includes(item.id))

  if (allCollected) {
    return (
      <div className="flex h-16 animate-pop items-center justify-center gap-2 rounded-2xl border border-sage-accent/25 bg-sage-accent/10 text-sm font-medium text-sage-accent">
        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
        Semua {label.toLowerCase()} terkumpul!
      </div>
    )
  }

  return (
    <div className="relative h-44 w-full sm:h-48">
      {collectibles.map((item, index) => {
        if (collectedIds.includes(item.id)) return null

        const Icon = COLLECTIBLE_ICONS[item.iconName] ?? Star
        const isFilled = item.iconName === 'Heart' || item.iconName === 'Star'

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onCollect(item.id)}
            aria-label={`Ambil ${item.label}`}
            title={item.label}
            style={item.position}
            className={`absolute inline-flex h-12 w-12 items-center justify-center rounded-full border-2 bg-warm shadow-lg shadow-ink/10 transition duration-300 hover:scale-110 hover:shadow-xl focus-visible:outline-2 focus-visible:outline-offset-4 sm:h-14 sm:w-14 ${
              tone.collectible
            } ${tone.outline} ${index % 2 === 0 ? 'animate-float' : 'animate-float-delayed'}`}
          >
            <span
              aria-hidden="true"
              className="absolute inset-0 animate-pulse rounded-full border-2 border-current opacity-20"
            />
            <Icon
              className="relative h-5 w-5 sm:h-6 sm:w-6"
              fill={isFilled ? 'currentColor' : 'none'}
              aria-hidden="true"
            />
          </button>
        )
      })}
    </div>
  )
}

export function CompletionBanner({
  title,
  description,
  actionLabel,
  onAction,
  accent = 'rose',
}) {
  const tone = ACCENTS[accent] ?? ACCENTS.rose

  return (
    <div
      role="status"
      className={`mt-8 animate-pop rounded-3xl border p-6 text-center sm:p-8 ${tone.border} ${tone.softBg}`}
    >
      <span className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full bg-warm text-sage-accent shadow-sm">
        <Check className="h-6 w-6" aria-hidden="true" />
      </span>
      <h3 className="mt-4 text-xl font-semibold text-ink sm:text-2xl">{title}</h3>
      <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-muted">{description}</p>
      <button
        type="button"
        onClick={onAction}
        className={`mt-5 inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium shadow-lg transition duration-300 hover:-translate-y-0.5 focus-visible:outline-2 focus-visible:outline-offset-4 ${tone.button} ${tone.outline}`}
      >
        {actionLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>
    </div>
  )
}
