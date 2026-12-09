// Função serverless da Vercel para guardar reservas de prendas.
// Usa Upstash Redis (Vercel Marketplace → Upstash for Redis, plano grátis).
// Sem base de dados configurada, responde 503 e o site passa a guardar
// reservas só no browser de cada pessoa.

import { randomUUID } from 'node:crypto'

const KEY = 'natal-mx5:reservas'
const ID_RE = /^[a-z0-9-]{1,40}$/

const url = process.env.KV_REST_API_URL || process.env.UPSTASH_REDIS_REST_URL
const token = process.env.KV_REST_API_TOKEN || process.env.UPSTASH_REDIS_REST_TOKEN

async function redis(...command) {
  const res = await fetch(url, {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'application/json' },
    body: JSON.stringify(command),
  })
  if (!res.ok) throw new Error(`Upstash respondeu ${res.status}`)
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  return data.result
}

async function readAll() {
  const flat = (await redis('HGETALL', KEY)) || []
  const out = {}
  for (let i = 0; i < flat.length; i += 2) {
    try {
      const { at } = JSON.parse(flat[i + 1])
      out[flat[i]] = { at }
    } catch {
      out[flat[i]] = { at: null }
    }
  }
  return out
}

function body(req) {
  if (req.body && typeof req.body === 'object') return req.body
  try {
    return JSON.parse(req.body || '{}')
  } catch {
    return {}
  }
}

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store')

  if (!url || !token) {
    return res.status(503).json({ configured: false })
  }

  try {
    if (req.method === 'GET') {
      return res.status(200).json({ configured: true, reservas: await readAll() })
    }

    if (req.method === 'POST') {
      const { id } = body(req)
      if (!ID_RE.test(id || '')) return res.status(400).json({ error: 'Prenda inválida.' })
      const secret = randomUUID()
      const ok = await redis('HSETNX', KEY, id, JSON.stringify({ token: secret, at: Date.now() }))
      if (ok !== 1) return res.status(409).json({ error: 'Alguém já reservou esta prenda.', reservas: await readAll() })
      return res.status(200).json({ token: secret, reservas: await readAll() })
    }

    if (req.method === 'DELETE') {
      const { id, token: secret } = body(req)
      if (!ID_RE.test(id || '')) return res.status(400).json({ error: 'Prenda inválida.' })
      const raw = await redis('HGET', KEY, id)
      if (raw) {
        const saved = JSON.parse(raw)
        if (saved.token !== secret) {
          return res.status(403).json({ error: 'Só quem reservou pode cancelar esta reserva.' })
        }
        await redis('HDEL', KEY, id)
      }
      return res.status(200).json({ reservas: await readAll() })
    }

    res.setHeader('Allow', 'GET, POST, DELETE')
    return res.status(405).json({ error: 'Método não suportado.' })
  } catch (err) {
    return res.status(500).json({ error: 'Não foi possível falar com a base de dados.', detail: String(err.message || err) })
  }
}
