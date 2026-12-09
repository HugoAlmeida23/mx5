import type { Gift } from '../data/gifts'
import { burstFrom } from '../lib/fx'
import { Bow } from './GiftList'

interface Props {
  gifts: Gift[]
  onOpen: (id: string) => void
}

const TILTS = [2.4, -1.6, 1.1, -2.2, 1.8, -1.2]

/** Etiquetas penduradas numa fita cor-de-rosa. A altura de cada uma segue a curva da fita. */
export function Garland({ gifts, onOpen }: Props) {
  const n = gifts.length
  return (
    <div className="garland">
      <svg className="garland-wire" viewBox="0 0 100 70" preserveAspectRatio="none" aria-hidden="true">
        <path d="M 0 10 Q 50 110 100 10" fill="none" stroke="#ff8fbf" strokeWidth="5" vectorEffect="non-scaling-stroke" />
        <path d="M 0 10 Q 50 110 100 10" fill="none" stroke="#fff" strokeOpacity=".5" strokeWidth="1" strokeDasharray="1 7" vectorEffect="non-scaling-stroke" />
      </svg>
      <ul className="garland-tags" style={{ ['--n' as string]: n }}>
        {gifts.map((g, i) => {
          const t = (i + 0.5) / n
          const y = 10 + 100 * t * (1 - t)
          return (
            <li
              key={g.id}
              className={`tag tag-small fx-${g.fx}`}
              style={{
                ['--c' as string]: g.bulb,
                ['--tilt' as string]: `${TILTS[i % TILTS.length]}deg`,
                ['--y' as string]: `${y}px`,
              }}
            >
              <span className="quip" aria-hidden="true">
                {g.quip}
              </span>
              <button
                className="tag-btn"
                onClick={(e) => {
                  burstFrom(e.currentTarget, [g.emoji, '💗', '🎀'], 10)
                  window.setTimeout(() => onOpen(g.id), 180)
                }}
              >
                <span className="tag-face tag-front">
                  <Bow className="tag-bow" />
                  <span className="tag-title">{g.title}</span>
                  <span className="tag-short">{g.short}</span>
                  <span className="tag-foot">
                    <span className="tag-price">{g.priceLabel}</span>
                    {g.fx === 'charge' && (
                      <span className="battery" aria-hidden="true">
                        <i />
                      </span>
                    )}
                  </span>
                </span>
              </button>
            </li>
          )
        })}
      </ul>
    </div>
  )
}
