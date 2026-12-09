import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { allGifts, dreams, forCar, forMe } from './data/gifts'
import { CarScene } from './components/CarScene'
import { Snow } from './components/Snow'
import { GiftDrawer } from './components/GiftDrawer'
import { PartsList, TopTags } from './components/GiftList'
import { Garland } from './components/Garland'
import { Contract } from './components/Contract'
import { burst, burstFrom, installHeartTrail } from './lib/fx'

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function christmasLabel(now = new Date()) {
  const y = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear()
  const target = new Date(y, 11, 25, 0, 0, 0)
  if (now.getMonth() === 11 && now.getDate() === 25) return 'Feliz Natal, Kika!'
  const ms = target.getTime() - now.getTime()
  const days = Math.ceil(ms / 86_400_000)
  if (days <= 1) {
    const hours = Math.max(1, Math.ceil(ms / 3_600_000))
    return hours === 1 ? 'Falta menos de uma hora para o Natal' : `Faltam ${hours} horas para o Natal`
  }
  return `Faltam ${days} dias para o Natal`
}

function useChristmas() {
  const [label, setLabel] = useState(() => christmasLabel())
  useEffect(() => {
    const t = window.setInterval(() => setLabel(christmasLabel()), 60_000)
    return () => window.clearInterval(t)
  }, [])
  return label
}

export default function App() {
  const countdown = useChristmas()

  const [openId, setOpenId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [spinId, setSpinId] = useState<string | null>(null)
  const [spinning, setSpinning] = useState(false)
  const [lit, setLit] = useState(false)
  const [party, setParty] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const say = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3600)
  }, [])

  useEffect(() => installHeartTrail(), [])

  const cute = [
    'Psst… a dentista mais gira do mundo está a ver isto 🦷💗',
    'Tens um sorriso que devia ser caso de estudo 😁',
    'Sim, fiz um site inteiro só para ti 🎀',
    'Prometo lavar os dentes hoje. Juro. 🪥',
    'Rosa é a cor oficial deste site, claro 🌸',
  ]
  const sayCute = () => say(cute[Math.floor(Math.random() * cute.length)])

  const dreamLines = [
    'Calma! É só para saberes 😅',
    'Respira fundo… isto é só sonhar 💸',
    'Não, não precisas de vender um rim 😇',
    'Vê, mas não compres. Por favor 🙈',
  ]

  // Entrada: o carro chega e as luzes acendem uma a uma.
  useEffect(() => {
    const t = window.setTimeout(() => setLit(true), prefersReduced() ? 0 : 1500)
    return () => window.clearTimeout(t)
  }, [])

  // Easter egg: escreve "kika" em qualquer sítio da página.
  useEffect(() => {
    let buffer = ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return
      buffer = (buffer + e.key.toLowerCase()).slice(-5)
      if (buffer.endsWith('kika') || buffer === 'miata') {
        setParty(true)
        say(buffer === 'miata' ? 'Miata is always the answer.' : 'Olha quem escreveu o nome dela 💛')
        if (!prefersReduced()) {
          confetti({ particleCount: 140, spread: 100, origin: { y: 0.4 }, colors: ['#ff5a5f', '#ffc35a', '#fff4e0', '#4cd18f'] })
        }
        window.setTimeout(() => setParty(false), 4000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [say])

  const top = useMemo(() => forMe.filter((g) => g.top).sort((a, b) => (a.top ?? 0) - (b.top ?? 0)), [])
  const moreForMe = useMemo(() => forMe.filter((g) => !g.top), [])
  const car = useMemo(() => [...forCar].sort((a, b) => a.price - b.price), [])
  const dreamList = useMemo(() => [...dreams].sort((a, b) => a.price - b.price), [])

  const open = allGifts.find((g) => g.id === openId) ?? null

  // Só sorteia prendas "a sério" (não os sonhos caros).
  const spin = () => {
    if (spinning) return
    const pool = [...forMe, ...forCar].sort((a, b) => a.spot.x - b.spot.x)
    const pick = Math.floor(Math.random() * pool.length)
    if (prefersReduced()) {
      setOpenId(pool[pick].id)
      return
    }
    sceneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setSpinning(true)
    const steps = pool.length + pick
    let i = 0
    let delay = 55
    const step = () => {
      setSpinId(pool[i % pool.length].id)
      if (i >= steps) {
        window.setTimeout(() => {
          setSpinning(false)
          setOpenId(pool[pick].id)
          setSpinId(null)
          confetti({ particleCount: 90, spread: 70, origin: { y: 0.55 }, colors: [pool[pick].bulb, '#ffc35a', '#fff4e0'] })
        }, 650)
        return
      }
      i++
      delay = Math.min(delay * 1.12, 260)
      window.setTimeout(step, delay)
    }
    window.setTimeout(step, 350)
  }

  return (
    <>
      <a className="skip" href="#lista">
        Saltar para a lista
      </a>

      <header className="bar">
        <span className="brand">
          <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
            <path d="M12 3 L4 14 h5 l-3 5 h12 l-3 -5 h5 Z" fill="#2f7356" />
            <circle cx="12" cy="3.2" r="1.6" fill="#ffc35a" />
          </svg>
          Só para a Kika
        </span>
        <button className="bar-note" onClick={sayCute}>
          {countdown} 🎄
        </button>
      </header>

      <main>
        <section className="hero">
          <Snow />
          <div className="hero-copy">
            <h1
              className="hello"
              onClick={(e) => {
                burst(e.clientX, e.clientY, ['💗', '🎀', '💕', '✨'], 14)
                say('Sim, és tu. A mais fofinha 💗')
              }}
            >
              {'Olá, Kika!'.split('').map((ch, i) => (
                <span key={i} className="hello-ch" style={{ ['--i' as string]: i }}>
                  {ch === ' ' ? '\u00a0' : ch}
                </span>
              ))}
            </h1>
            <button
              className="dra-pill"
              onClick={(e) => {
                burstFrom(e.currentTarget, ['🦷', '✨', '🪥'], 10)
                say('Abre a boca e diz “aaah” 😁')
              }}
            >
              🦷 para a minha dentista preferida
            </button>
            <p className="lede">
              Sei que “o que queres no Natal?” acaba sempre num “sei lá”. Por isso fiz-te um site. 😄
            </p>
            <p className="lede lede-2">
              Cada luz é uma prenda: as da árvore são para mim, as do carro são para o MX-5. Toca numa e tens logo o
              link para comprar.
            </p>
          </div>

          <div className="scene-wrap" ref={sceneRef}>
            <CarScene
              gifts={allGifts}
              highlight={spinId ?? hoverId}
              lit={lit}
              party={party}
              onSelect={(id) => !spinning && setOpenId(id)}
            />
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={spin} disabled={spinning}>
              {spinning ? 'A escolher…' : 'Não sabes qual? Deixa o carro escolher 🎀'}
            </button>
            <a className="btn btn-ghost" href="#lista">
              Ver a lista toda
            </a>
          </div>
        </section>

        <section className="block" id="lista">
          <div className="block-head">
            <h2>As três que eu mais quero</h2>
            <p>Por ordem. Se só escolheres uma, começa pela primeira 😉</p>
          </div>
          <TopTags gifts={top} onOpen={setOpenId} onHover={setHoverId} />
        </section>

        <section className="block outside">
          <div className="block-head">
            <h2>E mais umas coisinhas</h2>
            <p>Também penduradas na árvore.</p>
          </div>
          <Garland gifts={moreForMe} onOpen={setOpenId} />
        </section>

        <section className="block dentist">
          <div className="block-head">
            <h2>Consulta da Dra. Kika</h2>
            <p>Eu sei, eu sei. Monster e Cola. Vamos resolver isto já.</p>
          </div>
          <Contract say={say} />
        </section>

        <section className="block">
          <div className="block-head">
            <h2>Para o MX-5</h2>
            <p>Sim, o carro também tem direito a prendas.</p>
          </div>
          <PartsList gifts={car} onOpen={setOpenId} onHover={setHoverId} />
        </section>

        <section className="block dreams">
          <div className="block-head">
            <h2>A lista dos sonhos (caros)</h2>
            <p>Não é para comprares! É só para teres noção de como o teu namorado é caro. 💸</p>
          </div>
          <PartsList
            gifts={dreamList}
            onOpen={(id) => {
              say(dreamLines[Math.floor(Math.random() * dreamLines.length)])
              setOpenId(id)
            }}
            onHover={setHoverId}
          />
        </section>
      </main>

      <footer className="foot">
        <p>Feito pelo Hugo, só para ti. Bom Natal, Kika. 🎄</p>
        <button
          className="foot-note link-btn"
          onClick={(e) => {
            burstFrom(e.currentTarget, ['🦷', '🚫', '💗'], 10)
            say('Testemunha: a Dra. Kika 🦷 Fica registado.')
          }}
        >
          PS: prometo beber menos Monster. 🦷
        </button>
      </footer>

      <GiftDrawer gift={open} onClose={() => setOpenId(null)} />

      <div className={`toast${toast ? ' is-on' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
