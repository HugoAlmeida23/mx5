import type { MouseEvent } from 'react'
import type { Gift } from '../data/gifts'
import { burstFrom } from '../lib/fx'

interface Common {
  gifts: Gift[]
  onOpen: (id: string) => void
  onHover: (id: string | null) => void
}

export function Bow({ className = '' }: { className?: string }) {
  return (
    <svg className={`bow ${className}`} viewBox="0 0 64 40" aria-hidden="true">
      <path d="M32 20 C18 2 2 6 6 20 C2 34 18 38 32 20 Z" fill="var(--bow, #ff8fbf)" />
      <path d="M32 20 C46 2 62 6 58 20 C62 34 46 38 32 20 Z" fill="var(--bow, #ff8fbf)" />
      <path d="M28 22 L20 39 L26 36 L29 40 L31 23 Z" fill="var(--bow-dark, #e0609a)" />
      <path d="M36 22 L44 39 L38 36 L35 40 L33 23 Z" fill="var(--bow-dark, #e0609a)" />
      <ellipse cx="32" cy="20" rx="6" ry="7" fill="var(--bow-dark, #e0609a)" />
      <path d="M12 14 C16 10 22 10 26 15" stroke="#fff" strokeOpacity=".55" strokeWidth="2" fill="none" strokeLinecap="round" />
    </svg>
  )
}

const open = (e: MouseEvent<HTMLButtonElement>, g: Gift, onOpen: (id: string) => void) => {
  burstFrom(e.currentTarget, [g.emoji, '💗', '🎀'], 10)
  window.setTimeout(() => onOpen(g.id), 180)
}

export function TopTags({ gifts, onOpen, onHover }: Common) {
  return (
    <ol className="tags" aria-label="As três que mais quero, por ordem">
      {gifts.map((g, i) => (
        <li
          key={g.id}
          className={`tag fx-${g.fx}`}
          style={{ ['--c' as string]: g.bulb, ['--tilt' as string]: `${[-2.2, 1.4, -0.8][i]}deg` }}
        >
          <span className="quip" aria-hidden="true">
            {g.quip}
          </span>
          <button
            className="tag-btn"
            onClick={(e) => open(e, g, onOpen)}
            onMouseEnter={() => onHover(g.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(g.id)}
            onBlur={() => onHover(null)}
          >
            <span className="tag-face tag-front">
              <Bow className="tag-bow" />
              <span className="tag-rank">{i + 1}.º desejo</span>
              <span className="tag-title">{g.title}</span>
              <span className="tag-short">{g.short}</span>
              <span className="tag-foot">
                <span className="tag-price">{g.priceLabel}</span>
                <span className="tag-go">Ver e comprar</span>
              </span>
            </span>
            {g.fx === 'flip' && (
              <span className="tag-face tag-back" aria-hidden="true">
                <span className="tag-back-emoji">{g.emoji}</span>
                <span className="tag-back-text">{g.quip}</span>
                <span className="tag-go">Toca para ver</span>
              </span>
            )}
          </button>
        </li>
      ))}
    </ol>
  )
}

export function PartsList({ gifts, onOpen, onHover }: Common) {
  return (
    <ul className="parts">
      {gifts.map((g) => (
        <li key={g.id} className={`part fx-${g.fx}`} style={{ ['--c' as string]: g.bulb }}>
          <button
            className="part-btn"
            onClick={(e) => open(e, g, onOpen)}
            onMouseEnter={() => onHover(g.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(g.id)}
            onBlur={() => onHover(null)}
          >
            <span className="part-icon" aria-hidden="true">
              <span className="part-emoji">{g.emoji}</span>
            </span>
            <span className="part-text">
              <span className="part-title">{g.title}</span>
              <span className="part-short">{g.short}</span>
              <span className="part-quip">{g.quip}</span>
            </span>
            <span className="part-side">
              <span className="part-price">{g.priceLabel}</span>
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}
