import { AnimatePresence, motion, useMotionValue } from 'motion/react'
import { ArrowLeft, Check, Minus, Plus, RefreshCcw, Truck } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { Link, Navigate, useParams } from 'react-router'

import { badgeLabel, bySlug, categoryLabel, products } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { Button, Container, Stepper } from '../components/ui'
import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'

export function Product() {
  const { slug } = useParams()
  const product = slug ? bySlug(slug) : undefined
  const cart = useCart()
  const [quantity, setQuantity] = useState(1)
  const [option, setOption] = useState<string | undefined>(undefined)
  const [view, setView] = useState(0)
  const [added, setAdded] = useState(false)
  const [open, setOpen] = useState<number | null>(0)
  const [paused, setPaused] = useState(false)
  // Vị trí con trỏ (tính theo %) trong khung ảnh chính, dùng cho kính lúp.
  const [lens, setLens] = useState<{ x: number; y: number } | null>(null)
  // Vuốt ảnh bằng ngón tay: theo dõi điểm chạm, độ lệch ngang và hướng trượt.
  const dragX = useMotionValue(0)
  const touch = useRef<{ x: number; y: number; dx: number; horizontal: boolean } | null>(null)
  const [dir, setDir] = useState(1)

  useEffect(() => {
    setQuantity(1)
    setOption(undefined)
    setView(0)
    window.scrollTo({ top: 0 })
  }, [product])

  if (!product) return <Navigate to="/shop" replace />

  // Sản phẩm có nhiều mẫu (ví dụ các mẫu của cùng một sản phẩm) thì gallery gồm ảnh bộ
  // sưu tập và ảnh từng mẫu để khách xem trước. Sản phẩm có nhiều ảnh thật thì
  // dùng luôn làm gallery. Sản phẩm chỉ có một ảnh thì cắt thành ba khung
  // (toàn cảnh và hai góc cận) để không bị trống.
  const options = product.options ?? []
  const views = options.length
    ? [{ label: 'Bộ sưu tập', src: product.image, style: {} }, ...options.map((o) => ({ label: o.label, src: o.image, style: {} }))]
    : product.images?.length
      ? product.images.map((src, i) => ({ label: `Ảnh ${i + 1}`, src, style: {} }))
      : [
          { label: 'Toàn cảnh', src: product.image, style: {} },
          { label: 'Chi tiết', src: product.image, style: { transform: 'scale(1.8)', transformOrigin: '50% 35%' } },
          { label: 'Góc cận', src: product.image, style: { transform: 'scale(2.4)', transformOrigin: '50% 70%' } },
        ]
  // Tự chạy slide ảnh: 2,3 giây đổi ảnh một lần. Dừng khi rê chuột vào ảnh
  // hoặc khi khách chạm/đặt tay lên ảnh trên điện thoại.
  // Khi khách đã chọn mẫu thì dừng tự chạy để ảnh đứng yên đúng mẫu đó.
  useEffect(() => {
    if (paused || lens || option || views.length < 2) return
    const id = window.setTimeout(() => setView((v) => (v + 1) % views.length), 2300)
    return () => window.clearTimeout(id)
  }, [paused, view, views.length, lens, option])

  const related = products.filter((p) => p.slug !== product.slug && (p.category === product.category || p.featured)).slice(0, 4)
  const specs = product.short.split('·').map((s) => s.trim()).filter(Boolean)
  const sections = [
    { title: 'Chi tiết', body: product.details },
    { title: 'Chất liệu & bảo quản', body: [product.materials] },
    { title: 'Giao hàng & đổi trả', body: ['Giao trong 24 giờ tại nội thành, 2–4 ngày các tỉnh. Miễn phí cho đơn từ 1.500.000₫.', 'Đổi trả trong 30 ngày nếu sản phẩm lỗi hoặc còn nguyên hộp.'] },
  ]

  function pickOption(label: string) {
    setOption((current) => (current === label ? undefined : label))
    setView(options.findIndex((o) => o.label === label) + 1)
    setAdded(false)
  }

  // Chuyển ảnh sang trước (delta = 1) hoặc lùi (delta = -1), quay vòng khi hết ảnh.
  function step(delta: number) {
    if (views.length < 2) return
    setDir(delta < 0 ? -1 : 1)
    setView((v) => (v + delta + views.length) % views.length)
  }

  function goTo(index: number) {
    setDir(index >= view ? 1 : -1)
    setView(index)
    setPaused(false)
  }

  function add() {
    if (options.length && !option) return
    cart.add(product!, option, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <div className="relative -mt-[76px] bg-[radial-gradient(110%_60%_at_50%_0%,#e3e3e8_0%,#f1f1f3_42%,#ffffff_100%)] pt-[104px] sm:pt-[112px]">
      <Container className="pb-28 lg:pb-10">
        <Link to="/shop" className="glass inline-flex h-10 items-center gap-2 rounded-full px-4 text-[11px] font-semibold uppercase tracking-[0.15em] text-fg shadow-soft transition-colors hover:border-fg">
          <ArrowLeft className="size-4" />
          Cửa hàng
        </Link>

        <div className="mt-6 grid gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <div
            className="grid gap-3 sm:grid-cols-[72px_1fr] sm:gap-4"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <div className="order-2 flex gap-2.5 overflow-x-auto pb-1 scrollbar-none sm:order-1 sm:max-h-[600px] sm:flex-col sm:overflow-y-auto sm:pb-0">
              {views.map((v, i) => (
                <button
                  key={v.label}
                  type="button"
                  aria-label={v.label}
                  onClick={() => goTo(i)}
                  className={cx(
                    'image-frame aspect-[3/4] w-[64px] shrink-0 rounded-[16px] border-2 p-0.5 transition-[border-color,opacity] sm:w-[72px]',
                    view === i ? 'border-fg opacity-100' : 'border-transparent opacity-70 hover:opacity-100',
                  )}
                >
                  <img src={v.src} alt="" className="size-full rounded-[11px] object-cover" style={v.style} />
                </button>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
              className="image-frame relative order-1 aspect-[4/5] touch-pan-y cursor-zoom-in select-none self-start overflow-hidden rounded-[32px] border border-white/70 shadow-card sm:sticky sm:top-28 sm:aspect-[4/4.6] sm:order-2"
              onTouchStart={(e) => {
                setPaused(true)
                const t = e.touches[0]
                touch.current = { x: t.clientX, y: t.clientY, dx: 0, horizontal: false }
              }}
              onTouchMove={(e) => {
                const state = touch.current
                if (!state) return
                const t = e.touches[0]
                const dx = t.clientX - state.x
                const dy = t.clientY - state.y
                // Chỉ nhận vuốt ngang; vuốt dọc để trang cuộn như bình thường.
                if (!state.horizontal && Math.abs(dx) > 8 && Math.abs(dx) > Math.abs(dy)) state.horizontal = true
                if (!state.horizontal) return
                state.dx = dx
                dragX.set(Math.max(-120, Math.min(120, dx)))
              }}
              onTouchEnd={() => {
                setPaused(false)
                const state = touch.current
                touch.current = null
                dragX.set(0)
                if (state?.horizontal && Math.abs(state.dx) > 48) step(state.dx < 0 ? 1 : -1)
              }}
              onTouchCancel={() => {
                setPaused(false)
                touch.current = null
                dragX.set(0)
              }}
              onMouseMove={(e) => {
                const r = e.currentTarget.getBoundingClientRect()
                if (r.width === 0 || r.height === 0) return
                setLens({
                  x: Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)),
                  y: Math.min(100, Math.max(0, ((e.clientY - r.top) / r.height) * 100)),
                })
              }}
              onMouseLeave={() => setLens(null)}
            >
              {/* Lớp ảnh dịch theo ngón tay khi vuốt, rồi trượt sang ảnh kế bên. */}
              <motion.div style={{ x: dragX }} className="absolute inset-0">
                <AnimatePresence mode="wait" initial={false} custom={dir}>
                  <motion.img
                    key={view}
                    src={views[view].src}
                    alt={product.name}
                    custom={dir}
                    variants={{
                      enter: (d: number) => ({ opacity: 0, x: d * 70 }),
                      center: { opacity: 1, x: 0 },
                      exit: (d: number) => ({ opacity: 0, x: d * -70 }),
                    }}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0 size-full object-cover"
                    style={views[view].style}
                  />
                </AnimatePresence>
              </motion.div>

              {/* Kính lúp: ô vuông 150 px đi theo con trỏ, phóng to 420% đúng khu vực
                  đang trỏ. Viền trong suốt, thêm ánh sáng và bốn góc kính. */}
              {lens && (
                <div aria-hidden className="pointer-events-none absolute z-20 hidden size-[150px] lg:block" style={{ left: `calc(${lens.x}% - 75px)`, top: `calc(${lens.y}% - 75px)` }}>
                  <div
                    className="absolute inset-0 overflow-hidden rounded-[18px] border border-white/25 shadow-[0_12px_34px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.06)]"
                    style={{
                      backgroundImage: `url(${views[view].src})`,
                      backgroundSize: '420%',
                      backgroundPosition: `${lens.x}% ${lens.y}%`,
                      backgroundRepeat: 'no-repeat',
                    }}
                  >
                    <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0.10)_26%,transparent_52%)]" />
                    <div className="absolute inset-0 shadow-[inset_0_0_22px_rgba(255,255,255,0.40),inset_0_-12px_22px_rgba(0,0,0,0.16)]" />
                  </div>
                  <span className="absolute -left-0.5 -top-0.5 size-4 rounded-tl-[14px] border-l-2 border-t-2 border-white/80" />
                  <span className="absolute -right-0.5 -top-0.5 size-4 rounded-tr-[14px] border-r-2 border-t-2 border-white/80" />
                  <span className="absolute -bottom-0.5 -left-0.5 size-4 rounded-bl-[14px] border-b-2 border-l-2 border-white/80" />
                  <span className="absolute -bottom-0.5 -right-0.5 size-4 rounded-br-[14px] border-b-2 border-r-2 border-white/80" />
                </div>
              )}

              {views.length > 1 && (
                <div className="glass-dark absolute bottom-4 left-1/2 z-30 flex -translate-x-1/2 items-center gap-1.5 rounded-full px-2.5 py-2">
                  {views.map((v, i) => (
                    <button
                      key={v.label}
                      type="button"
                      aria-label={`Xem ${v.label}`}
                      aria-current={view === i}
                      onClick={() => goTo(i)}
                      className={cx('h-1.5 rounded-full transition-all duration-300', view === i ? 'w-5 bg-white' : 'w-1.5 bg-white/50 hover:bg-white/80')}
                    />
                  ))}
                </div>
              )}

              {product.badge && (
                <span
                  className={cx(
                    'absolute left-4 top-4 z-30 rounded-full px-3.5 py-2 text-[10px] font-semibold uppercase tracking-[0.14em] shadow-soft backdrop-blur',
                    product.badge === 'Low stock' ? 'bg-accent text-white' : product.badge === 'New' ? 'bg-brand-yellow text-fg' : 'glass text-fg',
                  )}
                >
                  {badgeLabel(product.badge)}
                </span>
              )}
            </motion.div>
          </div>

          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}>
              <p className="eyebrow rounded-full border border-line bg-white px-3.5 py-1.5">
                <span className="size-1.5 rounded-full bg-accent" />
                {categoryLabel(product.category)}
              </p>
              <h1 className="font-display mt-4 text-balance text-[34px] leading-[1.02] sm:text-[46px]">{product.name}</h1>

              {/* Dải thông số nhanh, kiểu tem thông số ô tô. */}
              {specs.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {specs.map((s) => (
                    <span key={s} className="inline-flex items-center gap-1.5 rounded-full border border-line bg-white px-3 py-1.5 font-mono text-[11px] uppercase tracking-[0.04em] text-muted">
                      <span className="size-1 rounded-full bg-fg" />
                      {s}
                    </span>
                  ))}
                </div>
              )}

              <div className="mt-5 flex flex-wrap items-baseline gap-3">
                <p className="text-[28px] font-semibold tracking-[-0.04em] tabular-nums">{money(product.price)}</p>
                {product.compareAt && <p className="text-[15px] text-faint line-through">{money(product.compareAt)}</p>}
                {product.compareAt && <span className="rounded-full bg-accent-soft px-2.5 py-1 text-[11.5px] font-semibold text-accent">Tiết kiệm {money(product.compareAt - product.price)}</span>}
              </div>
              <p className="mt-5 text-pretty text-[16px] leading-relaxed text-muted">{product.description}</p>

              {options.length > 0 && (
                <div className="mt-7">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                      Chọn mẫu <span className="font-normal text-accent">*</span>
                    </p>
                    <p className="text-[13px] text-muted">{option ? `Đã chọn: ${option}` : 'Chọn một mẫu để mua'}</p>
                  </div>
                  <div role="radiogroup" aria-label="Chọn mẫu" className="mt-3 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {options.map((o) => {
                      const active = option === o.label
                      return (
                        <button
                          key={o.label}
                          type="button"
                          role="radio"
                          aria-checked={active}
                          onClick={() => pickOption(o.label)}
                          className={cx(
                            'flex items-center gap-2.5 rounded-[18px] border-2 bg-white p-1.5 pr-3 text-left transition-colors',
                            active ? 'border-fg bg-surface-2' : 'border-line hover:border-fg/40',
                          )}
                        >
                          <span className="image-frame size-11 shrink-0 overflow-hidden rounded-[12px]">
                            <img src={o.image} alt="" className="size-full object-cover" loading="lazy" />
                          </span>
                          <span className="min-w-0 text-[13px] font-medium leading-tight">{o.label}</span>
                        </button>
                      )
                    })}
                  </div>
                  {!option && <p className="mt-2.5 text-[13px] text-muted">Giá mỗi mẫu: {money(product.price)}.</p>}
                </div>
              )}

              <div className="mt-7 grid grid-cols-[144px_1fr] gap-3">
                <Stepper value={quantity} onChange={setQuantity} />
                <Button
                  size="md"
                  onClick={add}
                  disabled={options.length > 0 && !option}
                  className={cx('h-12 w-full disabled:cursor-not-allowed disabled:opacity-45', added && 'bg-accent hover:bg-accent')}
                >
                  {added ? (
                    <>
                      <Check />
                      Đã thêm vào giỏ
                    </>
                  ) : options.length > 0 && !option ? (
                    'Chọn mẫu để thêm vào giỏ'
                  ) : (
                    `Thêm vào giỏ · ${money(product.price * quantity)}`
                  )}
                </Button>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <p className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 text-[12.5px] text-muted">
                  <Truck className="size-4 shrink-0 text-fg" />
                  Freeship đơn từ 1.500.000₫
                </p>
                <p className="flex items-center gap-2.5 rounded-2xl border border-line bg-white px-4 py-3 text-[12.5px] text-muted">
                  <RefreshCcw className="size-4 shrink-0 text-fg" />
                  Đổi trả trong 30 ngày
                </p>
              </div>

              <div className="mt-8 rounded-[26px] border border-line bg-white px-5 sm:px-6">
                <ul className="divide-y divide-line">
                  {sections.map((s, i) => {
                    const isOpen = open === i
                    return (
                      <li key={s.title}>
                        <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex h-14 w-full items-center justify-between text-left text-[12px] font-semibold uppercase tracking-[0.14em]">
                          {s.title}
                          <span className={cx('grid size-7 place-items-center rounded-full border transition-colors', isOpen ? 'border-fg bg-fg text-white' : 'border-line-strong text-muted')}>
                            {isOpen ? <Minus className="size-3.5" /> : <Plus className="size-3.5" />}
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                              <ul className="flex flex-col gap-1.5 pb-5 text-[14px] leading-relaxed text-muted">
                                {s.body.map((line) => (
                                  <li key={line}>{line}</li>
                                ))}
                              </ul>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </motion.div>
          </div>
        </div>

        <section className="pt-20 sm:pt-28">
          <h2 className="font-display text-[30px] sm:text-[42px]">Có thể bạn cũng thích</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {related.map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
        </section>
      </Container>

      {/* Thanh thêm vào giỏ cố định ở đáy màn hình di động. */}
      <div className="fixed inset-x-3 bottom-3 z-30 lg:hidden">
        <div className="glass flex items-center justify-between gap-3 rounded-full py-2 pl-5 pr-2 shadow-drawer">
          <div className="min-w-0">
            <p className="truncate text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">{product.name}</p>
            <p className="text-[16px] font-semibold tracking-[-0.03em] tabular-nums">{money(product.price * quantity)}</p>
          </div>
          <Button size="sm" onClick={add} disabled={options.length > 0 && !option} className={cx('h-11 shrink-0 px-6', added && 'bg-accent hover:bg-accent')}>
            {added ? 'Đã thêm' : options.length > 0 && !option ? 'Chọn mẫu' : 'Thêm vào giỏ'}
          </Button>
        </div>
      </div>
    </div>
  )
}
