import type { Gift } from '../data/gifts'

interface Props {
  gifts: Gift[]
  isReserved: (id: string) => boolean
  isMine: (id: string) => boolean
  budget: number | null
  onOpen: (id: string) => void
}

const TILTS = [2.4, -1.6, 1.1, -2.2, 1.8, -1.2]

/** Etiquetas penduradas numa grinalda. A altura de cada uma segue a curva do fio. */
export function Garland({ gifts, isReserved, isMine, budget, onOpen }: Props) {
  const n = gifts.length
  return (
    <div className="garland">
      <svg className="garland-wire" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0 10 Q 50 110 100 10" fill="none" stroke="#2b5e47" strokeWidth="3.5" vectorEffect="non-scaling-stroke" />
        <path d="M 0 10 Q 50 110 100 10" fill="none" stroke="#3f8a67" strokeWidth="1" strokeDasharray="2 5" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="garland-tags" style={{ ['--n' as string]: n }}>
        {gifts.map((g, i) => {
          const t = (i + 0.5) / n
          const y = 10 + 100 * t * (1 - t)
          const reserved = isReserved(g.id)
          const mine = isMine(g.id)
          const over = budget !== null && g.priceMin > budget
          return (
            <li
              key={g.id}
              className={`tag tag-small${reserved ? ' is-taken' : ''}${over ? ' is-over' : ''}`}
              style={{
                ['--c' as string]: g.bulb,
                ['--tilt' as string]: `${TILTS[i % TILTS.length]}deg`,
                ['--y' as string]: `${y}px`,
              }}
            >
              <button className="tag-btn" onClick={() => onOpen(g.id)}>
                <span className="tag-hole" aria-hidden="true" />
                <span className="tag-title">{g.title}</span>
                <span className="tag-short">{g.short}</span>
                <span className="tag-foot">
                  <span className="tag-price">{g.priceLabel}</span>
                  {reserved && <span className={`badge${mine ? ' badge-mine' : ''}`}>{mine ? 'Reservada por ti' : 'Já tem dono'}</span>}
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
