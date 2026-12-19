import { motion } from 'motion/react'
import { useState } from 'react'
import { Link } from 'react-router'

import { money, useCart } from '../lib/cart'
import { cx } from '../lib/cx'
import { badgeLabel, type Product } from '../../data/products'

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
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -6% 0px' }}
      transition={{ duration: 0.7, delay: (index % 4) * 0.07, ease: [0.22, 1, 0.36, 1] }}
      className="group"
    >
      <Link to={`/product/${product.slug}`} className="block">
        <div className="image-frame relative aspect-[3/4] rounded-image">
          <img
            src={product.image}
            alt={product.name}
            loading={priority ? 'eager' : 'lazy'}
            className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
          />
          {product.badge && (
            <span
              className={cx(
                'absolute left-3 top-3 rounded-[8px] px-2.5 py-1 text-[12px] font-semibold backdrop-blur',
                product.badge === 'Low stock' ? 'bg-accent text-white' : product.badge === 'New' ? 'bg-brand-yellow text-fg' : 'bg-surface/95 text-fg',
              )}
            >
              {badgeLabel(product.badge)}
            </span>
          )}
          <button
            type="button"
            onClick={quickAdd}
            className={cx(
              'absolute inset-x-3 bottom-3 h-11 translate-y-2 rounded-[10px] bg-fg text-[14px] font-semibold text-bg opacity-0 transition-[opacity,transform,background-color] duration-300 hover:bg-accent group-hover:translate-y-0 group-hover:opacity-100 focus-visible:translate-y-0 focus-visible:opacity-100',
              added && 'bg-accent hover:bg-accent',
            )}
          >
            {hasOptions ? 'Chọn mẫu' : added ? 'Đã thêm vào giỏ' : 'Thêm vào giỏ'}
          </button>
        </div>
        <div className="mt-3.5 flex items-start justify-between gap-3">
          <div className="min-w-0">
            <h3 className="line-clamp-2 text-[15px] font-semibold leading-[1.25]">{product.name}</h3>
            <p className="mt-0.5 truncate text-[13px] text-muted">{product.short}</p>
          </div>
          <p className="shrink-0 text-[14.5px] font-medium tabular-nums">
            {product.compareAt && <span className="mr-2 text-[13px] font-normal text-faint line-through">{money(product.compareAt)}</span>}
            {money(product.price)}
          </p>
        </div>
      </Link>
    </motion.article>
  )
}
