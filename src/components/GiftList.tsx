import type { Gift } from '../data/gifts'

interface Common {
  gifts: Gift[]
  onOpen: (id: string) => void
  onHover: (id: string | null) => void
}

export function TopTags({ gifts, onOpen, onHover }: Common) {
  return (
    <ol className="tags" aria-label="As três que mais quero, por ordem">
      {gifts.map((g, i) => (
        <li
          key={g.id}
          className="tag"
          style={{ ['--c' as string]: g.bulb, ['--tilt' as string]: `${[-2.2, 1.4, -0.8][i]}deg` }}
        >
          <button
            className="tag-btn"
            onClick={() => onOpen(g.id)}
            onMouseEnter={() => onHover(g.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(g.id)}
            onBlur={() => onHover(null)}
          >
            <span className="tag-hole" aria-hidden="true" />
            <span className="tag-rank">{i + 1}.º desejo</span>
            <span className="tag-title">{g.title}</span>
            <span className="tag-short">{g.short}</span>
            <span className="tag-foot">
              <span className="tag-price">{g.priceLabel}</span>
              <span className="tag-go">Ver e comprar</span>
            </span>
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
        <li key={g.id} className="part" style={{ ['--c' as string]: g.bulb }}>
          <button
            className="part-btn"
            onClick={() => onOpen(g.id)}
            onMouseEnter={() => onHover(g.id)}
            onMouseLeave={() => onHover(null)}
            onFocus={() => onHover(g.id)}
            onBlur={() => onHover(null)}
          >
            <span className="part-bulb" aria-hidden="true" />
            <span className="part-text">
              <span className="part-title">{g.title}</span>
              <span className="part-short">{g.short}</span>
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
