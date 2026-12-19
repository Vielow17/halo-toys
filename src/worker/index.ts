import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'

import type { BillItem, BillOrder } from '../app/lib/bill'
import {
  AGENTMAIL_WEBHOOK_MAX_BYTES,
  processAgentMailWebhook,
  sendOrderBill,
  type AgentMailEnv,
  type ResendEnv,
} from './agentmail'

// The Worker in front of the storefront. The catalogue is static data shipped
// with the app; this handles the parts a storefront needs a server for.
type Env = AgentMailEnv & ResendEnv & { ASSETS: Fetcher }

const app = new Hono<{ Bindings: Env }>()

// Trang tĩnh trên GitHub Pages gọi API này từ tên miền vielow17.github.io.
const ALLOWED_ORIGINS = new Set(['https://vielow17.github.io'])
app.use('/api/*', async (c, next) => {
  const origin = c.req.header('origin')
  if (origin && ALLOWED_ORIGINS.has(origin)) {
    c.header('Access-Control-Allow-Origin', origin)
    c.header('Vary', 'Origin')
    c.header('Access-Control-Allow-Methods', 'GET, POST, OPTIONS')
    c.header('Access-Control-Allow-Headers', 'Content-Type')
  }
  if (c.req.method === 'OPTIONS') return c.body(null, 204)
  await next()
})

const formLimit = bodyLimit({ maxSize: 16 * 1024, onError: (c) => c.json({ error: 'Yêu cầu quá lớn.' }, 413) })
app.use('/api/orders', formLimit)
app.use('/api/newsletter', formLimit)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value)
const isMoney = (value: unknown): value is number =>
  typeof value === 'number' && Number.isFinite(value) && value >= 0 && value <= 1_000_000_000
const cleanText = (value: unknown, max: number, singleLine = false): string | null => {
  if (typeof value !== 'string') return null
  const text = singleLine ? value.replace(/\s+/g, ' ').trim() : value.trim()
  return text.length <= max ? text : null
}

function parseOrder(input: unknown): { order: BillOrder } | { error: string } {
  if (!isRecord(input)) return { error: 'Vui lòng kiểm tra lại thông tin đơn hàng.' }
  const email = typeof input.email === 'string' ? input.email.trim() : ''
  if (email.length > 254 || !EMAIL_RE.test(email)) return { error: 'Vui lòng nhập địa chỉ email hợp lệ.' }

  const name = cleanText(input.name, 200, true)
  const phone = cleanText(input.phone, 50, true)
  const address = cleanText(input.address, 500)
  if (!name || !phone || !address) return { error: 'Vui lòng nhập đầy đủ họ tên, số điện thoại và địa chỉ.' }

  let note: string | undefined
  if (input.note !== undefined && input.note !== null) {
    const cleanNote = cleanText(input.note, 2000)
    if (cleanNote === null) return { error: 'Ghi chú quá dài.' }
    note = cleanNote
  }

  if (!Array.isArray(input.items) || !input.items.length || input.items.length > 100) {
    return { error: 'Giỏ hàng cần từ 1 đến 100 sản phẩm.' }
  }
  const items: BillItem[] = []
  for (const raw of input.items) {
    if (!isRecord(raw)) return { error: 'Vui lòng kiểm tra lại sản phẩm trong giỏ.' }
    const itemName = cleanText(raw.name, 200, true)
    const quantity = raw.quantity
    const price = raw.price
    let option: string | undefined
    if (raw.option !== undefined && raw.option !== null) {
      const cleanOption = cleanText(raw.option, 200, true)
      if (cleanOption === null) return { error: 'Vui lòng kiểm tra lại sản phẩm trong giỏ.' }
      option = cleanOption || undefined
    }
    if (!itemName || typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1 || quantity > 99 || !isMoney(price)) {
      return { error: 'Vui lòng kiểm tra lại sản phẩm trong giỏ.' }
    }
    items.push({ name: itemName, ...(option ? { option } : {}), quantity, price, lineTotal: price * quantity })
  }

  const shipping = input.shipping === undefined ? 0 : input.shipping
  if (!isMoney(shipping)) return { error: 'Vui lòng kiểm tra lại thông tin đơn hàng.' }
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0)

  const rawReference = typeof input.reference === 'string' ? input.reference.trim().toUpperCase() : ''
  const reference = /^HL-[A-Z0-9]{4,12}$/.test(rawReference)
    ? rawReference
    : `HL-${Date.now().toString(36).toUpperCase().slice(-6)}`
  let createdAt = new Date().toISOString()
  if (typeof input.createdAt === 'string') {
    const parsed = new Date(input.createdAt)
    if (!Number.isNaN(parsed.getTime())) createdAt = parsed.toISOString()
  }

  return {
    order: {
      reference,
      createdAt,
      name,
      email,
      phone,
      address,
      note,
      items,
      subtotal,
      shipping,
      total: subtotal + shipping,
    },
  }
}

app.get('/api/health', (c) => c.json({ ok: true }))

// Orders are stored nowhere: the Worker sends the bill straight to the shop
// Gmail via Resend. Without RESEND_API_KEY the endpoint keeps the demo response.
app.post('/api/orders', async (c) => {
  const body = await c.req.json<unknown>().catch(() => null)
  const parsed = parseOrder(body)
  if ('error' in parsed) return c.json({ error: parsed.error }, 400)
  const { order } = parsed

  try {
    const sent = await sendOrderBill(c.env, order)
    if (!sent) return c.json({ demo: true, reference: order.reference })
    return c.json({ ok: true, demo: false, reference: order.reference, messageId: sent.messageId })
  } catch (error) {
    console.error('Resend order send failed', error)
    return c.json({ error: 'Chưa gửi được đơn hàng. Vui lòng thử lại.' }, 502)
  }
})

// AgentMail gửi sự kiện message.received tới đây; chữ ký Svix được kiểm tra
// trước khi tự động trả lời khách hàng.
app.post('/api/agentmail/webhook', async (c) => {
  const contentLength = Number(c.req.header('content-length') ?? 0)
  if (contentLength > AGENTMAIL_WEBHOOK_MAX_BYTES) return c.json({ error: 'Yêu cầu quá lớn.' }, 413)
  const rawBody = await c.req.text()
  const result = await processAgentMailWebhook(c.env, rawBody, c.req.raw.headers)
  return c.json(result.body, result.status)
})

app.post('/api/newsletter', async (c) => {
  const body = await c.req.json<{ email?: unknown }>().catch(() => null)
  if (typeof body?.email !== 'string' || !EMAIL_RE.test(body.email)) return c.json({ error: 'Vui lòng nhập địa chỉ email hợp lệ.' }, 400)
  return c.json({ ok: true, demo: true })
})

app.all('/api/*', (c) => c.json({ error: 'Không tìm thấy.' }, 404))

app.all('*', (c) => c.env.ASSETS.fetch(c.req.raw))

export default app
