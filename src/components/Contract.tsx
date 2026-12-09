import { useState, type MouseEvent } from 'react'
import confetti from 'canvas-confetti'
import { burst, burstFrom } from '../lib/fx'

interface Props {
  say: (msg: string) => void
}

type CanId = 'monster' | 'cola'

function Can({ kind }: { kind: CanId }) {
  const body = kind === 'monster' ? '#f4f4f2' : '#d6182e'
  const band = kind === 'monster' ? '#cfd3d6' : '#f4f4f2'
  const label = kind === 'monster' ? 'energética' : 'cola'
  return (
    <svg viewBox="0 0 60 110" aria-hidden="true">
      <rect x="6" y="8" width="48" height="96" rx="10" fill={body} />
      <rect x="10" y="4" width="40" height="8" rx="4" fill="#b9bcc0" />
      <rect x="6" y="44" width="48" height="20" fill={band} />
      <text x="30" y="58" textAnchor="middle" fontSize="9" fontWeight="700" fill={kind === 'monster' ? '#6a6d70' : '#d6182e'}>
        {label}
      </text>
      <rect x="12" y="14" width="6" height="80" rx="3" fill="#fff" opacity=".35" />
    </svg>
  )
}

export function Contract({ say }: Props) {
  const [gone, setGone] = useState<Record<CanId, boolean>>({ monster: false, cola: false })
  const [brush, setBrush] = useState(false)
  const [stamped, setStamped] = useState(false)

  const crush = (id: CanId, e: MouseEvent<HTMLButtonElement>) => {
    if (gone[id]) return
    burstFrom(e.currentTarget, id === 'monster' ? ['🚫', '🦷', '✨'] : ['🚫', '🦷', '💗'], 10)
    setGone((g) => ({ ...g, [id]: true }))
    say(id === 'monster' ? 'Monster confiscado pela Dra. Kika 🦷' : 'Adeus, Cola. Os dentes agradecem ✨')
  }

  const allCans = gone.monster && gone.cola
  const ready = allCans && brush

  const stamp = (e: MouseEvent<HTMLButtonElement>) => {
    if (!ready || stamped) return
    setStamped(true)
    const r = e.currentTarget.getBoundingClientRect()
    burst(r.left + r.width / 2, r.top, ['🦷', '💗', '🎀', '✨'], 18)
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      confetti({ particleCount: 120, spread: 90, origin: { y: 0.6 }, colors: ['#ff8fbf', '#ffd1e3', '#ffffff', '#e0609a'] })
    }
    say('Consulta concluída. Próxima revisão: no Natal 🎄')
  }

  return (
    <div className="contract-wrap">
      <div className="cans" aria-label="Latas para confiscar">
        <p className="cans-hint">{allCans ? 'Latas confiscadas! 🎉' : 'Toca nas latas para as confiscares:'}</p>
        <div className="cans-row">
          {(['monster', 'cola'] as CanId[]).map((id) => (
            <button
              key={id}
              className={`can${gone[id] ? ' is-gone' : ''}`}
              onClick={(e) => crush(id, e)}
              disabled={gone[id]}
              aria-label={id === 'monster' ? 'Confiscar o Monster' : 'Confiscar a Cola'}
            >
              <Can kind={id} />
              <span className="can-name">{id === 'monster' ? 'Monster' : 'Cola'}</span>
            </button>
          ))}
          <span className={`bin${allCans ? ' is-full' : ''}`} aria-hidden="true">
            🗑️
          </span>
        </div>
      </div>

      <div className={`contract${stamped ? ' is-stamped' : ''}`}>
        <p className="contract-title">Contrato de bom comportamento dentário</p>
        <p className="contract-lead">Eu, Hugo, comprometo-me a:</p>
        <ul className="contract-list">
          <li className={gone.monster ? 'done' : ''}>beber menos Monster (sim, mesmo o branco)</li>
          <li className={gone.cola ? 'done' : ''}>beber menos Coca-Cola</li>
          <li className={brush ? 'done' : ''}>
            <button
              className="link-btn"
              onClick={(e) => {
                setBrush(true)
                burstFrom(e.currentTarget, ['🪥', '✨'], 8)
              }}
              disabled={brush}
            >
              lavar os dentes antes de dormir, sem desculpas {brush ? '' : '(toca para aceitar)'}
            </button>
          </li>
        </ul>
        <p className="contract-sign">Assinado: Hugo ✍️</p>
        <button className="btn btn-primary stamp-btn" onClick={stamp} disabled={!ready || stamped}>
          {stamped ? 'Carimbado 💗' : ready ? 'Carimbar como Dra. Kika 🦷' : 'Primeiro confisca tudo 😌'}
        </button>
        {stamped && (
          <span className="stamp" aria-hidden="true">
            Aprovado
            <br />
            Dra. Kika 🦷
          </span>
        )}
      </div>
    </div>
  )
}
