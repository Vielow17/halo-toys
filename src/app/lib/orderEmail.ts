// Gửi hoá đơn đơn hàng về email shop thông qua Google Apps Script.
// Sau khi triển khai apps-script/Code.gs, dán URL kết thúc bằng /exec vào đây.
import { billEmailHtml, type BillOrder } from './bill'

export const ORDER_EMAIL_ENDPOINT = ''

export async function sendOrderEmail(order: BillOrder): Promise<'sent' | 'skipped'> {
  if (!ORDER_EMAIL_ENDPOINT) {
    console.warn('Chưa cấu hình ORDER_EMAIL_ENDPOINT — đơn hàng chưa được gửi qua email.')
    return 'skipped'
  }
  const response = await fetch(ORDER_EMAIL_ENDPOINT, {
    method: 'POST',
    // text/plain để trình duyệt không gửi yêu cầu CORS preflight tới Apps Script.
    headers: { 'Content-Type': 'text/plain;charset=utf-8' },
    body: JSON.stringify({
      subject: `[HaLo Toys] Đơn hàng mới ${order.reference} — ${order.name}`,
      replyTo: order.email,
      html: billEmailHtml(order),
    }),
  })
  if (!response.ok) throw new Error(`HTTP ${response.status}`)
  let payload: { ok?: boolean } | null = null
  try {
    payload = (await response.json()) as { ok?: boolean }
  } catch {
    payload = null
  }
  if (payload && payload.ok !== true) throw new Error('Email service rejected the order')
  return 'sent'
}
