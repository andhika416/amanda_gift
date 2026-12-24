import { useCallback, useEffect, useState } from 'react'
import { ChevronLeft, ChevronRight, MapPin, X } from 'lucide-react'
import { MEMORIES } from '../data/memories.js'

export default function PhotoLightbox({ activeIndex, onClose }) {
  const isOpen = activeIndex !== null && activeIndex !== undefined
  const [currentIndex, setCurrentIndex] = useState(activeIndex ?? 0)
  const [lastActiveIndex, setLastActiveIndex] = useState(activeIndex)

  if (activeIndex !== lastActiveIndex) {
    setLastActiveIndex(activeIndex)
    if (isOpen) setCurrentIndex(activeIndex)
  }

  const goPrev = useCallback(() => {
    setCurrentIndex((index) => (index - 1 + MEMORIES.length) % MEMORIES.length)
  }, [])

  const goNext = useCallback(() => {
    setCurrentIndex((index) => (index + 1) % MEMORIES.length)
  }, [])

  useEffect(() => {
    if (!isOpen) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'ArrowLeft') goPrev()
      if (event.key === 'ArrowRight') goNext()
      if (event.key === 'Escape') onClose()
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [isOpen, goPrev, goNext, onClose])

  useEffect(() => {
    if (!isOpen) return undefined

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    return () => {
      document.body.style.overflow = previousOverflow
    }
  }, [isOpen])

  if (!isOpen) return null

  const memory = MEMORIES[currentIndex] ?? MEMORIES[0]

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Galeri kenangan: ${memory.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/90 p-4 backdrop-blur-sm sm:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-full w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-warm shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup galeri"
          className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full bg-ink/70 text-warm transition hover:bg-rose-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div className="relative flex min-h-0 flex-1 items-center justify-center bg-ink/95">
          <img
            src={memory.imageUrl}
            alt={memory.alt}
            className="max-h-[55vh] w-full object-contain sm:max-h-[60vh]"
          />

          <span className="absolute bottom-4 left-4 rounded-full bg-ink/70 px-3 py-1 text-xs font-medium text-warm backdrop-blur">
            {currentIndex + 1} / {MEMORIES.length}
          </span>

          <button
            type="button"
            onClick={goPrev}
            aria-label="Foto sebelumnya"
            className="absolute left-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-warm/90 text-ink shadow transition hover:bg-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm"
          >
            <ChevronLeft className="h-5 w-5" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Foto berikutnya"
            className="absolute right-3 top-1/2 inline-flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-warm/90 text-ink shadow transition hover:bg-warm focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm"
          >
            <ChevronRight className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="overflow-y-auto p-5 sm:p-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-ink-muted">
            <span className="text-rose-accent">{memory.date}</span>
            {memory.location ? (
              <span className="inline-flex items-center gap-1.5 text-sage-accent">
                <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                {memory.location}
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-xl font-semibold text-ink sm:text-2xl">{memory.title}</h3>
          <p className="mt-2 text-sm leading-relaxed text-ink-muted">{memory.caption}</p>
        </div>
      </div>
    </div>
  )
}
