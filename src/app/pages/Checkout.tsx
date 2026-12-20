import { AnimatePresence, motion } from 'motion/react'
import { Check, Lock } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router'

import { FREE_SHIPPING_AT } from '../../data/products'
import { Bill } from '../components/Bill'
import { Button, ButtonLink, Container, inputClass } from '../components/ui'
import type { BillOrder } from '../lib/bill'
import { money, useCart } from '../lib/cart'
import { sendOrderEmail } from '../lib/orderEmail'

function Field({ label, children, className }: { label: string; children: React.ReactNode; className?: string }) {
  return (
    <label className={className}>
      <span className="mb-2 block pl-1 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</span>
      {children}
    </label>
  )
}

export function Checkout() {
  const cart = useCart()
  const navigate = useNavigate()
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [address, setAddress] = useState('')
  const [note, setNote] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle')
  const [error, setError] = useState('')
  // Đặt cờ này trước khi xoá giỏ: trang vẫn còn hiển thị trong lúc chuyển
  // trang, nên nếu không có cờ nó sẽ tự đẩy khách về /shop thay vì sang
  // trang xác nhận đơn hàng.
  const placed = useRef(false)
  const timer = useRef<number | undefined>(undefined)

  useEffect(() => () => window.clearTimeout(timer.current), [])

  if (cart.items.length === 0 && !placed.current) return <Navigate to="/shop" replace />

  const shipping = cart.subtotal >= FREE_SHIPPING_AT ? 0 : 40000
  const total = cart.subtotal + shipping

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    setError('')
    const reference = `HL-${Date.now().toString(36).toUpperCase().slice(-6)}`
    const order: BillOrder = {
      reference,
      createdAt: new Date().toISOString(),
      name: name.trim(),
      email: email.trim(),
      phone: phone.trim(),
      address: address.trim(),
      note: note.trim(),
      items: cart.items.map((i) => ({
        name: i.product.name,
        option: i.option,
        quantity: i.quantity,
        price: i.product.price,
        lineTotal: i.product.price * i.quantity,
      })),
      subtotal: cart.subtotal,
      shipping,
      total,
    }
    try {
      await sendOrderEmail(order)
      setState('success')
      timer.current = window.setTimeout(() => {
        placed.current = true
        cart.clear()
        navigate(`/order/${reference}`, { state: order })
      }, 2200)
    } catch {
      setState('error')
      setError('Chưa gửi được đơn hàng. Vui lòng kiểm tra kết nối và bấm Thanh toán lại.')
    }
  }

  return (
    <div className="relative -mt-[76px] bg-[radial-gradient(110%_60%_at_50%_0%,#e3e3e8_0%,#f1f1f3_42%,#ffffff_100%)] pt-[112px] sm:pt-[120px]">
      <Container>
        <p className="eyebrow rounded-full border border-line bg-white/70 px-3.5 py-1.5 backdrop-blur">
          <span className="size-1.5 rounded-full bg-accent" />
          Giỏ hàng
        </p>
        <h1 className="font-display mt-4 text-[38px] sm:text-[52px]">Thanh toán</h1>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_420px] lg:gap-14">
          <form onSubmit={submit} className="flex flex-col gap-7">
            <section className="rounded-[30px] border border-line bg-white p-6 shadow-soft sm:p-8">
              <div className="flex items-center gap-3">
                <span className="grid size-8 place-items-center rounded-full bg-fg text-[12px] font-semibold text-white">1</span>
                <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em]">Thông tin đặt hàng</h2>
              </div>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field label="Họ và tên" className="block sm:col-span-2">
                  <input type="text" required className={inputClass} value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" placeholder="Nguyễn Văn A" />
                </Field>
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
                  <textarea
                    rows={3}
                    className="w-full min-w-0 resize-y rounded-[22px] border border-line-strong bg-white px-5 py-3.5 text-[15px] text-fg placeholder:text-faint transition-colors focus:border-fg focus:outline-none"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Ví dụ: giao giờ hành chính, gọi trước khi giao"
                  />
                </Field>
              </div>
              {state === 'error' && <p className="mt-4 rounded-2xl bg-accent-soft px-4 py-3 text-[14px] text-accent">{error}</p>}
            </section>

            <div>
              <Button type="submit" size="lg" loading={state === 'sending' || state === 'success'} className="w-full sm:w-auto">
                Thanh toán · {money(total)}
              </Button>
              <p className="mt-3 flex items-center gap-2 pl-1 text-[13px] text-muted">
                <Lock className="size-3.5" />
                Shop sẽ liên hệ bạn để xác nhận đơn hàng sau ít phút.
              </p>
            </div>
          </form>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[30px] border border-line bg-white p-6 shadow-soft">
              <h2 className="text-[12px] font-semibold uppercase tracking-[0.16em]">Đơn hàng của bạn</h2>
              <ul className="mt-4 divide-y divide-line">
                {cart.items.map((item) => (
                  <li key={`${item.slug}-${item.option ?? ''}`} className="flex items-center gap-4 py-3">
                    <span className="image-frame relative size-16 shrink-0 rounded-[14px]">
                      <img src={item.product.image} alt="" className="size-full object-cover" />
                      <span className="round absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-fg px-1.5 text-[11px] font-semibold tabular-nums text-white">{item.quantity}</span>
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
                <div className="mt-1 flex items-baseline justify-between border-t border-line pt-3">
                  <dt className="text-[15px] font-semibold">Tổng cộng</dt>
                  <dd className="text-[22px] font-semibold tabular-nums tracking-[-0.035em]">{money(total)}</dd>
                </div>
              </dl>
            </div>
          </aside>
        </div>
      </Container>

      <AnimatePresence>
        {state === 'success' && (
          <motion.div
            className="fixed inset-0 z-[100] grid place-items-center bg-bg/92 px-6 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            role="status"
            aria-live="polite"
          >
            <div className="text-center">
              <motion.span className="relative mx-auto grid size-20 place-items-center" initial={{ scale: 0.4, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} transition={{ type: 'spring', stiffness: 340, damping: 15 }}>
                <motion.span className="round absolute inset-0 rounded-full bg-accent/20" initial={{ scale: 0.6, opacity: 0.7 }} animate={{ scale: 1.7, opacity: 0 }} transition={{ duration: 1.1, delay: 0.25, ease: 'easeOut' }} />
                <span className="round relative grid size-20 place-items-center rounded-full bg-fg text-white">
                  <svg viewBox="0 0 24 24" className="size-9" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                    <motion.path d="M5 12.5l4.4 4.4L19 7.4" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.16, duration: 0.36, ease: 'easeOut' }} />
                  </svg>
                </span>
              </motion.span>
              <motion.p className="font-display mt-6 text-[28px] sm:text-[34px]" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.22, duration: 0.35 }}>
                Gửi yêu cầu thành công
              </motion.p>
              <motion.p className="mt-2 text-[14px] text-muted" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.38, duration: 0.3 }}>
                Đang mở hoá đơn đơn hàng của bạn…
              </motion.p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export function OrderConfirmed() {
  const { state, pathname } = useLocation() as { state?: BillOrder; pathname: string }
  const order = state && Array.isArray(state.items) ? state : undefined
  const reference = order?.reference ?? pathname.split('/').filter(Boolean).pop()
  return (
    <div className="relative -mt-[76px] bg-[radial-gradient(110%_60%_at_50%_0%,#e3e3e8_0%,#f1f1f3_42%,#ffffff_100%)] pt-[112px] sm:pt-[128px]">
      <Container>
        <div className="mx-auto max-w-md text-center">
          <motion.span
            initial={{ scale: 0.4, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 320, damping: 16 }}
            className="mx-auto grid size-14 place-items-center rounded-full bg-fg text-white shadow-soft"
          >
            <Check className="size-6" />
          </motion.span>
          <h1 className="font-display mt-5 text-[32px] leading-[1.04] sm:text-[42px]">Gửi yêu cầu thành công</h1>
          <p className="mt-3 text-[15px] leading-relaxed text-muted">
            Shop đã nhận hoá đơn đơn hàng{reference ? (
              <>
                {' '}
                <span className="font-semibold text-fg">{reference}</span>
              </>
            ) : null}{' '}
            và sẽ liên hệ bạn để xác nhận sau ít phút.
          </p>
        </div>

        {order && (
          <div className="mt-10">
            <Bill order={order} />
          </div>
        )}

        <div className="mt-10 text-center">
          <ButtonLink to="/shop" variant="secondary">
            Tiếp tục mua sắm
          </ButtonLink>
          <p className="mt-8 text-[13px] text-faint">
            Cần hỗ trợ?{' '}
            <Link to="/about" className="underline underline-offset-4">
              Liên hệ HaLo Toys
            </Link>
          </p>
        </div>
      </Container>
    </div>
  )
}
