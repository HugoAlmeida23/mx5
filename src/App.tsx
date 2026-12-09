import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import confetti from 'canvas-confetti'
import { gifts, extras, allGifts, car, type Gift } from './data/gifts'
import { useReservations } from './lib/useReservations'
import { CarScene } from './components/CarScene'
import { Snow } from './components/Snow'
import { GiftDrawer } from './components/GiftDrawer'
import { PartsList, TopTags } from './components/GiftList'
import { Garland } from './components/Garland'

const prefersReduced = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function christmasLabel(now = new Date()) {
  const y = now.getMonth() === 11 && now.getDate() > 25 ? now.getFullYear() + 1 : now.getFullYear()
  const target = new Date(y, 11, 25, 0, 0, 0)
  if (now.getMonth() === 11 && now.getDate() === 25) return 'Hoje é Natal'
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

const BUDGETS = [50, 100, 300, 1000]

export default function App() {
  const res = useReservations()
  const { isReserved, isMine } = res
  const countdown = useChristmas()

  const [openId, setOpenId] = useState<string | null>(null)
  const [hoverId, setHoverId] = useState<string | null>(null)
  const [spinId, setSpinId] = useState<string | null>(null)
  const [spinning, setSpinning] = useState(false)
  const [lit, setLit] = useState(false)
  const [party, setParty] = useState(false)
  const [busy, setBusy] = useState(false)
  const [budget, setBudget] = useState<number | null>(null)
  const [hideTaken, setHideTaken] = useState(false)
  const [toast, setToast] = useState<string | null>(null)
  const sceneRef = useRef<HTMLDivElement>(null)
  const toastTimer = useRef<number | undefined>(undefined)

  const say = useCallback((msg: string) => {
    setToast(msg)
    window.clearTimeout(toastTimer.current)
    toastTimer.current = window.setTimeout(() => setToast(null), 3600)
  }, [])

  // Entrada: o carro chega e as luzes acendem uma a uma.
  useEffect(() => {
    const t = window.setTimeout(() => setLit(true), prefersReduced() ? 0 : 1500)
    return () => window.clearTimeout(t)
  }, [])

  // Easter egg: escreve "miata" em qualquer sítio da página.
  useEffect(() => {
    let buffer = ''
    const onKey = (e: KeyboardEvent) => {
      if (e.key.length !== 1) return
      buffer = (buffer + e.key.toLowerCase()).slice(-5)
      if (buffer === 'miata') {
        setParty(true)
        say('Miata is always the answer.')
        window.setTimeout(() => setParty(false), 4000)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [say])

  const top = useMemo(() => gifts.filter((g) => g.top).sort((a, b) => (a.top ?? 0) - (b.top ?? 0)), [])
  const rest = useMemo(
    () =>
      gifts
        .filter((g) => !g.top)
        .filter((g) => !hideTaken || !isReserved(g.id))
        .sort((a, b) => a.priceMin - b.priceMin),
    [hideTaken, isReserved],
  )

  const takenCount = allGifts.filter((g) => isReserved(g.id)).length
  const open = allGifts.find((g) => g.id === openId) ?? null

  const spin = () => {
    if (spinning) return
    const pool = gifts
      .filter((g) => !isReserved(g.id) && (budget === null || g.priceMin <= budget))
      .sort((a, b) => a.spot!.x - b.spot!.x)
    if (!pool.length) {
      say(budget === null ? 'Já está tudo reservado. Obrigado!' : 'Não há prendas livres neste orçamento. Sobe o valor.')
      return
    }
    const pick = Math.floor(Math.random() * pool.length)
    if (prefersReduced()) {
      setOpenId(pool[pick].id)
      return
    }
    sceneRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
    setSpinning(true)
    const steps = pool.length + pick + (pool.length < 4 ? 6 : 0)
    let i = 0
    let delay = 55
    const step = () => {
      setSpinId(pool[i % pool.length].id)
      if (i >= steps) {
        window.setTimeout(() => {
          setSpinning(false)
          setOpenId(pool[pick].id)
          setSpinId(null)
        }, 650)
        return
      }
      i++
      delay = Math.min(delay * 1.12, 270)
      window.setTimeout(step, delay)
    }
    window.setTimeout(step, 350)
  }

  const reserve = async (id: string) => {
    setBusy(true)
    const ok = await res.reserve(id)
    setBusy(false)
    if (!ok) return
    const g = allGifts.find((x) => x.id === id) as Gift
    if (!prefersReduced()) {
      confetti({
        particleCount: 110,
        spread: 75,
        startVelocity: 38,
        origin: { x: 0.72, y: 0.7 },
        colors: [g.bulb, '#ffc35a', '#fff4e0', '#c81d3a'],
        disableForReducedMotion: true,
      })
    }
    say('Reservado. O Hugo não vai saber quem foi.')
  }

  const cancel = async (id: string) => {
    setBusy(true)
    const ok = await res.cancel(id)
    setBusy(false)
    if (ok) say('Reserva cancelada. A prenda voltou a ficar livre.')
  }

  const closeDrawer = useCallback(() => {
    setOpenId(null)
    res.clearError()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const share = async () => {
    const url = window.location.href.split('#')[0]
    const text = 'A lista de Natal do MX-5 do Hugo. Escolhe uma prenda e reserva-a para ninguém repetir:'
    if (navigator.share) {
      try {
        await navigator.share({ title: 'Lista de Natal do MX-5', text, url })
        return
      } catch {
        return
      }
    }
    try {
      await navigator.clipboard.writeText(url)
      say('Link copiado.')
    } catch {
      say(url)
    }
  }

  const whatsapp = `https://wa.me/?text=${encodeURIComponent(
    'A lista de Natal do MX-5 do Hugo 🎄 Escolhe uma prenda e reserva-a para ninguém repetir: ' +
      (typeof window !== 'undefined' ? window.location.href.split('#')[0] : ''),
  )}`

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
          Lista de Natal do Hugo
        </span>
        <button className="btn btn-small" onClick={share}>
          Partilhar
        </button>
      </header>

      <main>
        <section className="hero">
          <Snow />
          <div className="hero-copy">
            <p className="countdown">{countdown}</p>
            <h1>
              O que o <span className="nowrap">MX-5</span> quer no sapatinho
            </h1>
            <p className="lede">
              Cada luz no carro é uma prenda. Toca numa para ver o que é e reserva-a, para ninguém oferecer a mesma
              coisa.
            </p>
          </div>

          <div className="scene-wrap" ref={sceneRef}>
            <CarScene
              gifts={gifts}
              isReserved={isReserved}
              isMine={isMine}
              highlight={spinId ?? hoverId}
              lit={lit}
              party={party}
              onSelect={(id) => !spinning && setOpenId(id)}
            />
          </div>

          <div className="hero-actions">
            <button className="btn btn-primary" onClick={spin} disabled={spinning}>
              {spinning ? 'A escolher…' : 'Escolhe uma prenda por mim'}
            </button>
            <a className="btn btn-ghost" href="#lista">
              Ver a lista toda
            </a>
            <div className="progress" aria-live="polite">
              <span className="progress-bulbs" aria-hidden="true">
                {allGifts.map((g) => (
                  <i key={g.id} style={{ ['--c' as string]: g.bulb }} className={isReserved(g.id) ? 'off' : ''} />
                ))}
              </span>
              <span>
                {res.mode === 'loading'
                  ? 'A ver o que já foi reservado…'
                  : takenCount === 0
                    ? `${allGifts.length} prendas, nenhuma reservada ainda`
                    : takenCount === allGifts.length
                      ? 'Está tudo reservado. Obrigado!'
                      : `${takenCount} de ${allGifts.length} prendas já têm dono`}
              </span>
            </div>
          </div>
        </section>

        <section className="block" id="lista">
          <div className="block-head">
            <h2>Os três que mais quero</h2>
            <p>Por ordem. Se só fores dar uma coisa, começa por aqui.</p>
          </div>
          <TopTags
            gifts={top}
            isReserved={isReserved}
            isMine={isMine}
            budget={budget}
            onOpen={setOpenId}
            onHover={setHoverId}
          />
        </section>

        <section className="block">
          <div className="block-head">
            <h2>O resto da lista</h2>
            <p>Do mais barato para o mais caro.</p>
          </div>

          <div className="controls">
            <fieldset className="budget">
              <legend>Quanto queres gastar?</legend>
              <div className="chips">
                <button className={`chip${budget === null ? ' is-on' : ''}`} aria-pressed={budget === null} onClick={() => setBudget(null)}>
                  Qualquer valor
                </button>
                {BUDGETS.map((b) => (
                  <button
                    key={b}
                    className={`chip${budget === b ? ' is-on' : ''}`}
                    aria-pressed={budget === b}
                    onClick={() => setBudget(b)}
                  >
                    Até {b.toLocaleString('pt-PT')} €
                  </button>
                ))}
              </div>
            </fieldset>
            <label className="toggle">
              <input type="checkbox" checked={hideTaken} onChange={(e) => setHideTaken(e.target.checked)} />
              <span>Esconder as que já têm dono</span>
            </label>
          </div>

          <PartsList
            gifts={rest}
            isReserved={isReserved}
            isMine={isMine}
            budget={budget}
            onOpen={setOpenId}
            onHover={setHoverId}
          />
        </section>

        <section className="block outside">
          <div className="block-head">
            <h2>Fora da garagem</h2>
            <p>Nem tudo tem de ser para o carro.</p>
          </div>
          <Garland
            gifts={extras}
            isReserved={isReserved}
            isMine={isMine}
            budget={budget}
            onOpen={setOpenId}
          />
        </section>

        <section className="block shop">
          <div className="block-head">
            <h2>Para quem vai à loja</h2>
            <p>Mostra isto ao vendedor e ele sabe que peças servem.</p>
          </div>
          <dl className="facts">
            {car.facts.map((f) => (
              <div key={f.k}>
                <dt>{f.k}</dt>
                <dd>{f.v}</dd>
              </div>
            ))}
          </dl>
          <p className="shop-note">
            Na dúvida, pede peças para <strong>Mazda MX-5 NC (2005–2015)</strong>. Se mesmo assim não tiveres a
            certeza, um vale da loja também é ótimo.
          </p>
        </section>

        <section className="block send">
          <h2>Manda à família</h2>
          <p>Quanto mais gente usar a lista, menos prendas repetidas.</p>
          <div className="send-actions">
            <a className="btn btn-primary" href={whatsapp} target="_blank" rel="noreferrer">
              Enviar no WhatsApp
            </a>
            <button className="btn btn-ghost" onClick={share}>
              Copiar link
            </button>
          </div>
        </section>
      </main>

      <footer className="foot">
        <p>Feito pelo Hugo, para um MX-5 que dorme à chuva. Bom Natal.</p>
        {res.mode === 'local' && (
          <p className="foot-note">As reservas estão a ser guardadas só neste dispositivo.</p>
        )}
      </footer>

      <GiftDrawer
        gift={open}
        reserved={open ? isReserved(open.id) : false}
        mine={open ? isMine(open.id) : false}
        busy={busy}
        error={res.error}
        onClose={closeDrawer}
        onReserve={reserve}
        onCancel={cancel}
      />

      <div className={`toast${toast ? ' is-on' : ''}`} role="status" aria-live="polite">
        {toast}
      </div>
    </>
  )
}
