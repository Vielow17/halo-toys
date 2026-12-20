import { AnimatePresence, motion } from 'motion/react'
import { Search, SlidersHorizontal, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import { useSearchParams } from 'react-router'

import { categoryLabel, categoryLabels, products, type Category } from '../../data/products'
import { ProductCard } from '../components/ProductCard'
import { Button, Container } from '../components/ui'
import { cx } from '../lib/cx'

const categoryOptions: { key: Category; label: string }[] = [
  { key: 'car', label: 'CAR' },
  { key: 'sport', label: 'SPORT' },
  { key: 'decor', label: 'DECOR' },
]
const priceOptions = [
  { key: '', label: 'Mọi mức giá' },
  { key: '0-1000000', label: 'Dưới 1 triệu' },
  { key: '1000000-2000000', label: '1 – 2 triệu' },
  { key: '2000000-', label: 'Trên 2 triệu' },
]
const sortOptions = [
  { key: 'featured', label: 'Nổi bật' },
  { key: 'new', label: 'Mới nhất' },
  { key: 'price-asc', label: 'Giá thấp đến cao' },
  { key: 'price-desc', label: 'Giá cao đến thấp' },
]

// Bỏ dấu tiếng Việt để tìm kiếm dễ hơn.
const plain = (s: string) =>
  s
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/đ/g, 'd')

export function Shop() {
  const [params, setParams] = useSearchParams()
  const [mobileOpen, setMobileOpen] = useState(false)
  const category = params.get('category') ?? ''
  const price = params.get('price') ?? ''
  const sort = params.get('sort') ?? 'featured'
  const q = params.get('q') ?? ''

  function update(next: Record<string, string>) {
    const merged = new URLSearchParams(params)
    for (const [k, v] of Object.entries(next)) v ? merged.set(k, v) : merged.delete(k)
    setParams(merged, { replace: true })
  }

  const list = useMemo(() => {
    let items = products.filter((p) => !category || p.category === category)
    if (q.trim()) {
      const needle = plain(q.trim())
      items = items.filter((p) => plain(`${p.name} ${p.short} ${p.description}`).includes(needle))
    }
    if (price) {
      const [min, max] = price.split('-').map((v) => (v === '' ? undefined : Number(v)))
      items = items.filter((p) => (min === undefined || p.price >= min) && (max === undefined || p.price < max))
    }
    if (sort === 'price-asc') items = [...items].sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') items = [...items].sort((a, b) => b.price - a.price)
    if (sort === 'new') items = [...items].sort((a, b) => (b.badge === 'New' ? 1 : 0) - (a.badge === 'New' ? 1 : 0))
    if (sort === 'featured') items = [...items].sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0))
    return items
  }, [category, price, sort, q])

  const title = q.trim() ? `Kết quả cho “${q.trim()}”` : category && category in categoryLabels ? categoryLabel(category as Category) : 'Tất cả sản phẩm'
  const activeCount = (category ? 1 : 0) + (price ? 1 : 0)

  const filters = (
    <div className="flex flex-col gap-7">
      <FilterGroup label="Danh mục">
        {[{ key: '', label: 'Tất cả' }, ...categoryOptions].map((c) => (
          <FilterOption key={c.key} active={category === c.key} onClick={() => update({ category: c.key })}>
            {c.label}
            <span className="ml-auto text-[12.5px] tabular-nums text-faint">{c.key ? products.filter((p) => p.category === c.key).length : products.length}</span>
          </FilterOption>
        ))}
      </FilterGroup>
      <FilterGroup label="Giá">
        {priceOptions.map((p) => (
          <FilterOption key={p.key} active={price === p.key} onClick={() => update({ price: p.key })}>
            {p.label}
          </FilterOption>
        ))}
      </FilterGroup>
    </div>
  )

  return (
    <div className="relative -mt-[76px] bg-[radial-gradient(110%_70%_at_50%_0%,#e3e3e8_0%,#f1f1f3_45%,#ffffff_100%)] pt-[112px]">
      <Container className="pb-4">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div>
            <p className="eyebrow rounded-full border border-line bg-white/70 px-3.5 py-1.5 backdrop-blur">
              <span className="size-1.5 rounded-full bg-accent" />
              Cửa hàng
            </p>
            <h1 className="font-display mt-4 text-balance text-[36px] sm:text-[52px]">
              {title} <span className="align-middle text-[18px] font-medium tracking-normal text-faint">{list.length}</span>
            </h1>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <label className="glass flex h-11 w-full items-center gap-2 rounded-full px-4 sm:w-64">
              <Search className="size-4 shrink-0 text-muted" />
              <span className="sr-only">Tìm sản phẩm</span>
              <input
                type="search"
                value={q}
                onChange={(e) => update({ q: e.target.value })}
                placeholder="Tìm nhanh…"
                className="h-full min-w-0 flex-1 bg-transparent text-[13.5px] outline-none placeholder:text-muted"
              />
              {q && (
                <button type="button" aria-label="Xoá tìm kiếm" onClick={() => update({ q: '' })} className="text-muted hover:text-fg">
                  <X className="size-4" />
                </button>
              )}
            </label>
            <Button variant="secondary" size="sm" className="h-11 lg:hidden" onClick={() => setMobileOpen(true)}>
              <SlidersHorizontal />
              Bộ lọc{activeCount > 0 && ` (${activeCount})`}
            </Button>
            <label className="relative">
              <span className="sr-only">Sắp xếp</span>
              <select
                value={sort}
                onChange={(e) => update({ sort: e.target.value })}
                className="h-11 appearance-none rounded-full border border-line-strong bg-white/70 pl-5 pr-10 text-[11px] font-semibold uppercase tracking-[0.12em] backdrop-blur focus:border-fg focus:outline-none"
              >
                {sortOptions.map((s) => (
                  <option key={s.key} value={s.key}>
                    {s.label}
                  </option>
                ))}
              </select>
              <svg className="pointer-events-none absolute right-4 top-1/2 size-4 -translate-y-1/2 text-muted" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </label>
          </div>
        </div>

        <div className="mt-9 grid gap-8 lg:grid-cols-[230px_1fr] lg:gap-12">
          <aside className="hidden lg:block">
            <div className="sticky top-28 rounded-[26px] border border-line bg-white p-6 shadow-soft">{filters}</div>
          </aside>
          <div>
            <motion.div layout className="grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-3">
              <AnimatePresence mode="popLayout">
                {list.map((p, i) => (
                  <motion.div key={p.slug} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}>
                    <ProductCard product={p} index={i} />
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
            {list.length === 0 && (
              <div className="rounded-[28px] border border-line bg-white px-6 py-20 text-center">
                <p className="font-display text-[24px] sm:text-[30px]">Chưa có sản phẩm phù hợp</p>
                <p className="mt-2 text-[14px] text-muted">Thử từ khoá khác hoặc xoá bộ lọc.</p>
                <Button variant="secondary" className="mt-6" onClick={() => update({ category: '', price: '', q: '' })}>
                  Xoá bộ lọc
                </Button>
              </div>
            )}
          </div>
        </div>
      </Container>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div className="fixed inset-0 z-50 bg-fg/30 backdrop-blur-[2px] lg:hidden" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setMobileOpen(false)}>
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="absolute inset-x-2 bottom-2 rounded-dialog bg-white p-6 shadow-drawer"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between">
                <p className="text-[20px] font-semibold tracking-[-0.03em]">Bộ lọc</p>
                <button type="button" aria-label="Đóng" onClick={() => setMobileOpen(false)} className="grid size-10 place-items-center rounded-control hover:bg-surface-2">
                  <X className="size-5" />
                </button>
              </div>
              <div className="mt-6">{filters}</div>
              <Button className="mt-8 w-full" onClick={() => setMobileOpen(false)}>
                Xem {list.length} sản phẩm
              </Button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

function FilterGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">{label}</p>
      <ul className="mt-3 flex flex-col gap-0.5">{children}</ul>
    </div>
  )
}

function FilterOption({ active, onClick, children }: { active: boolean; onClick: () => void; children: React.ReactNode }) {
  return (
    <li>
      <button
        type="button"
        onClick={onClick}
        aria-pressed={active}
        className={cx(
          'flex h-9 w-full items-center gap-2 rounded-full px-4 text-left text-[13.5px] transition-colors',
          active ? 'bg-fg font-medium text-white' : 'text-muted hover:bg-surface hover:text-fg',
        )}
      >
        {children}
      </button>
    </li>
  )
}
