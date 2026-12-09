import { useEffect, useRef } from 'react'

/** Neve leve atrás do carro. O rato funciona como vento. Desliga com "reduzir movimento". */
export function Snow() {
  const ref = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)')

    let w = 0
    let h = 0
    let wind = 0
    let targetWind = 0
    let raf = 0
    const dpr = Math.min(window.devicePixelRatio || 1, 2)

    type Flake = { x: number; y: number; r: number; s: number; d: number; o: number; h: boolean }
    let flakes: Flake[] = []

    const resize = () => {
      const rect = canvas.getBoundingClientRect()
      w = rect.width
      h = rect.height
      canvas.width = Math.round(w * dpr)
      canvas.height = Math.round(h * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      const count = Math.round(Math.min(140, (w * h) / 9000))
      flakes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        r: 0.6 + Math.random() * 2.2,
        s: 0.25 + Math.random() * 0.8,
        d: Math.random() * Math.PI * 2,
        o: 0.35 + Math.random() * 0.55,
        h: Math.random() < 0.22,
      }))
    }

    const dot = (f: Flake) => {
      ctx.beginPath()
      if (f.h) {
        const k = f.r * 2.2
        ctx.fillStyle = '#ff9cc8'
        ctx.moveTo(f.x, f.y + k * 0.35)
        ctx.bezierCurveTo(f.x - k, f.y - k * 0.4, f.x - k * 0.4, f.y - k, f.x, f.y - k * 0.35)
        ctx.bezierCurveTo(f.x + k * 0.4, f.y - k, f.x + k, f.y - k * 0.4, f.x, f.y + k * 0.35)
      } else {
        ctx.fillStyle = '#f3f6fa'
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
      }
      ctx.fill()
    }

    const drawStill = () => {
      ctx.clearRect(0, 0, w, h)
      for (const f of flakes) {
        ctx.globalAlpha = f.o * 0.7
        dot(f)
      }
    }

    const tick = () => {
      wind += (targetWind - wind) * 0.03
      ctx.clearRect(0, 0, w, h)
      ctx.fillStyle = '#f3f6fa'
      for (const f of flakes) {
        f.d += 0.01
        f.y += f.s * (0.6 + f.r * 0.35)
        f.x += Math.sin(f.d) * 0.3 + wind * (f.r / 2)
        if (f.y > h + 4) {
          f.y = -4
          f.x = Math.random() * w
        }
        if (f.x > w + 4) f.x = -4
        if (f.x < -4) f.x = w + 4
        ctx.globalAlpha = f.o
        dot(f)
      }
      raf = requestAnimationFrame(tick)
    }

    const onMove = (e: PointerEvent) => {
      targetWind = ((e.clientX / window.innerWidth) - 0.5) * 2.4
    }

    const start = () => {
      cancelAnimationFrame(raf)
      ctx.fillStyle = '#f3f6fa'
      if (reduce.matches) drawStill()
      else raf = requestAnimationFrame(tick)
    }

    resize()
    start()
    const ro = new ResizeObserver(() => {
      resize()
      start()
    })
    ro.observe(canvas)
    window.addEventListener('pointermove', onMove, { passive: true })
    reduce.addEventListener('change', start)
    const onVis = () => (document.hidden ? cancelAnimationFrame(raf) : start())
    document.addEventListener('visibilitychange', onVis)

    return () => {
      cancelAnimationFrame(raf)
      ro.disconnect()
      window.removeEventListener('pointermove', onMove)
      reduce.removeEventListener('change', start)
      document.removeEventListener('visibilitychange', onVis)
    }
  }, [])

  return <canvas ref={ref} className="snow" aria-hidden="true" />
}
