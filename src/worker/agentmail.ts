import { AgentMailClient } from 'agentmail'

import { billDateTime, billMoney, type BillOrder } from '../app/lib/bill'

// Hộp thư của agent HaLo Toys gửi hoá đơn về Gmail shop.
export const ORDER_NOTIFY_EMAIL = 'halotoys611@gmail.com'
const RESEND_FROM_DEFAULT = 'HaLo Toys <onboarding@resend.dev>'
const RESEND_EMAILS_URL = 'https://api.resend.com/emails'
const WEBHOOK_TOLERANCE_SECONDS = 5 * 60
export const AGENTMAIL_WEBHOOK_MAX_BYTES = 128 * 1024

export type AgentMailEnv = {
  AGENTMAIL_API_KEY?: string
  AGENTMAIL_WEBHOOK_SECRET?: string
  AGENTMAIL_INBOX_ID?: string
}

export type ResendEnv = {
  RESEND_API_KEY?: string
  // Tùy chọn: địa chỉ gửi đã xác minh trên Resend. Mặc định dùng địa chỉ thử nghiệm.
  RESEND_FROM?: string
}

type FetchLike = typeof fetch
export function createAgentMailClient(apiKey: string, fetchImpl?: FetchLike): AgentMailClient {
  return new AgentMailClient({
    apiKey,
    fetch: fetchImpl ?? globalThis.fetch.bind(globalThis),
    timeoutInSeconds: 15,
  })
}

// Toàn bộ nội dung bill dưới dạng văn bản thuần để gửi trong email.
export function billEmailText(order: BillOrder): string {
  const { date, time } = billDateTime(order.createdAt)
  const divider = '--------------------------------'
  const items = order.items
    .map((item, i) => {
      const details = [item.option, `SL: ${item.quantity}`].filter(Boolean).join(' · ')
      return [
        `${String(i + 1).padStart(2, '0')}. ${item.name}`,
        `    ${details} — ${billMoney(item.lineTotal)} VND`,
      ].join('\n')
    })
    .join('\n')
  return [
    'HALO TOYS',
    'HÓA ĐƠN ĐƠN HÀNG',
    '',
    `Ngày: ${date}   Giờ: ${time}`,
    '',
    `Info: ${order.name}`,
    `Phone: ${order.phone}`,
    `Location: ${order.address}`,
    `Email: ${order.email}`,
    `Note: ${order.note?.trim() || '—'}`,
    '',
    divider,
    'STT / SẢN PHẨM / VND',
    divider,
    items,
    '',
    divider,
    `Tạm tính: ${billMoney(order.subtotal)} VND`,
    `Vận chuyển: ${order.shipping === 0 ? 'Miễn phí' : `${billMoney(order.shipping)} VND`}`,
    `TỔNG CỘNG: ${billMoney(order.total)} VND`,
    divider,
    `Mã đơn: ${order.reference}`,
    '',
    'Liên hệ khách hàng để xác nhận đơn hàng',
  ].join('\n')
}

export type SentOrderBill = {
  messageId: string
}

// Gửi hoá đơn (văn bản thuần) tới Gmail shop qua Resend ngay khi có đơn.
export async function sendOrderBill(env: ResendEnv, order: BillOrder, fetchImpl?: FetchLike): Promise<SentOrderBill | null> {
  const apiKey = env.RESEND_API_KEY?.trim()
  if (!apiKey) return null
  const doFetch = fetchImpl ?? globalThis.fetch.bind(globalThis)
  const response = await doFetch(RESEND_EMAILS_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      'Idempotency-Key': `order-${order.reference}`,
    },
    body: JSON.stringify({
      from: env.RESEND_FROM?.trim() || RESEND_FROM_DEFAULT,
      to: [ORDER_NOTIFY_EMAIL],
      reply_to: order.email,
      subject: `[HaLo Toys] Đơn hàng mới ${order.reference} — ${order.name}`,
      text: billEmailText(order),
    }),
  })
  if (!response.ok) {
    const detail = await response.text().catch(() => '')
    throw new Error(`Resend từ chối đơn hàng (HTTP ${response.status}): ${detail.slice(0, 500)}`)
  }
  const payload = (await response.json().catch(() => null)) as { id?: unknown } | null
  return { messageId: typeof payload?.id === 'string' ? payload.id : '' }
}

function decodeBase64(value: string): Uint8Array<ArrayBuffer> {
  const normalized = value.replace(/-/g, '+').replace(/_/g, '/')
  const binary = atob(normalized.padEnd(Math.ceil(normalized.length / 4) * 4, '='))
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i++) bytes[i] = binary.charCodeAt(i)
  return bytes
}

function timingSafeEqual(a: Uint8Array<ArrayBufferLike>, b: Uint8Array<ArrayBufferLike>): boolean {
  if (a.length !== b.length) return false
  let diff = 0
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i]
  return diff === 0
}

// Xác minh chữ ký Svix của AgentMail trên đúng nội dung body gốc.
export async function verifyAgentMailWebhook(
  secret: string,
  headers: Headers,
  rawBody: string,
  nowSeconds = Math.floor(Date.now() / 1000),
): Promise<boolean> {
  const trimmed = secret.trim()
  if (!trimmed.startsWith('whsec_')) return false
  const id = headers.get('svix-id')
  const timestamp = headers.get('svix-timestamp')
  const signatures = headers.get('svix-signature')
  if (!id || !timestamp || !signatures || !/^\d+$/.test(timestamp)) return false
  if (Math.abs(nowSeconds - Number(timestamp)) > WEBHOOK_TOLERANCE_SECONDS) return false

  try {
    const keyBytes = decodeBase64(trimmed.slice('whsec_'.length))
    const key = await crypto.subtle.importKey('raw', keyBytes, { name: 'HMAC', hash: 'SHA-256' }, false, ['sign'])
    const signed = new TextEncoder().encode(`${id}.${timestamp}.${rawBody}`)
    const expected = new Uint8Array(await crypto.subtle.sign('HMAC', key, signed))
    return signatures.split(/\s+/).some((part) => {
      const [version, signature] = part.split(',', 2)
      if (version !== 'v1' || !signature) return false
      try {
        return timingSafeEqual(decodeBase64(signature), expected)
      } catch {
        return false
      }
    })
  } catch {
    return false
  }
}

type ReceivedMessage = {
  inbox_id?: unknown
  message_id?: unknown
  from_?: unknown
  from?: unknown
  subject?: unknown
  extracted_text?: unknown
  text?: unknown
  headers?: unknown
}

type WebhookEvent = {
  event_type?: unknown
  event_id?: unknown
  message?: ReceivedMessage
}

export type WebhookResult = {
  status: 200 | 400 | 413 | 502 | 503
  body: { ok: boolean; replied?: boolean; messageId?: string; ignored?: boolean; error?: string }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function emailAddresses(value: unknown): string[] {
  const list = Array.isArray(value) ? value : typeof value === 'string' ? [value] : []
  return list
    .filter((entry): entry is string => typeof entry === 'string')
    .map((entry) => (entry.match(/<([^>]+)>/)?.[1] ?? entry).trim().toLowerCase())
    .filter(Boolean)
}

function isAutomatedAddress(address: string): boolean {
  return /^(mailer-daemon|postmaster|no-?reply|bounces?)([+._-]|@)/i.test(address)
}

function isAutoSubmitted(message: ReceivedMessage): boolean {
  if (!isRecord(message.headers)) return false
  return Object.entries(message.headers).some(
    ([name, value]) => name.toLowerCase() === 'auto-submitted' && typeof value === 'string' && value.trim().toLowerCase() !== 'no',
  )
}

export async function processAgentMailWebhook(
  env: AgentMailEnv,
  rawBody: string,
  headers: Headers,
  fetchImpl?: FetchLike,
): Promise<WebhookResult> {
  if (new TextEncoder().encode(rawBody).byteLength > AGENTMAIL_WEBHOOK_MAX_BYTES) {
    return { status: 413, body: { ok: false, error: 'Yêu cầu quá lớn.' } }
  }
  const secret = env.AGENTMAIL_WEBHOOK_SECRET?.trim()
  if (!secret) return { status: 503, body: { ok: false, error: 'Chưa cấu hình AgentMail webhook.' } }
  if (!(await verifyAgentMailWebhook(secret, headers, rawBody))) {
    return { status: 400, body: { ok: false, error: 'Chữ ký webhook không hợp lệ.' } }
  }

  let event: WebhookEvent
  try {
    const parsed: unknown = JSON.parse(rawBody)
    if (!isRecord(parsed)) return { status: 400, body: { ok: false, error: 'Dữ liệu webhook không hợp lệ.' } }
    event = parsed as WebhookEvent
  } catch {
    return { status: 400, body: { ok: false, error: 'Dữ liệu webhook không hợp lệ.' } }
  }

  if (event.event_type !== 'message.received') return { status: 200, body: { ok: true, ignored: true } }

  const apiKey = env.AGENTMAIL_API_KEY?.trim()
  if (!apiKey) return { status: 503, body: { ok: false, error: 'Chưa cấu hình AgentMail API key.' } }

  const message = isRecord(event.message) ? (event.message as ReceivedMessage) : null
  const inboxId = typeof message?.inbox_id === 'string' && message.inbox_id ? message.inbox_id : env.AGENTMAIL_INBOX_ID?.trim()
  const messageId = typeof message?.message_id === 'string' ? message.message_id : ''
  if (!message || !inboxId || !messageId) return { status: 400, body: { ok: false, error: 'Thiếu thông tin tin nhắn.' } }
  if (isAutoSubmitted(message)) return { status: 200, body: { ok: true, ignored: true } }

  const sender = emailAddresses(message.from_ ?? message.from)[0]
  if (!sender || sender === inboxId.toLowerCase() || isAutomatedAddress(sender)) {
    return { status: 200, body: { ok: true, ignored: true } }
  }

  const subject = typeof message.subject === 'string' ? message.subject : ''
  const reference = subject.match(/\bHL-[A-Z0-9]{4,12}\b/i)?.[0].toUpperCase()
  // Chỉ trả lời thư thuộc luồng đơn hàng của shop để tránh thư rác và vòng lặp tự trả lời.
  if (!reference && !/\[HaLo Toys\]/i.test(subject)) return { status: 200, body: { ok: true, ignored: true } }

  const replyText = reference
    ? `HaLo Toys đã nhận được phản hồi của bạn cho đơn hàng ${reference}. Shop sẽ liên hệ xác nhận đơn hàng trong ít phút.`
    : 'HaLo Toys đã nhận được email của bạn. Shop sẽ phản hồi trong thời gian sớm nhất.'
  const eventKey = typeof event.event_id === 'string' && event.event_id ? event.event_id : headers.get('svix-id') ?? messageId

  try {
    const client = createAgentMailClient(apiKey, fetchImpl)
    const reply = await client.inboxes.messages.reply(
      inboxId,
      messageId,
      { text: replyText },
      { idempotencyKey: `reply-${eventKey}` },
    )
    return { status: 200, body: { ok: true, replied: true, messageId: reply.messageId } }
  } catch (error) {
    console.error('AgentMail webhook reply failed', error)
    return { status: 502, body: { ok: false, error: 'Chưa gửi được phản hồi tự động.' } }
  }
}
