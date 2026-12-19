import { AnimatePresence, motion } from 'motion/react'
import { ShoppingBag, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router'

import { asset } from '../../lib/asset'
import { useCart } from '../lib/cart'
import { cx } from '../lib/cx'

const links = [
  { to: '/shop', label: 'Cửa hàng' },
  { to: '/shop?category=car', label: 'CAR' },
  { to: '/shop?category=sport', label: 'SPORT' },
  { to: '/shop?category=decor', label: 'DECOR' },
  { to: '/about', label: 'Giới thiệu' },
]

export function Logo({ className }: { className?: string }) {
  return (
    <Link to="/" aria-label="HaLo Toys — về trang chủ" className={cx('inline-flex shrink-0 items-center', className)}>
      <img src={asset('/logo.webp')} alt="HaLo Toys" className="h-10 w-auto sm:h-11" width={132} height={88} />
    </Link>
  )
}

export function Nav() {
  const cart = useCart()
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => setOpen(false), [location])
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      {/* Dòng thông báo mảnh, chữ nhỏ in hoa, tông xám nhạt. */}
      <div className="flex h-9 items-center justify-center gap-2 border-b border-line bg-bg px-4 text-center text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">
        <span className="hidden size-1.5 rounded-full bg-accent sm:block" />
        Miễn phí giao hàng cho đơn từ 1.500.000₫
        <span className="hidden text-faint sm:inline">·</span>
        <span className="hidden sm:inline">Đổi trả trong 30 ngày</span>
      </div>
      <header className={cx('sticky top-0 z-40 border-b transition-colors duration-300', scrolled ? 'border-line bg-bg/85 backdrop-blur-xl' : 'border-transparent bg-bg')}>
        <div className="mx-auto grid h-[72px] max-w-[1280px] grid-cols-[1fr_auto_1fr] items-center px-5 sm:px-8">
          <div className="flex items-center gap-6">
            <button
              type="button"
              aria-label="Mở menu"
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-fg lg:hidden"
            >
              <span className="flex flex-col gap-[5px]">
                <span className="block h-px w-4 bg-fg" />
                <span className="block h-px w-4 bg-fg" />
              </span>
              Menu
            </button>
            <nav className="hidden items-center gap-7 lg:flex">
              {links.map((l) => (
                <NavLink
                  key={l.to}
                  to={l.to}
                  className={({ isActive }) =>
                    cx(
                      'relative inline-flex h-9 items-center text-[11.5px] font-medium uppercase tracking-[0.16em] transition-colors',
                      isActive && l.to === location.pathname + location.search ? 'text-fg' : 'text-muted hover:text-fg',
                    )
                  }
                >
                  {l.label}
                </NavLink>
              ))}
            </nav>
          </div>

          <Logo />

          <div className="flex items-center justify-end gap-2">
            <button
              type="button"
              aria-label={`Giỏ hàng, ${cart.count} sản phẩm`}
              onClick={() => cart.setOpen(true)}
              className="group inline-flex h-10 items-center gap-2 rounded-full border border-line-strong pl-4 pr-1 text-[11.5px] font-semibold uppercase tracking-[0.14em] transition-colors hover:border-fg"
            >
              <span className="hidden sm:inline">Giỏ hàng</span>
              <span className="relative grid size-8 place-items-center rounded-full bg-fg text-bg transition-colors group-hover:bg-accent">
                <ShoppingBag className="size-4" />
                <AnimatePresence>
                  {cart.count > 0 && (
                    <motion.span
                      key={cart.count}
                      initial={{ scale: 0.6, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.6, opacity: 0 }}
                      className="absolute -right-1.5 -top-1.5 grid min-w-5 place-items-center rounded-full bg-accent px-1.5 text-[10px] font-semibold leading-5 tabular-nums text-white ring-2 ring-bg"
                    >
                      {cart.count}
                    </motion.span>
                  )}
                </AnimatePresence>
              </span>
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div className="fixed inset-0 z-50 bg-fg/30 backdrop-blur-[2px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setOpen(false)}>
            <motion.nav
              initial={{ x: -24, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -24, opacity: 0 }}
              transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-y-2 left-2 flex w-[300px] flex-col rounded-dialog border border-line bg-bg p-6 shadow-drawer"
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
                  <li key={l.to} className="border-b border-line">
                    <Link to={l.to} className="flex h-14 items-center gap-4 text-[18px] font-normal tracking-[-0.02em]">
                      <span className="text-[10px] font-semibold tabular-nums tracking-[0.12em] text-faint">{String(i + 1).padStart(2, '0')}</span>
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
              <p className="mt-auto text-[12px] uppercase tracking-[0.14em] text-muted">Chuyên sỉ lẻ đồ chơi toàn quốc</p>
              <p className="mt-1 text-[13px] text-muted">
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
