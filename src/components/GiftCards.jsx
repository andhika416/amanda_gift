import { useState } from 'react'
import { Check, Coffee, Gift, Music, RotateCcw, Sparkles } from 'lucide-react'
import { GIFT_VOUCHERS } from '../data/memories.js'

const STORAGE_KEY = 'amanda_gift_opened_v1'

const ICON_MAP = {
  Coffee,
  Music,
  Sparkles,
  Gift,
}

const CATEGORY_LABELS = {
  experience: 'Pengalaman',
  playlist: 'Playlist',
  treat: 'Traktiran',
  wishlist: 'Wishlist',
}

const ACCENT_STYLES = {
  rose: {
    card: 'border-rose-accent/25 bg-gradient-to-br from-warm via-warm to-rose-accent/10',
    iconWrap: 'bg-rose-accent/15 text-rose-accent',
    badge: 'bg-rose-accent/15 text-rose-accent',
    code: 'border-rose-accent/25 bg-rose-accent/10 text-rose-accent',
    hint: 'text-rose-accent',
  },
  sage: {
    card: 'border-sage-accent/25 bg-gradient-to-br from-warm via-warm to-sage-accent/10',
    iconWrap: 'bg-sage-accent/15 text-sage-accent',
    badge: 'bg-sage-accent/15 text-sage-accent',
    code: 'border-sage-accent/25 bg-sage-accent/10 text-sage-accent',
    hint: 'text-sage-accent',
  },
}

function readOpenedCards() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)
    const parsed = stored ? JSON.parse(stored) : []
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

function saveOpenedCards(ids) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(ids))
  } catch {
    return
  }
}

function clearOpenedCards() {
  try {
    window.localStorage.removeItem(STORAGE_KEY)
  } catch {
    return
  }
}

export default function GiftCards({ embedded = false }) {
  const [openedIds, setOpenedIds] = useState(readOpenedCards)

  const openCard = (id) => {
    if (openedIds.includes(id)) return

    const nextIds = [...openedIds, id]
    setOpenedIds(nextIds)
    saveOpenedCards(nextIds)
  }

  const resetCards = () => {
    setOpenedIds([])
    clearOpenedCards()
  }

  const body = (
    <>
      {embedded ? null : (
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.28em] text-rose-accent">
            Kartu Kado
          </p>
          <h2 className="mt-3 text-3xl font-semibold leading-tight text-ink sm:text-4xl">
            Empat Kado Kecil Untukmu
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-muted sm:text-base">
            Klik setiap kartu untuk membuka kejutan di dalamnya. Kado yang sudah dibuka akan
            tersimpan di perangkatmu.
          </p>
        </div>
      )}

      <div className={`${embedded ? 'mt-8' : 'mt-14'} grid grid-cols-1 gap-6 sm:grid-cols-2`}>
          {GIFT_VOUCHERS.map((voucher) => {
            const isOpened = openedIds.includes(voucher.id)
            const Icon = ICON_MAP[voucher.iconName] ?? Gift
            const accent = ACCENT_STYLES[voucher.accent] ?? ACCENT_STYLES.rose

            if (!isOpened) {
              return (
                <button
                  key={voucher.id}
                  type="button"
                  onClick={() => openCard(voucher.id)}
                  aria-label={`Buka kartu kado: ${voucher.title}`}
                  className={`group flex w-full flex-col rounded-3xl border p-6 text-left shadow-[0_18px_50px_-32px_rgba(43,38,35,0.45)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_-30px_rgba(43,38,35,0.5)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent sm:p-7 ${accent.card}`}
                >
                  <div className="flex items-start justify-between gap-4">
                    <span
                      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconWrap}`}
                    >
                      <Icon className="h-6 w-6" aria-hidden="true" />
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 text-[11px] font-medium uppercase tracking-wide ${accent.badge}`}
                    >
                      {CATEGORY_LABELS[voucher.category] ?? voucher.category}
                    </span>
                  </div>

                  <h3 className="mt-6 text-xl font-semibold text-ink">{voucher.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ink-muted">
                    {voucher.shortHint}
                  </p>

                  <span
                    className={`mt-6 inline-flex items-center gap-2 text-sm font-medium ${accent.hint}`}
                  >
                    <Gift className="h-4 w-4" aria-hidden="true" />
                    Klik untuk membuka
                  </span>
                </button>
              )
            }

            return (
              <article
                key={voucher.id}
                className={`flex flex-col rounded-3xl border p-6 shadow-[0_18px_50px_-32px_rgba(43,38,35,0.45)] sm:p-7 ${accent.card}`}
              >
                <div className="flex items-start justify-between gap-4">
                  <span
                    className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${accent.iconWrap}`}
                  >
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-sage-accent/15 px-3 py-1 text-[11px] font-medium uppercase tracking-wide text-sage-accent">
                    <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    Sudah dibuka
                  </span>
                </div>

                <h3 className="mt-6 text-xl font-semibold text-ink">{voucher.title}</h3>
                <p className="mt-1 text-xs font-medium uppercase tracking-wide text-ink-muted">
                  {CATEGORY_LABELS[voucher.category] ?? voucher.category}
                </p>

                <p
                  className={`mt-4 w-fit rounded-xl border px-3 py-1.5 font-mono text-sm font-semibold tracking-wider ${accent.code}`}
                >
                  {voucher.code}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-ink">{voucher.detail}</p>

                <div className="mt-4 rounded-2xl bg-warm/70 px-4 py-3">
                  <p className="text-xs font-semibold uppercase tracking-wide text-ink-muted">
                    Cara klaim
                  </p>
                  <p className="mt-1 text-sm leading-relaxed text-ink-muted">
                    {voucher.redeemNote}
                  </p>
                </div>
              </article>
            )
          })}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={resetCards}
            disabled={openedIds.length === 0}
            aria-label="Reset kartu kado"
            className="inline-flex items-center gap-2 rounded-full border border-ink/15 bg-warm px-4 py-2 text-xs font-medium text-ink-muted transition hover:border-rose-accent/40 hover:text-rose-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-rose-accent disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset Kartu
          </button>
      </div>
    </>
  )

  if (embedded) {
    return <div className="w-full">{body}</div>
  }

  return (
    <section id="gift-section" className="bg-cream px-6 py-20 sm:py-28">
      <div className="mx-auto max-w-5xl">{body}</div>
    </section>
  )
}
