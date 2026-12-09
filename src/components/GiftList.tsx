import type { Gift } from '../data/gifts'

interface Common {
  isReserved: (id: string) => boolean
  isMine: (id: string) => boolean
  budget: number | null
  onOpen: (id: string) => void
  onHover: (id: string | null) => void
}

const fits = (g: Gift, budget: number | null) => budget === null || g.priceMin <= budget

function Status({ reserved, mine }: { reserved: boolean; mine: boolean }) {
  if (!reserved) return null
  return <span className={`badge${mine ? ' badge-mine' : ''}`}>{mine ? 'Reservada por ti' : 'Já tem dono'}</span>
}

export function TopTags({ gifts, isReserved, isMine, budget, onOpen, onHover }: Common & { gifts: Gift[] }) {
  return (
    <ol className="tags" aria-label="As três mais desejadas, por ordem">
      {gifts.map((g, i) => {
        const reserved = isReserved(g.id)
        return (
          <li
            key={g.id}
            className={`tag${reserved ? ' is-taken' : ''}${fits(g, budget) ? '' : ' is-over'}`}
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
                <Status reserved={reserved} mine={isMine(g.id)} />
              </span>
            </button>
          </li>
        )
      })}
    </ol>
  )
}

export function PartsList({
  gifts,
  isReserved,
  isMine,
  budget,
  onOpen,
  onHover,
}: Common & { gifts: Gift[] }) {
  if (!gifts.length) {
    return <p className="empty">Nada neste orçamento. Sobe o valor ou mostra as que já têm dono.</p>
  }
  return (
    <ul className="parts">
      {gifts.map((g) => {
        const reserved = isReserved(g.id)
        return (
          <li
            key={g.id}
            className={`part${reserved ? ' is-taken' : ''}${fits(g, budget) ? '' : ' is-over'}`}
            style={{ ['--c' as string]: g.bulb }}
          >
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
                <span className="part-title">
                  {g.title}
                  {g.group && <span className="pill">Prenda de grupo</span>}
                </span>
                <span className="part-short">{g.short}</span>
              </span>
              <span className="part-side">
                <span className="part-price">{g.priceLabel}</span>
                <Status reserved={reserved} mine={isMine(g.id)} />
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
