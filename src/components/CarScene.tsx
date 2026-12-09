import { useMemo, useState, type KeyboardEvent } from 'react'
import type { Gift } from '../data/gifts'
import { burst } from '../lib/fx'

interface Props {
  gifts: Gift[]
  /** Prenda em destaque (roleta ou hover na lista) */
  highlight: string | null
  /** Luzes acesas depois da animação de entrada */
  lit: boolean
  party: boolean
  onSelect: (id: string) => void
}

const VB_W = 800
const VB_H = 340
const GROUND = 274

function treeWire(points: { x: number; y: number }[]) {
  // Fio em ziguezague pela árvore, de cima para baixo
  const pts = [...points].sort((a, b) => a.y - b.y)
  if (!pts.length) return ''
  let d = `M ${pts[0].x} ${pts[0].y - 2}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    d += ` Q ${(a.x + b.x) / 2} ${Math.max(a.y, b.y) + 8} ${b.x} ${b.y - 2}`
  }
  return d
}

function wirePath(points: { x: number; y: number }[]) {
  const pts = [{ x: 20, y: 186 }, ...points, { x: 790, y: 196 }]
  let d = `M ${pts[0].x} ${pts[0].y - 2}`
  for (let i = 1; i < pts.length; i++) {
    const a = pts[i - 1]
    const b = pts[i]
    const sag = Math.min(22, Math.abs(b.x - a.x) * 0.25 + 6)
    const cx = (a.x + b.x) / 2
    const cy = Math.max(a.y, b.y) + sag
    d += ` Q ${cx} ${cy} ${b.x} ${b.y - 2}`
  }
  return d
}

function Wheel({ cx }: { cx: number }) {
  return (
    <g transform={`translate(${cx} 222)`}>
      <g className="wheel">
        <circle r="50" fill="#0d0b0a" />
        <circle r="46" fill="none" stroke="#221d1a" strokeWidth="3" />
        <circle r="34" fill="#16120f" />
        <circle r="25" fill="#2c2926" />
        {[0, 1, 2, 3, 4].map((i) => (
          <path key={i} d="M -4 -7 L -7 -32 L 7 -32 L 4 -7 Z" fill="url(#rim)" transform={`rotate(${i * 72})`} />
        ))}
        <circle r="33" fill="none" stroke="url(#rim)" strokeWidth="3.5" />
        <circle r="7" fill="#9a8f86" />
        <circle r="3" fill="#2a2522" />
      </g>
    </g>
  )
}

export function CarScene({ gifts, highlight, lit, party, onSelect }: Props) {
  const [hover, setHover] = useState<string | null>(null)
  const [beep, setBeep] = useState<string | null>(null)
  const [starSpin, setStarSpin] = useState(false)

  const honk = (e: { clientX: number; clientY: number }) => {
    const lines = ['Beep beep! 💕', 'Vrum vrum 🎀', 'Kika, vamos dar uma volta? 🚗', 'O MX-5 diz olá 💗', 'Sem Monster no porta-copos, prometo 🦷']
    setBeep(lines[Math.floor(Math.random() * lines.length)])
    burst(e.clientX, e.clientY, ['💗', '💕', '🎀'], 6)
    window.setTimeout(() => setBeep(null), 1700)
  }
  const twinkle = (e: { clientX: number; clientY: number; stopPropagation: () => void }) => {
    e.stopPropagation()
    setStarSpin(true)
    burst(e.clientX, e.clientY, ['✨', '⭐', '💖'], 10)
    window.setTimeout(() => setStarSpin(false), 900)
  }
  const sorted = useMemo(() => [...gifts].sort((a, b) => a.spot.x - b.spot.x), [gifts])
  const wire = useMemo(() => wirePath(sorted.filter((g) => !g.tree).map((g) => g.spot)), [sorted])
  const tWire = useMemo(() => treeWire(sorted.filter((g) => g.tree).map((g) => g.spot)), [sorted])
  const shown = sorted.find((g) => g.id === (hover ?? highlight))

  const onKey = (e: KeyboardEvent, id: string) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault()
      onSelect(id)
    }
  }

  return (
    <div className={`scene${lit ? ' is-lit' : ''}${party ? ' is-party' : ''}${beep ? ' is-beep' : ''}`}>
      <svg viewBox={`0 0 ${VB_W} ${VB_H}`} role="group" aria-label="O MX-5 e o pinheiro, com uma luz de Natal por cada prenda">
        <defs>
          <linearGradient id="paint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#5a2438" />
            <stop offset="0.12" stopColor="#2c121f" />
            <stop offset="0.5" stopColor="#170a12" />
            <stop offset="1" stopColor="#080407" />
          </linearGradient>
          <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#9fc4e8" stopOpacity="0.55" />
            <stop offset="1" stopColor="#2a3a4a" stopOpacity="0.2" />
          </linearGradient>
          <linearGradient id="rim" x1="0" y1="-1" x2="0" y2="1">
            <stop offset="0" stopColor="#d9d2c8" />
            <stop offset="1" stopColor="#7d746b" />
          </linearGradient>
          <linearGradient id="beam" x1="1" y1="0" x2="0" y2="0">
            <stop offset="0" stopColor="#ffe9b8" stopOpacity="0.4" />
            <stop offset="1" stopColor="#ffe9b8" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="fade" x1="0" y1={GROUND} x2="0" y2={VB_H} gradientUnits="userSpaceOnUse">
            <stop offset="0" stopColor="#fff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
          <mask id="reflect">
            <rect x="0" y={GROUND} width={VB_W} height={VB_H - GROUND} fill="url(#fade)" />
          </mask>
          <filter id="glow" x="-200%" y="-200%" width="500%" height="500%">
            <feGaussianBlur stdDeviation="5" />
          </filter>
          <pattern id="mica" width="41" height="33" patternUnits="userSpaceOnUse">
            <circle cx="4.6" cy="4.3" r="0.48" fill="#ff8fab" />
            <circle cx="9.3" cy="21.1" r="0.53" fill="#ff8fab" />
            <circle cx="8.7" cy="12.9" r="0.55" fill="#ff8fab" />
            <circle cx="24.9" cy="6.6" r="0.42" fill="#ff4f7b" />
            <circle cx="3.9" cy="32.5" r="0.39" fill="#ff8fab" />
            <circle cx="7.2" cy="30.8" r="0.46" fill="#c22a55" />
            <circle cx="25.1" cy="30.3" r="0.43" fill="#ff8fab" />
            <circle cx="0.5" cy="25.4" r="0.49" fill="#c22a55" />
            <circle cx="3.2" cy="17.6" r="0.57" fill="#ff4f7b" />
            <circle cx="23.6" cy="29.2" r="0.36" fill="#ff4f7b" />
            <circle cx="1.3" cy="25.2" r="0.54" fill="#c22a55" />
            <circle cx="6.5" cy="26.3" r="0.55" fill="#ffb3c4" />
            <circle cx="36.0" cy="21.9" r="0.35" fill="#ff8fab" />
            <circle cx="12.7" cy="19.4" r="0.52" fill="#ffb3c4" />
          </pattern>
          <clipPath id="bodyclip">
            <use href="#body-shape" />
          </clipPath>
          <filter id="beamblur" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="9" />
          </filter>
          <filter id="soft" x="-20%" y="-200%" width="140%" height="500%">
            <feGaussianBlur stdDeviation="6" />
          </filter>
        </defs>

        <g className="drive">
          <ellipse cx="410" cy={GROUND} rx="370" ry="9" fill="#000" opacity="0.55" filter="url(#soft)" />

          <g id="car-art" className="car-art" onClick={honk}>
            {/* Pinheiro no lugar do passageiro */}
            <g className="tree">
              <path d="M 488 86 L 442 140 L 534 140 Z" fill="#1f4d39" />
              <path d="M 488 60 L 450 110 L 526 110 Z" fill="#26604a" />
              <path d="M 488 34 L 460 84 L 516 84 Z" fill="#2f7356" />
              <path
                d="M 488 26 l 3 6 l 7 1 l -5 5 l 1 7 l -6 -3 l -6 3 l 1 -7 l -5 -5 l 7 -1 Z"
                className={`star${starSpin ? ' is-spin' : ''}`}
                onClick={twinkle}
              />
            </g>

            {/* Prenda atada à tampa da mala */}
            <g>
              <rect x="598" y="122" width="52" height="29" rx="3" fill="#ff8fbf" />
              <rect x="619" y="122" width="9" height="29" fill="#fff0f6" />
              <path d="M 623 122 C 604 102 598 122 623 122 C 648 102 644 122 623 122 Z" fill="#ffd1e3" stroke="#fff0f6" strokeWidth="2.5" />
              <circle cx="623" cy="121" r="3.5" fill="#fff0f6" />
            </g>

            <path
              className="lightbeam"
              pointerEvents="none"
              d="M 74 172 L -120 120 L -120 250 L 74 186 Z"
              fill="url(#beam)"
              filter="url(#beamblur)"
            />

            {/* Carroçaria */}
            <path
              id="body-shape"
              d="M 58 206 C 56 186 66 172 92 166 L 330 150 C 346 148 360 149 372 151 L 640 149 C 690 149 724 155 738 167 C 746 178 747 197 741 214 L 734 222 L 668 222 A 58 58 0 0 0 552 222 L 248 222 A 58 58 0 0 0 132 222 L 72 222 C 62 220 58 214 58 206 Z"
              fill="url(#paint)"
            />
            <rect x="50" y="140" width="700" height="90" fill="url(#mica)" opacity="0.22" clipPath="url(#bodyclip)" />
            <path d="M 96 168 L 330 153 C 350 151 362 152 374 154 L 640 152 C 688 152 718 157 732 167" fill="none" stroke="#e3809d" strokeOpacity="0.38" strokeWidth="1.6" />
            <path d="M 80 196 C 250 190 520 186 742 192" fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="1.2" />
            <path d="M 300 157 C 303 182 303 204 299 221" fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="1.4" />
            <path d="M 482 155 C 487 178 489 202 487 221" fill="none" stroke="#000" strokeOpacity="0.55" strokeWidth="1.4" />
            <rect x="448" y="166" width="22" height="4" rx="2" fill="#6b4256" />

            {/* Para-brisas e espelho */}
            <path d="M 374 151 L 424 100 L 437 104 L 392 151 Z" fill="url(#glass)" />
            <path d="M 371 152 L 424 98" stroke="#2a1520" strokeWidth="5" strokeLinecap="round" />
            <path d="M 382 148 L 398 135 L 413 137 L 406 150 Z" fill="#24101a" />
            <g className="mirror-bow" transform="translate(392 132) scale(.42)">
              <path d="M32 20 C18 2 2 6 6 20 C2 34 18 38 32 20 Z" fill="#ff8fbf" />
              <path d="M32 20 C46 2 62 6 58 20 C62 34 46 38 32 20 Z" fill="#ff8fbf" />
              <path d="M28 22 L20 39 L26 36 L29 40 L31 23 Z" fill="#e0609a" />
              <path d="M36 22 L44 39 L38 36 L35 40 L33 23 Z" fill="#e0609a" />
              <ellipse cx="32" cy="20" rx="6" ry="7" fill="#e0609a" />
            </g>
            <ellipse cx="408" cy="140" rx="7" ry="10" fill="none" stroke="#3d2030" strokeWidth="3" transform="rotate(25 408 140)" />

            {/* Faróis e farolins */}
            <path className="headlight" d="M 66 182 C 84 170 116 164 146 165 C 128 176 98 184 66 182 Z" />
            <path d="M 92 196 L 110 195" stroke="#ffb547" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />
            <path className="taillight" d="M 728 166 C 736 170 740 178 741 186 L 731 184 C 730 177 729 171 728 166 Z" />

            <Wheel cx={190} />
            <Wheel cx={610} />
          </g>

          <use href="#car-art" transform={`translate(0 ${GROUND * 2}) scale(1 -1)`} mask="url(#reflect)" aria-hidden="true" pointerEvents="none" />

          {/* Fio das luzes */}
          <path d={wire} fill="none" stroke="#0a0806" strokeWidth="2.4" />
          <path d={wire} fill="none" stroke="#5c4a3c" strokeWidth="0.8" />
          <path d={tWire} fill="none" stroke="#0e1f17" strokeWidth="1.8" />

          {sorted.map((g, i) => {
            const active = (hover ?? highlight) === g.id
            const cls = active ? 'bulb is-active' : 'bulb'
            return (
              <g
                key={g.id}
                className={cls}
                transform={`translate(${g.spot.x} ${g.spot.y})`}
                style={{ ['--c' as string]: g.bulb, ['--i' as string]: i }}
                role="button"
                tabIndex={0}
                aria-label={g.title}
                onClick={() => onSelect(g.id)}
                onKeyDown={(e) => onKey(e, g.id)}
                onMouseEnter={() => setHover(g.id)}
                onMouseLeave={() => setHover(null)}
                onFocus={() => setHover(g.id)}
                onBlur={() => setHover(null)}
              >
                <circle className="hit" cy="10" r="19" />
                <g className="bulb-body">
                  <circle className="halo" cy="12" r="13" filter="url(#glow)" />
                  <rect x="-3.2" y="-2" width="6.4" height="6" rx="1.2" fill="#2a2420" />
                  <path className="glass" d="M 0 3.5 C 6.5 4.5 7.5 12.5 0 21 C -7.5 12.5 -6.5 4.5 0 3.5 Z" />
                  <path d="M -2.2 7.5 C -3.4 10 -3.2 12.5 -2 14.5" stroke="#fff" strokeOpacity="0.55" strokeWidth="1.2" fill="none" strokeLinecap="round" />
                </g>
              </g>
            )
          })}
        </g>
      </svg>

      {beep && (
        <div className="scene-beep" role="status">
          {beep}
        </div>
      )}

      {shown && (
        <div
          className="scene-tip"
          style={{ left: `${(shown.spot.x / VB_W) * 100}%`, top: `${(shown.spot.y / VB_H) * 100}%` }}
          aria-hidden="true"
        >
          <strong>{shown.title}</strong>
          <span>{shown.priceLabel}</span>
        </div>
      )}
    </div>
  )
}
