import { useCallback, useEffect, useRef, useState } from 'react'

type Reservas = Record<string, { at: number | null }>
export type Mode = 'loading' | 'shared' | 'local'

const LOCAL_KEY = 'natal-mx5:reservas-locais'
const MINE_KEY = 'natal-mx5:minhas'

function readJSON<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key)
    return raw ? (JSON.parse(raw) as T) : fallback
  } catch {
    return fallback
  }
}

function writeJSON(key: string, value: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    /* modo privado ou storage cheio: segue sem guardar */
  }
}

async function call(method: 'GET' | 'POST' | 'DELETE', payload?: unknown) {
  const res = await fetch('/api/reservas', {
    method,
    headers: payload ? { 'Content-Type': 'application/json' } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  })
  const type = res.headers.get('content-type') || ''
  const data = type.includes('application/json') ? await res.json() : null
  return { status: res.status, data }
}

/**
 * Reservas partilhadas entre toda a família quando a Vercel tem o Upstash
 * ligado; caso contrário ficam guardadas só neste browser.
 */
export function useReservations() {
  const [mode, setMode] = useState<Mode>('loading')
  const [reservas, setReservas] = useState<Reservas>({})
  const [mine, setMine] = useState<Record<string, string>>(() => readJSON(MINE_KEY, {}))
  const [error, setError] = useState<string | null>(null)
  const modeRef = useRef<Mode>('loading')

  const applyMode = (m: Mode) => {
    modeRef.current = m
    setMode(m)
  }

  const refresh = useCallback(async () => {
    try {
      const { status, data } = await call('GET')
      if (status === 200 && data?.configured) {
        setReservas(data.reservas)
        applyMode('shared')
        return
      }
    } catch {
      /* sem API (por exemplo em desenvolvimento) */
    }
    if (modeRef.current !== 'shared') {
      setReservas(readJSON(LOCAL_KEY, {}))
      applyMode('local')
    }
  }, [])

  useEffect(() => {
    refresh()
    const t = window.setInterval(() => {
      if (modeRef.current === 'shared' && document.visibilityState === 'visible') refresh()
    }, 20000)
    const onFocus = () => modeRef.current === 'shared' && refresh()
    window.addEventListener('focus', onFocus)
    return () => {
      window.clearInterval(t)
      window.removeEventListener('focus', onFocus)
    }
  }, [refresh])

  const saveMine = (next: Record<string, string>) => {
    setMine(next)
    writeJSON(MINE_KEY, next)
  }

  const reserve = useCallback(
    async (id: string): Promise<boolean> => {
      setError(null)
      if (modeRef.current === 'local') {
        const next = { ...readJSON<Reservas>(LOCAL_KEY, {}), [id]: { at: Date.now() } }
        writeJSON(LOCAL_KEY, next)
        setReservas(next)
        saveMine({ ...mine, [id]: 'local' })
        return true
      }
      try {
        const { status, data } = await call('POST', { id })
        if (data?.reservas) setReservas(data.reservas)
        if (status === 200 && data?.token) {
          saveMine({ ...mine, [id]: data.token })
          return true
        }
        setError(data?.error || 'Não foi possível reservar. Tenta outra vez.')
      } catch {
        setError('Sem ligação à internet. Tenta outra vez daqui a pouco.')
      }
      return false
    },
    [mine],
  )

  const cancel = useCallback(
    async (id: string): Promise<boolean> => {
      setError(null)
      const { [id]: secret, ...rest } = mine
      if (modeRef.current === 'local') {
        const { [id]: _gone, ...left } = readJSON<Reservas>(LOCAL_KEY, {})
        void _gone
        writeJSON(LOCAL_KEY, left)
        setReservas(left)
        saveMine(rest)
        return true
      }
      try {
        const { status, data } = await call('DELETE', { id, token: secret })
        if (data?.reservas) setReservas(data.reservas)
        if (status === 200) {
          saveMine(rest)
          return true
        }
        setError(data?.error || 'Não foi possível cancelar. Tenta outra vez.')
      } catch {
        setError('Sem ligação à internet. Tenta outra vez daqui a pouco.')
      }
      return false
    },
    [mine],
  )

  const isReserved = (id: string) => Boolean(reservas[id])
  const isMine = (id: string) => Boolean(reservas[id] && mine[id])

  return { mode, reservas, isReserved, isMine, reserve, cancel, error, clearError: () => setError(null) }
}
