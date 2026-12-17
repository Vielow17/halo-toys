import { Check } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'

import { FREE_SHIPPING_AT } from '../../data/products'
import { Button, ButtonLink, Container, inputClass } from '../components/ui'
import { money, useCart } from '../lib/cart'

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="mb-1.5 block text-[13px] font-medium">{label}</span>
      {children}
    </label>
  )
}

export function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'error'>('idle')
  const [error, setError] = useState('')
  // Đặt cờ này trước khi xoá giỏ: trang vẫn còn hiển thị trong lúc chuyển
  // trang, nên nếu không có cờ nó sẽ tự đẩy khách về /shop thay vì sang
  // trang xác nhận đơn hàng.
  const placed = useRef(false)

  if (cart.items.length === 0 && !placed.current) return <Navigate to="/shop" replace />

  const shipping = cart.subtotal >= FREE_SHIPPING_AT ? 0 : 40000
  const total = cart.subtotal + shipping

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    setError('')
    const items = cart.items.map((i) => ({ id: i.slug, option: i.option, quantity: i.quantity }))
    try {
      let reference: string | undefined
      try {
        const response = await fetch('/api/orders', {
          method: 'POST',
          headers: { 'content-type': 'application/json' },
          body: JSON.stringify({ email, phone, address, note, items }),
        })
        if (response.ok) {
          reference = ((await response.json()) as { reference?: string }).reference
        } else if (response.headers.get('content-type')?.includes('application/json')) {
          const body = (await response.json()) as { error?: string }
          throw new Error(body.error ?? 'Có lỗi xảy ra.')
        }
      } catch (err) {
        if (err instanceof Error && err.message && !/failed to fetch|network|load failed/i.test(err.message)) throw err
      }
      // Bản tĩnh trên GitHub Pages không có máy chủ: tự tạo mã đơn tại máy.
      if (!reference) reference = `HL-${Date.now().toString(36).toUpperCase().slice(-6)}`
      const summary = { reference, email, phone, address, note, items: cart.items, total }
      placed.current = true
      cart.clear()
      navigate(`/order/${reference}`, { state: summary })
    } catch (err) {
      setState('error')
      setError(err instanceof Error ? err.message : 'Có lỗi xảy ra.')
    }
  }

  return (
    <Container className="pt-10 sm:pt-14">
      <h1 className="font-display text-[36px] sm:text-[44px]">Thanh toán</h1>
      <div className="mt-8 grid gap-12 lg:grid-cols-[1fr_420px] lg:gap-20">
        <form onSubmit={submit} className="flex flex-col gap-10">
          <section>
            <h2 className="text-[16px] font-semibold">Thông tin đặt hàng</h2>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              <Field label="Email" className="block">
                <input type="email" required className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} autoComplete="email" placeholder="ban@email.com" />
              </Field>
              <Field label="Số điện thoại" className="block">
                <input type="tel" required className={inputClass} value={phone} onChange={(e) => setPhone(e.target.value)} autoComplete="tel" inputMode="tel" placeholder="+84 xxx xxx xxx" />
              </Field>
              <Field label="Địa chỉ" className="block sm:col-span-2">
                <input type="text" required className={inputClass} value={address} onChange={(e) => setAddress(e.target.value)} autoComplete="street-address" placeholder="Số nhà, đường, phường xã, tỉnh thành" />
              </Field>
              <Field label="Ghi chú" className="block sm:col-span-2">
                <textarea rows={3} className="w-full min-w-0 resize-y rounded-control border border-line-strong bg-surface px-4 py-3 text-[15px] text-fg placeholder:text-faint transition-colors focus:border-fg focus:bg-bg focus:outline-none" value={note} onChange={(e) => setNote(e.target.value)} placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao" />
              </Field>
            </div>
          </section>
          {state === 'error' && <p className="text-[14px] text-accent">{error}</p>}
          <div>
            <Button type="submit" size="lg" loading={state === 'sending'} className="w-full sm:w-auto">
              Thanh toán
            </Button>
            <p className="mt-3 text-[13px] text-muted">Shop sẽ liên hệ bạn để xác nhận đơn hàng sau ít phút.</p>
          </div>
        </form>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="rounded-card border border-line bg-surface p-6">
            <h2 className="text-[16px] font-semibold">Đơn hàng của bạn</h2>
            <ul className="mt-4 divide-y divide-line">
              {cart.items.map((item) => (
                <li key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-4 py-3">
                  <span className="image-frame relative size-16 shrink-0 rounded-[10px]">
                    <img src={item.product.image} alt="" className="size-full object-cover" />
                    <span className="round absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-fg px-1.5 text-[11px] font-semibold tabular-nums text-bg">{item.quantity}</span>
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-[14px] font-medium">{item.product.name}</span>
                    {item.option && <span className="block text-[13px] text-muted">{item.option}</span>}
                  </span>
                  <span className="text-[14px] tabular-nums">{money(item.product.price * item.quantity)}</span>
                </li>
              ))}
            </ul>
            <dl className="mt-4 flex flex-col gap-2 border-t border-line pt-4 text-[14.5px]">
              <div className="flex justify-between">
                <dt className="text-muted">Tạm tính</dt>
                <dd className="tabular-nums">{money(cart.subtotal)}</dd>
              </div>
              <div className="flex justify-between">
                <dt className="text-muted">Vận chuyển</dt>
                <dd className="tabular-nums">{shipping === 0 ? 'Miễn phí' : money(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-line pt-3 text-[16px] font-semibold">
                <dt>Tổng cộng</dt>
                <dd className="tabular-nums">{money(total)}</dd>
              </div>
            </dl>
          </div>
        </aside>
      </div>
    </Container>
  )
}

export function OrderConfirmed() {
  const { state } = useLocation() as {
    state?: { reference: string; email: string; phone?: string; address?: string; note?: string; total: number }
  }
  return (
    <Container className="pt-16 sm:pt-24">
      <div className="mx-auto max-w-md text-center">
        <span className="round mx-auto grid size-14 place-items-center rounded-full bg-fg text-bg">
          <Check className="size-6" />
        </span>
        <h1 className="font-display mt-6 text-[34px] leading-[1.06] sm:text-[42px]">Đã nhận đơn hàng</h1>
        <p className="mt-4 text-[16px] leading-relaxed text-muted">
          {state ? (
            <>
              Mã đơn <span className="font-semibold text-fg">{state.reference}</span>. Shop sẽ liên hệ bạn để xác nhận đơn hàng sau ít phút.
            </>
          ) : (
            'Shop sẽ liên hệ bạn để xác nhận đơn hàng sau ít phút.'
          )}
        </p>
        <ButtonLink to="/shop" variant="secondary" className="mt-8">
          Tiếp tục mua sắm
        </ButtonLink>
        <p className="mt-10 text-[13px] text-faint">
          Cần hỗ trợ? <Link to="/about" className="underline underline-offset-4">Liên hệ HaLo Toys</Link>
        </p>
      </div>
    </Container>
  )
}
