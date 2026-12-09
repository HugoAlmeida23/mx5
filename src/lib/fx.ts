// Pequenos efeitos: corações e emojis a saltar de onde se toca.

const reduce = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

function layer() {
  let el = document.getElementById('fx-layer')
  if (!el) {
    el = document.createElement('div')
    el.id = 'fx-layer'
    el.setAttribute('aria-hidden', 'true')
    document.body.appendChild(el)
  }
  return el
}

/** Faz saltar emojis a partir de um ponto do ecrã. */
export function burst(x: number, y: number, emojis: string[] = ['💗'], count = 8) {
  if (reduce()) return
  const host = layer()
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span')
    s.className = 'fx-pop'
    s.textContent = emojis[i % emojis.length]
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.6
    const dist = 50 + Math.random() * 60
    s.style.left = `${x}px`
    s.style.top = `${y}px`
    s.style.setProperty('--dx', `${Math.cos(angle) * dist}px`)
    s.style.setProperty('--dy', `${Math.sin(angle) * dist - 40}px`)
    s.style.setProperty('--r', `${(Math.random() - 0.5) * 80}deg`)
    s.style.fontSize = `${16 + Math.random() * 12}px`
    host.appendChild(s)
    window.setTimeout(() => s.remove(), 1000)
  }
}

/** Burst a partir do centro de um elemento. */
export function burstFrom(el: Element | null, emojis: string[], count = 8) {
  if (!el) return
  const r = el.getBoundingClientRect()
  burst(r.left + r.width / 2, r.top + r.height / 3, emojis, count)
}

/** Corações pequeninos em qualquer toque na página. */
export function installHeartTrail() {
  if (typeof window === 'undefined') return () => {}
  const onDown = (e: PointerEvent) => {
    if (reduce()) return
    const host = layer()
    const n = 3
    for (let i = 0; i < n; i++) {
      const s = document.createElement('span')
      s.className = 'fx-heart'
      s.textContent = ['💗', '🎀', '💕'][i % 3]
      s.style.left = `${e.clientX + (Math.random() - 0.5) * 24}px`
      s.style.top = `${e.clientY}px`
      s.style.animationDelay = `${i * 60}ms`
      host.appendChild(s)
      window.setTimeout(() => s.remove(), 1100)
    }
  }
  window.addEventListener('pointerdown', onDown, { passive: true })
  return () => window.removeEventListener('pointerdown', onDown)
}
