// Gửi hoá đơn đơn hàng về email shop qua Worker (Resend).
// Trên GitHub Pages (tệp tĩnh), Worker chạy ở Freebuff Sites và được nối vào
// bằng biến VITE_ORDER_API_URL lúc build. Nếu không có API, đơn hàng được bỏ qua
// giống như trước đây để trang thanh toán demo vẫn hoạt động.
import type { BillOrder } from './bill'

type OrderApiResponse = { ok?: boolean; demo?: boolean; error?: string }

const ORDER_API_URL = (import.meta.env.VITE_ORDER_API_URL ?? '').trim().replace(/\/+$/, '')

export async function sendOrderEmail(order: BillOrder): Promise<'sent' | 'skipped'> {
  const response = await fetch(`${ORDER_API_URL}/api/orders`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(order),
  })
  if (!(response.headers.get('content-type') ?? '').includes('application/json')) {
    console.warn('API đơn hàng chưa sẵn sàng — đơn hàng chưa được gửi qua email.')
    return 'skipped'
  }
  const payload = (await response.json().catch(() => null)) as OrderApiResponse | null
  if (!response.ok) throw new Error(payload?.error || `HTTP ${response.status}`)
  if (payload?.demo) {
    console.warn('Chưa cấu hình RESEND_API_KEY — đơn hàng chưa được gửi qua email.')
    return 'skipped'
  }
  if (payload?.ok === false) throw new Error('Email service rejected the order')
  return 'sent'
}
