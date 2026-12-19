import { AnimatePresence, motion } from 'motion/react'
import { ArrowLeft, Check, Minus, Plus } from 'lucide-react'
import { useEffect, useState } from 'react'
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

  function add() {
    if (options.length && !option) return
    cart.add(product!, option, quantity)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1600)
  }

  return (
    <Container className="pt-6 sm:pt-10">
      <Link to="/shop" className="inline-flex h-9 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg">
        <ArrowLeft className="size-4" />
        Cửa hàng
      </Link>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
        <div
          className="grid grid-cols-[64px_1fr] gap-3 sm:gap-4"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
          onTouchEnd={() => setPaused(false)}
        >
          <div className="flex flex-col gap-3">
            {views.map((v, i) => (
              <button
                key={v.label}
                type="button"
                aria-label={v.label}
                onClick={() => {
                  setView(i)
                  setPaused(false)
                }}
                className={cx('image-frame aspect-[3/4] rounded-[14px] border-2 transition-colors', view === i ? 'border-fg' : 'border-transparent')}
              >
                <img src={v.src} alt="" className="size-full object-cover" style={v.style} />
              </button>
            ))}
          </div>
          <div
            className="image-frame relative aspect-[3/4] cursor-zoom-in rounded-image"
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
            <AnimatePresence mode="wait" initial={false}>
              <motion.img
                key={view}
                src={views[view].src}
                alt={product.name}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 size-full object-cover"
                style={views[view].style}
              />
            </AnimatePresence>
            {/* Kính lúp: ô vuông 150 px đi theo con trỏ, phóng to 420% đúng khu vực
                đang trỏ. Viền trong suốt, thêm ánh sáng và bốn góc kính. */}
            {lens && (
              <div
                aria-hidden
                className="pointer-events-none absolute z-20 hidden size-[150px] lg:block"
                style={{ left: `calc(${lens.x}% - 75px)`, top: `calc(${lens.y}% - 75px)` }}
              >
                <div
                  className="absolute inset-0 overflow-hidden rounded-[16px] border border-white/20 shadow-[0_12px_34px_rgba(0,0,0,0.35),0_0_0_1px_rgba(0,0,0,0.06)]"
                  style={{
                    backgroundImage: `url(${views[view].src})`,
                    backgroundSize: '420%',
                    backgroundPosition: `${lens.x}% ${lens.y}%`,
                    backgroundRepeat: 'no-repeat',
                  }}
                >
                  {/* Ánh sáng chéo và quầng sáng trong của thấu kính. */}
                  <div className="absolute inset-0 bg-[linear-gradient(135deg,rgba(255,255,255,0.45)_0%,rgba(255,255,255,0.10)_26%,transparent_52%)]" />
                  <div className="absolute inset-0 shadow-[inset_0_0_22px_rgba(255,255,255,0.40),inset_0_-12px_22px_rgba(0,0,0,0.16)]" />
                </div>
                {/* Bốn góc kính: nét sáng ngắn ở mỗi góc. */}
                <span className="absolute -left-0.5 -top-0.5 size-4 rounded-tl-[14px] border-l-2 border-t-2 border-white/80" />
                <span className="absolute -right-0.5 -top-0.5 size-4 rounded-tr-[14px] border-r-2 border-t-2 border-white/80" />
                <span className="absolute -bottom-0.5 -left-0.5 size-4 rounded-bl-[14px] border-b-2 border-l-2 border-white/80" />
                <span className="absolute -bottom-0.5 -right-0.5 size-4 rounded-br-[14px] border-b-2 border-r-2 border-white/80" />
              </div>
            )}
            {views.length > 1 && (
              <div className="absolute bottom-3 z-30 left-1/2 flex -translate-x-1/2 gap-1.5 rounded-full bg-fg/45 px-2.5 py-1.5 backdrop-blur-sm">
                {views.map((v, i) => (
                  <button
                    key={v.label}
                    type="button"
                    aria-label={`Xem ${v.label}`}
                    aria-current={view === i}
                    onClick={() => {
                      setView(i)
                      setPaused(false)
                    }}
                    className={cx('size-1.5 rounded-full transition-colors', view === i ? 'bg-white' : 'bg-white/50 hover:bg-white/80')}
                  />
                ))}
              </div>
            )}
            {product.badge && (
              <span
                className={cx(
                  'absolute left-4 top-4 z-30 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em]',
                  product.badge === 'Low stock' ? 'bg-accent text-white' : product.badge === 'New' ? 'bg-brand-yellow text-fg' : 'bg-bg/95 text-fg',
                )}
              >
                {badgeLabel(product.badge)}
              </span>
            )}
          </div>
        </div>

        <div className="lg:pt-4">
          <p className="eyebrow"><span className="size-1.5 rounded-full bg-accent" />{categoryLabel(product.category)}</p>
          <h1 className="font-display mt-4 text-[34px] leading-[1.04] sm:text-[46px]">{product.name}</h1>
          <div className="mt-4 flex items-baseline gap-3">
            <p className="text-[22px] font-semibold tabular-nums">{money(product.price)}</p>
            {product.compareAt && <p className="text-[15px] text-faint line-through">{money(product.compareAt)}</p>}
            {product.compareAt && <span className="rounded-[6px] bg-accent-soft px-2 py-0.5 text-[12px] font-semibold text-accent">Tiết kiệm {money(product.compareAt - product.price)}</span>}
          </div>
          <p className="mt-6 text-pretty text-[16px] leading-relaxed text-muted">{product.description}</p>

          {options.length > 0 && (
            <div className="mt-8">
              <div className="flex items-baseline justify-between gap-3">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">
                  Chọn mẫu <span className="font-normal text-accent">*</span>
                </p>
                <p className="text-[13.5px] text-muted">{option ? `Đã chọn: ${option}` : 'Chọn một mẫu để mua'}</p>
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
                        'flex items-center gap-2.5 rounded-[16px] border-2 p-1.5 pr-3 text-left transition-colors',
                        active ? 'border-fg bg-surface-2' : 'border-line hover:border-fg/40',
                      )}
                    >
                      <span className="image-frame size-11 shrink-0 overflow-hidden rounded-[11px]">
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

          <div className="mt-8 grid grid-cols-[144px_1fr] gap-3">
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
          <p className="mt-3 text-[13px] text-faint">Miễn phí giao hàng cho đơn từ 1.500.000₫. Đổi trả 30 ngày.</p>

          <ul className="mt-10 divide-y divide-line border-y border-line">
            {sections.map((s, i) => {
              const isOpen = open === i
              return (
                <li key={s.title}>
                  <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : i)} className="flex h-14 w-full items-center justify-between text-left text-[13px] font-semibold uppercase tracking-[0.12em]">
                    {s.title}
                    {isOpen ? <Minus className="size-4 text-muted" /> : <Plus className="size-4 text-muted" />}
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }} className="overflow-hidden">
                        <ul className="flex flex-col gap-1.5 pb-5 text-[14.5px] leading-relaxed text-muted">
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
      </div>

      <section className="pt-24 sm:pt-32">
        <h2 className="font-display text-[32px] sm:text-[42px]">Có thể bạn cũng thích</h2>
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-4 lg:gap-x-6">
          {related.map((p, i) => (
            <ProductCard key={p.slug} product={p} index={i} />
          ))}
        </div>
      </section>
    </Container>
  )
}
