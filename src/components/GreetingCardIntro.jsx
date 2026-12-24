import { ArrowRight, Heart, Sparkles } from 'lucide-react'
import { GREETING_CARD } from '../data/adventure.js'
import { HERO_CONTENT, LETTER_CONTENT } from '../data/memories.js'

export default function GreetingCardIntro({ hasProgress, onExplore }) {
  const ctaLabel = hasProgress ? GREETING_CARD.continueLabel : GREETING_CARD.startLabel

  return (
    <div
      className="greeting-intro"
      role="dialog"
      aria-modal="true"
      aria-label="Kartu ucapan selamat ulang tahun untuk Amanda Sasmi Hanifa"
    >
      <section className="greeting-card">
        <div className="greeting-card-inner">
          <span className="greeting-ribbon">
            <Heart size={13} fill="currentColor" aria-hidden="true" />
            {GREETING_CARD.badge}
          </span>

          <p className="greeting-kicker">{GREETING_CARD.kicker}</p>

          <h1>
            Selamat Ulang Tahun,
            <span>{HERO_CONTENT.recipientName}</span>
          </h1>

          <div className="greeting-divider" aria-hidden="true">
            <span />
            <Heart size={16} fill="currentColor" />
            <span />
          </div>

          <p className="greeting-message">{HERO_CONTENT.subheadline}</p>
          <p className="greeting-message greeting-message-strong">
            {LETTER_CONTENT.paragraphs[1]}
          </p>

          <p className="greeting-sign">{LETTER_CONTENT.signOff}</p>

          <button
            type="button"
            className="gold-button greeting-cta"
            onClick={onExplore}
            autoFocus
          >
            <Sparkles size={17} aria-hidden="true" />
            {ctaLabel}
            <ArrowRight size={17} aria-hidden="true" />
          </button>

          <p className="greeting-hint">{GREETING_CARD.hint}</p>
        </div>
      </section>
    </div>
  )
}
