import { barcodeBars, billDateTime, billMoney, type BillOrder } from '../lib/bill'

function Zigzag({ flip = false }: { flip?: boolean }) {
  const teeth = 12
  let d = 'M0 10'
  for (let x = 0; x < 480; x += teeth) d += ` L${x + teeth / 2} 0 L${x + teeth} 10`
  d += ' Z'
  return (
    <svg
      viewBox="0 0 480 10"
      preserveAspectRatio="none"
      className={flip ? 'block h-2.5 w-full rotate-180' : 'block h-2.5 w-full'}
      aria-hidden="true"
    >
      <path d={d} fill="#f6f3ea" />
    </svg>
  )
}

function Dashed() {
  return <div className="my-3.5 border-t-2 border-dashed border-[#111]" />
}

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[84px_1fr] gap-x-1">
      <dt className="font-bold uppercase tracking-[0.04em]">{label}:</dt>
      <dd className="break-words">{value}</dd>
    </div>
  )
}

// Hoá đơn hiển thị trên trang xác nhận, thiết kế theo kiểu phiếu in giấy.
export function Bill({ order }: { order: BillOrder }) {
  const { date, time } = billDateTime(order.createdAt)
  const bars = barcodeBars(order.reference)
  return (
    <div className="mx-auto w-full max-w-[440px] drop-shadow-[0_24px_44px_rgba(16,20,27,0.2)]">
      <Zigzag />
      <article className="bg-[#f6f3ea] px-6 pb-3 pt-1 text-[#111] sm:px-8">
        <h2 className="font-display text-center text-[40px] leading-[0.95] tracking-[-0.04em] sm:text-[46px]">HALO TOYS</h2>
        <p className="mt-2 text-center text-[10.5px] font-bold uppercase tracking-[0.3em] text-[#555]">Hoá đơn đơn hàng</p>

        <div className="mt-4 flex items-center justify-between font-mono text-[13px] font-bold uppercase tracking-[0.08em]">
          <span>{date}</span>
          <span>{time}</span>
        </div>

        <dl className="mt-4 space-y-1.5 font-mono text-[12.5px] leading-snug">
          <InfoRow label="Info" value={order.name || '—'} />
          <InfoRow label="Phone" value={order.phone || '—'} />
          <InfoRow label="Location" value={order.address || '—'} />
          <InfoRow label="Email" value={order.email || '—'} />
          <InfoRow label="Note" value={order.note?.trim() || '—'} />
        </dl>

        <Dashed />

        <div className="grid grid-cols-[30px_1fr_auto] gap-x-2 border-b border-dotted border-[#111] pb-1.5 text-[10.5px] font-extrabold uppercase tracking-[0.05em]">
          <span>STT</span>
          <span>Sản phẩm</span>
          <span className="text-right">VND</span>
        </div>
        <ul className="divide-y divide-transparent">
          {order.items.map((item, i) => (
            <li key={`${item.name}-${i}`} className="grid grid-cols-[30px_1fr_auto] gap-x-2 py-2.5">
              <span className="pt-0.5 font-mono text-[12.5px]">{String(i + 1).padStart(2, '0')}</span>
              <span className="min-w-0">
                <span className="block text-[13px] font-bold leading-tight">{item.name}</span>
                <span className="mt-0.5 block font-mono text-[11.5px] leading-snug text-[#555]">
                  {[item.option, `SL: ${item.quantity}`].filter(Boolean).join(' · ')}
                </span>
              </span>
              <span className="whitespace-nowrap pt-0.5 text-right font-mono text-[12.5px] tabular-nums">{billMoney(item.lineTotal)}</span>
            </li>
          ))}
        </ul>

        <Dashed />

        <dl className="space-y-1 font-mono text-[12px] text-[#444]">
          <div className="flex justify-between">
            <dt>Tạm tính</dt>
            <dd className="tabular-nums">{billMoney(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt>Vận chuyển</dt>
            <dd className="tabular-nums">{order.shipping === 0 ? 'Miễn phí' : billMoney(order.shipping)}</dd>
          </div>
        </dl>
        <div className="mt-2.5 flex items-baseline justify-between">
          <span className="text-[13px] font-black uppercase tracking-[0.04em]">Totale VND</span>
          <span className="text-[21px] font-black tabular-nums tracking-[-0.02em]">{billMoney(order.total)}</span>
        </div>

        <Dashed />

        <p className="text-center text-[10.5px] font-extrabold uppercase leading-snug tracking-[0.14em]">
          Liên hệ khách hàng để xác nhận đơn hàng
        </p>

        <div className="mt-4 flex h-12 items-stretch justify-center" aria-hidden="true">
          {bars.map((w, i) => (
            <span key={i} className="bg-[#111]" style={{ width: `${w * 1.4}px`, marginLeft: i % 2 === 0 ? 0 : `${w * 0.6}px` }} />
          ))}
        </div>
        <p className="mt-2 pb-2 text-center font-mono text-[11px] tracking-[0.2em] text-[#444]">MÃ ĐƠN {order.reference}</p>
      </article>
      <Zigzag flip />
    </div>
  )
}
