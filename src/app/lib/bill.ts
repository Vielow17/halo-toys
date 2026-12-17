// Dữ liệu hoá đơn (bill) và bản HTML dùng cho email gửi về shop.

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

const esc = (s: string) =>
  String(s ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')

const divider = '<div style="border-top:2px dashed #111111;font-size:1px;line-height:1px;margin:14px 0 12px 0;">&nbsp;</div>'
const mono = "font-family:'Courier New',Courier,monospace;"
const sans = 'font-family:Arial,Helvetica,sans-serif;'

function infoRow(label: string, value: string) {
  return `<tr><td valign="top" width="84" style="${mono}padding:2px 0;font-size:13px;font-weight:bold;white-space:nowrap;">${esc(label)}:</td><td valign="top" style="${mono}padding:2px 0;font-size:13px;line-height:1.45;">${esc(value)}</td></tr>`
}

// Hoá đơn dạng HTML để gửi trong email, thiết kế theo kiểu phiếu in trên giấy.
export function billEmailHtml(order: BillOrder): string {
  const { date, time } = billDateTime(order.createdAt)
  const items = order.items
    .map((item, i) => {
      const sub = [item.option ? esc(item.option) : '', `SL: ${item.quantity}`].filter(Boolean).join(' · ')
      return `<tr>
          <td valign="top" width="30" style="${mono}padding:8px 6px 8px 0;font-size:13px;line-height:1.4;">${String(i + 1).padStart(2, '0')}</td>
          <td valign="top" style="padding:8px 8px 8px 0;line-height:1.35;">
            <div style="${sans}font-size:13px;font-weight:bold;color:#111111;">${esc(item.name)}</div>
            <div style="${mono}font-size:12px;color:#555555;margin-top:2px;">${sub}</div>
          </td>
          <td valign="top" align="right" style="${mono}padding:8px 0;font-size:13px;line-height:1.4;white-space:nowrap;">${billMoney(item.lineTotal)}</td>
        </tr>`
    })
    .join('')

  const barcode = barcodeBars(order.reference, 20)
    .map((w, i) => (i % 2 === 0 ? '█'.repeat(w) : ' '.repeat(w)))
    .join('')

  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Hoá đơn ${esc(order.reference)} — HaLo Toys</title>
</head>
<body style="margin:0;padding:0;background:#dbe6f2;">
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="background:#dbe6f2;">
<tr><td align="center" style="padding:28px 12px;">
<table role="presentation" width="440" cellpadding="0" cellspacing="0" border="0" style="width:440px;max-width:100%;background:#f6f3ea;border-top:3px dashed #b7b09e;border-bottom:3px dashed #b7b09e;color:#111111;">
<tr><td style="padding:28px 26px 24px 26px;">

<div style="${sans}text-align:center;font-weight:900;font-size:36px;letter-spacing:-1.4px;line-height:1;color:#111111;">HALO TOYS</div>
<div style="${sans}text-align:center;font-weight:700;font-size:10px;letter-spacing:3px;color:#555555;margin-top:9px;">HOA DON DON HANG</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px;">
<tr>
<td style="${mono}font-size:13px;font-weight:bold;letter-spacing:1px;">${date}</td>
<td align="right" style="${mono}font-size:13px;font-weight:bold;letter-spacing:1px;">${time}</td>
</tr>
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:14px;">
${infoRow('Info', order.name)}
${infoRow('Phone', order.phone)}
${infoRow('Location', order.address)}
${infoRow('Email', order.email)}
${infoRow('Note', order.note?.trim() || '—')}
</table>

${divider}

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td width="30" style="${sans}font-size:11px;font-weight:800;letter-spacing:0.5px;border-bottom:1px dotted #111111;padding-bottom:6px;">STT</td>
<td style="${sans}font-size:11px;font-weight:800;letter-spacing:0.5px;border-bottom:1px dotted #111111;padding-bottom:6px;">SẢN PHẨM</td>
<td align="right" style="${sans}font-size:11px;font-weight:800;letter-spacing:0.5px;border-bottom:1px dotted #111111;padding-bottom:6px;">VND</td>
</tr>
${items}
</table>

${divider}

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
<tr>
<td style="${mono}font-size:12px;color:#444444;padding:2px 0;">Tạm tính</td>
<td align="right" style="${mono}font-size:12px;color:#444444;padding:2px 0;">${billMoney(order.subtotal)}</td>
</tr>
<tr>
<td style="${mono}font-size:12px;color:#444444;padding:2px 0;">Vận chuyển</td>
<td align="right" style="${mono}font-size:12px;color:#444444;padding:2px 0;">${order.shipping === 0 ? 'Miễn phí' : billMoney(order.shipping)}</td>
</tr>
<tr>
<td style="${sans}padding:10px 0 0 0;font-size:14px;font-weight:900;letter-spacing:0.5px;">TOTALE VND</td>
<td align="right" style="${sans}padding:10px 0 0 0;font-size:21px;font-weight:900;">${billMoney(order.total)}</td>
</tr>
</table>

${divider}

<div style="${sans}text-align:center;font-weight:800;font-size:11px;letter-spacing:1.4px;text-transform:uppercase;color:#111111;">Liên hệ khách hàng để xác nhận đơn hàng</div>
<div style="${mono}text-align:center;font-size:10px;line-height:1;letter-spacing:-1px;color:#111111;margin-top:16px;white-space:nowrap;overflow:hidden;">${barcode}</div>
<div style="${mono}text-align:center;font-size:11px;letter-spacing:2px;color:#444444;margin-top:10px;">MA DON ${esc(order.reference)}</div>

</td></tr>
</table>
</td></tr>
</table>
</body>
</html>`
}
