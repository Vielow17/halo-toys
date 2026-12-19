// Dữ liệu hoá đơn (bill) dùng cho trang xác nhận và email gửi về shop.

export interface BillItem {
  name: string
  option?: string
  quantity: number
  price: number
  lineTotal: number
}

export interface BillOrder {
  reference: string
  createdAt: string
  name: string
  email: string
  phone: string
  address: string
  note?: string
  items: BillItem[]
  subtotal: number
  shipping: number
  total: number
}

const vnd = new Intl.NumberFormat('vi-VN', { maximumFractionDigits: 0 })
export const billMoney = (value: number) => vnd.format(value)

export function billDateTime(iso: string): { date: string; time: string } {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: 'Asia/Ho_Chi_Minh',
    day: '2-digit',
    month: '2-digit',
    year: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(new Date(iso))
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? ''
  return { date: `${get('day')}/${get('month')}/${get('year')}`, time: `${get('hour')}:${get('minute')}` }
}

// Vạch mã vạch chỉ để trang trí hoá đơn, cố định theo mã đơn.
export function barcodeBars(seed: string, count = 34): number[] {
  let h = 2166136261
  for (let i = 0; i < seed.length; i++) {
    h ^= seed.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  const bars: number[] = []
  let x = h >>> 0
  for (let i = 0; i < count; i++) {
    x = (Math.imul(x, 1664525) + 1013904223) >>> 0
    bars.push(1 + ((x >>> 8) % 3))
  }
  return bars
}
