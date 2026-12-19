// Gửi thử một hoá đơn mẫu (văn bản thuần) tới email shop qua Worker/Resend.
// Cần RESEND_API_KEY trong .dev.vars (hoặc biến môi trường).
import { existsSync, readFileSync } from 'node:fs'

import { sendOrderBill } from '../src/worker/agentmail'
import type { BillOrder } from '../src/app/lib/bill'

function loadDevVars(): Record<string, string> {
  if (!existsSync('.dev.vars')) return {}
  const vars: Record<string, string> = {}
  for (const line of readFileSync('.dev.vars', 'utf8').split(/\r?\n/)) {
    const trimmed = line.trim()
    if (!trimmed || trimmed.startsWith('#')) continue
    const eq = trimmed.indexOf('=')
    if (eq === -1) continue
    vars[trimmed.slice(0, eq).trim()] = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, '')
  }
  return vars
}

const vars = loadDevVars()
const apiKey = (process.env.RESEND_API_KEY ?? vars.RESEND_API_KEY ?? '').trim()
const from = (process.env.RESEND_FROM ?? vars.RESEND_FROM ?? '').trim()
if (!apiKey) {
  console.error('Thiếu RESEND_API_KEY. Hãy điền khóa vào .dev.vars rồi chạy lại.')
  process.exit(1)
}

const order: BillOrder = {
  reference: 'HL-TEST02',
  createdAt: new Date().toISOString(),
  name: 'Khách gửi thử',
  email: 'halotoys611@gmail.com',
  phone: '0900000000',
  address: '56 Hoàng Diệu, Mỏ Cày 3, Quảng Ninh, Việt Nam',
  note: 'Hoá đơn gửi thử từ HaLo Toys.',
  items: [
    {
      name: 'Siêu xe Jaguar E-Type',
      option: 'SL: 1',
      quantity: 1,
      price: 500000,
      lineTotal: 500000,
    },
  ],
  subtotal: 500000,
  shipping: 40000,
  total: 540000,
}

const sent = await sendOrderBill({ RESEND_API_KEY: apiKey, ...(from ? { RESEND_FROM: from } : {}) }, order)
if (!sent) {
  console.error('Không gửi được: thiếu RESEND_API_KEY.')
  process.exit(1)
}
console.log(`Đã gửi hoá đơn thử tới halotoys611@gmail.com (messageId ${sent.messageId}).`)
