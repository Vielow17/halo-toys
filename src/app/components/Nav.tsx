import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router'

import { asset } from '../../lib/asset'
import { useCart } from '../lib/cart'
import { cx } from '../lib/cx'
import { Marquee } from './ui'

const links = [
  { to: '/shop', label: 'Cửa hàng' },
  { to: '/shop?category=car', label: 'CAR' },
  { to: '/shop?category=sport', label: 'SPORT' },
  { to: '/shop?category=decor', label: 'DECOR' },
  { to: '/about', label: 'Giới thiệu' },
]

const notices = ['Miễn phí giao hàng cho đơn từ 1.500.000₫', 'Đổi trả trong 30 ngày', 'Hàng chính hãng, kiểm tem từng bộ', 'Giao nhanh 24h tại nội thành']

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="HaLo Toys — về trang chủ" className={cx('inline-flex shrink-0 items-center', className)}>
      <img src={asset('/logo.webp')} alt="HaLo Toys" className="h-9 w-auto sm:h-10" width={132} height={88} />
    </Link>
  )
}

export function Nav() {
  const cart = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const current = location.pathname + location.search

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Dải thông báo chạy ngang, nền đen chữ trắng. */}
      <div className="bg-fg text-white">
        <Marquee speed={40} className="h-9 text-[10px] font-medium uppercase tracking-[0.18em]">
          {notices.map((n) => (
            <span key={n} className="flex items-center whitespace-nowrap">
              {n}
              <span className="mx-6 size-1 rounded-full bg-brand-yellow" />
            </span>
          ))}
        </Marquee>
      </div>

      {/* Header kính mờ dạng viên thuốc, nổi trên nội dung. */}
      <header className="sticky top-0 z-40 pt-3">
        <div className="mx-auto w-full max-w-[1280px] px-3 sm:px-6">
          <div
            className={cx(
              'grid h-16 grid-cols-[1fr_auto_1fr] items-center rounded-full border px-2.5 pl-3 transition-[background-color,border-color,box-shadow] duration-300 sm:px-3',
              scrolled ? 'border-white/70 bg-white/80 shadow-soft backdrop-blur-xl' : 'border-white/50 bg-white/60 backdrop-blur-lg',
            )}
          >
            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Mở menu"
                onClick={() => setOpen(true)}
                className="grid size-11 place-items-center rounded-full transition-colors hover:bg-surface-2 lg:hidden"
              >
                <span className="flex flex-col gap-[5px]">
                  <span className="block h-[1.5px] w-4 rounded-full bg-fg" />
                  <span className="block h-[1.5px] w-3 rounded-full bg-fg" />
                </span>
              </button>
              <nav className="hidden items-center gap-0.5 lg:flex">
                {links.map((l) => {
                  const active = current === l.to
                  return (
                    <Link
                      key={l.to}
                      to={l.to}
                      className={cx(
                        'inline-flex h-9 items-center rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.15em] transition-colors',
                        active ? 'bg-fg text-white' : 'text-muted hover:text-fg',
                      )}
                    >
                      {l.label}
                    </Link>
                  )
                })}
              </nav>
            </div>

            <Logo />

            <div className="flex items-center justify-end gap-1.5">
              <button
                type="button"
                aria-label={`Giỏ hàng, ${cart.count} sản phẩm`}
                onClick={() => cart.setOpen(true)}
                className="group inline-flex h-11 items-center gap-2 rounded-full bg-fg pl-4 pr-1.5 text-white transition-colors hover:bg-accent sm:pl-5"
              >
                <span className="hidden text-[11px] font-semibold uppercase tracking-[0.14em] sm:inline">Giỏ hàng</span>
                <span className="relative grid size-8 place-items-center rounded-full bg-white/15">
                  <ShoppingBag className="size-4" />
                  <AnimatePresence>
                    {cart.count > 0 && (
                      <motion.span
                        key={cart.count}
                        initial={{ scale: 0.6, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        exit={{ scale: 0.6, opacity: 0 }}
                        className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-brand-yellow px-1.5 text-[10px] font-semibold leading-5 tabular-nums text-fg ring-2 ring-fg"
                      >
                        {cart.count}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </span>
              </button>
            </div>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-fg/30 backdrop-blur-[3px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.nav
              initial={{ x: -28, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -28, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-3 left-3 flex w-[min(320px,calc(100%-24px))] flex-col rounded-dialog bg-white p-6 shadow-drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <Logo />
                <button type="button" aria-label="Đóng" onClick={() => setOpen(false)} className="grid size-10 place-items-center rounded-full border border-line-strong transition-colors hover:border-fg">
                  <X className="size-4" />
                </button>
              </div>
              <ul className="mt-10 flex flex-col">
                {links.map((l, i) => (
                  <motion.li
                    key={l.to}
                    initial={{ opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.06 + i * 0.05, duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="border-b border-line"
                  >
                    <Link to={l.to} className="flex h-14 items-center gap-4 text-[18px] font-medium tracking-[-0.02em]">
                      <span className="text-[10px] font-semibold tabular-nums tracking-[0.12em] text-faint">{String(i + 1).padStart(2, '0')}</span>
                      {l.label}
                    </Link>
                  </motion.li>
                ))}
              </ul>
              <p className="mt-auto text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Chuyên sỉ lẻ đồ chơi toàn quốc</p>
              <p className="mt-1.5 text-[13.5px] text-muted">
                <a href="tel:+84393633633" className="transition-colors hover:text-fg">
                  0393 633 633
                </a>{' '}
                ·{' '}
                <a href="https://zalo.me/0393633633" target="_blank" rel="noreferrer" className="transition-colors hover:text-fg">
                  Zalo
                </a>
              </p>
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
