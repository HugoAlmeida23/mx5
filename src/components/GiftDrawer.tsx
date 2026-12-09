import { useEffect, useRef } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'motion/react'
import type { Gift } from '../data/gifts'

interface Props {
  gift: Gift | null
  reserved: boolean
  mine: boolean
  busy: boolean
  error: string | null
  onClose: () => void
  onReserve: (id: string) => void
  onCancel: (id: string) => void
}

export function GiftDrawer({ gift, reserved, mine, busy, error, onClose, onReserve, onCancel }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null)
  const panelRef = useRef<HTMLDivElement>(null)
  const reduce = useReducedMotion()

  useEffect(() => {
    if (!gift) return
    const previous = document.activeElement as HTMLElement | null
    closeRef.current?.focus()
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
      if (e.key === 'Tab' && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>('a, button:not([disabled])')
        if (!items.length) return
        const first = items[0]
        const last = items[items.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
      previous?.focus?.()
    }
  }, [gift, onClose])

  return (
    <AnimatePresence>
      {gift && (
        <motion.div
          className="drawer-backdrop"
          key="backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.div
            ref={panelRef}
            className="drawer"
            role="dialog"
            aria-modal="true"
            aria-labelledby="drawer-title"
            style={{ ['--c' as string]: gift.bulb }}
            initial={reduce ? { opacity: 0 } : { x: '6%', y: 0, opacity: 0 }}
            animate={{ x: 0, y: 0, opacity: 1 }}
            exit={reduce ? { opacity: 0 } : { x: '6%', opacity: 0 }}
            transition={{ type: 'spring', stiffness: 380, damping: 34 }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="drawer-head">
              <span className="drawer-bulb" aria-hidden="true" />
              <button ref={closeRef} className="icon-btn" onClick={onClose} aria-label="Fechar">
                <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                </svg>
              </button>
            </div>

            <h2 id="drawer-title">{gift.title}</h2>
            <p className="drawer-price">
              {gift.priceLabel}
              {gift.group && <span className="pill">Prenda de grupo</span>}
            </p>

            <section>
              <h3>Porque quero isto</h3>
              <p>{gift.why}</p>
            </section>

            <section>
              <h3>O que comprar</h3>
              <ul>
                {gift.buy.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
              {gift.tip && <p className="tip">{gift.tip}</p>}
            </section>

            <section>
              <h3>Onde encontrar</h3>
              <div className="links">
                {gift.where.map((w) => (
                  <a key={w.url} href={w.url} target="_blank" rel="noreferrer">
                    {w.label}
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path d="M7 17L17 7M9 7h8v8" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" />
                    </svg>
                  </a>
                ))}
              </div>
            </section>

            <div className="drawer-foot">
              {!reserved && (
                <>
                  <button className="btn btn-primary" disabled={busy} onClick={() => onReserve(gift.id)}>
                    {busy ? 'A reservar…' : gift.group ? 'Vou organizar esta prenda' : 'Vou oferecer isto'}
                  </button>
                  <p className="fine">Fica marcada para mais ninguém a comprar. O Hugo não vê quem reservou.</p>
                </>
              )}
              {reserved && mine && (
                <>
                  <p className="status status-mine">Reservada por ti. Agora é só embrulhar.</p>
                  <button className="btn btn-ghost" disabled={busy} onClick={() => onCancel(gift.id)}>
                    {busy ? 'A cancelar…' : 'Cancelar reserva'}
                  </button>
                </>
              )}
              {reserved && !mine && (
                <p className="status">Alguém já reservou esta prenda. Escolhe outra luz no carro.</p>
              )}
              {error && (
                <p className="error" role="alert">
                  {error}
                </p>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
