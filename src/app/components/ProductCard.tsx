import { motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { useState } from 'react'
import { Link } from 'react-router'

import { badgeLabel, type Product } from '../../data/products'
import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'

export function ProductCard({ product, index = 0, priority }: { product: Product; index?: number; priority?: boolean }) {
  const cart = useCart()
  const [added, setAdded] = useState(false)

  const hasOptions = Boolean(product.options?.length)

  function quickAdd(e: React.MouseEvent) {
    // Sản phẩm có mẫu cần chọn trên trang sản phẩm, không thêm nhanh từ thẻ.
    if (hasOptions) return
    e.preventDefault()
    cart.add(product)
    setAdded(true)
    window.setTimeout(() => setAdded(false), 1400)
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group h-full"
    >
      <Link to={`/product/${product.slug}`} className="block h-full">
        <div className="flex h-full flex-col rounded-[26px] border border-white/80 bg-white p-2.5 shadow-[0_1px_0_rgb(255_255_255/0.9)_inset,0_18px_44px_-32px_rgb(10_10_12/0.4)] transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-1.5 group-hover:shadow-card">
          <div className="image-frame relative aspect-[4/5] rounded-[19px]">
            <img
              src={product.image}
              alt={product.name}
              loading={priority ? 'eager' : 'lazy'}
              className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]"
            />
            {product.badge && (
              <span
                className={cx(
                  'absolute left-3 top-3 rounded-full px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] backdrop-blur',
                  product.badge === 'Low stock' ? 'bg-accent text-white' : 'glass text-fg',
                )}
              >
                {badgeLabel(product.badge)}
              </span>
            )}
            <button
              type="button"
              onClick={quickAdd}
              aria-label={hasOptions ? 'Chọn mẫu' : added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
              title={hasOptions ? 'Chọn mẫu' : added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
              className={cx(
                'absolute bottom-3 right-3 grid size-11 translate-y-0 place-items-center rounded-full bg-fg text-white opacity-100 shadow-soft transition-[opacity,transform,background-color] duration-300 hover:bg-accent active:scale-90 lg:translate-y-2 lg:opacity-0 lg:group-hover:translate-y-0 lg:group-hover:opacity-100 lg:focus-visible:translate-y-0 lg:focus-visible:opacity-100',
                added && 'bg-accent hover:bg-accent',
              )}
            >
              {added ? <span className="text-[13px] font-bold">✓</span> : <Plus className="size-4" />}
            </button>
          </div>
          <div className="flex flex-1 flex-col px-2 pb-1.5 pt-3.5">
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.3] tracking-[-0.02em]">{product.name}</h3>
            <div className="mt-auto flex items-center justify-between gap-2 pt-2.5">
              <span className="min-w-0 truncate rounded-full border border-line px-2.5 py-1 text-[11px] text-muted">{product.short}</span>
              <p className="shrink-0 text-[15px] font-semibold tabular-nums tracking-[-0.02em]">
                {product.compareAt && <span className="mr-1.5 text-[12px] font-normal text-faint line-through">{money(product.compareAt)}</span>}
                {money(product.price)}
              </p>
            </div>
          </div>
        </div>
      </Link>
    </motion.article>
  )
}
