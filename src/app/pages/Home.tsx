import { motion } from 'motion/react'
import { ArrowRight, BadgeCheck, Headphones, RefreshCcw, Truck } from 'lucide-react'
import { Link } from 'react-router'

import { categories, featured, newArrivals } from '../../data/products'
import { asset } from '../../lib/asset'
import { ProductCard } from '../components/ProductCard'
import { ButtonLink, Container, Reveal, SectionTitle } from '../components/ui'

const ease = [0.22, 1, 0.36, 1] as const

export function Home() {
  return (
    <>
      {/* Hero */}
      <section className="pt-10 sm:pt-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1fr_1.02fr] lg:gap-14">
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="inline-flex items-center gap-2 rounded-full bg-surface-2 px-3 py-1 text-[12.5px] font-medium text-muted">
                <span className="size-1.5 rounded-full bg-accent" />
                Bộ sưu tập 2026 đã có mặt
              </motion.p>
              <h1 className="font-display mt-5 text-[44px] leading-[0.98] sm:text-[64px] lg:text-[72px]">
                {['Xếp từng viên gạch,', 'mở cả thế giới'].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.14em] -mb-[0.14em]">
                    <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}>
                      {i === 1 ? <>mở cả <span className="text-accent">thế giới</span></> : line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }} className="mt-6 max-w-md text-[16.5px] leading-relaxed text-muted">
                Đồ chơi lắp ghép chính hãng cho trẻ em và người lớn còn thích xây dựng. Chọn lọc kỹ, giao trong 24 giờ tại nội thành, đổi trả trong 30 ngày.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }} className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/shop" size="lg" className="w-full sm:w-auto">
                  Khám phá cửa hàng
                  <ArrowRight />
                </ButtonLink>
                <ButtonLink to="/about" size="lg" variant="secondary" className="w-full sm:w-auto">
                  Về HaLo Toys
                </ButtonLink>
              </motion.div>
              <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 border-t border-line pt-6">
                {[
                  ['1.000+', 'bộ lắp ghép'],
                  ['4,9/5', 'từ 2.300 đánh giá'],
                  ['24h', 'giao nội thành'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-[20px] font-bold tracking-[-0.02em]">{value}</dt>
                    <dd className="text-[12.5px] text-muted">{label}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.98, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease }} className="relative">
              <div className="image-frame relative aspect-[4/3] rounded-[26px]">
                <img src={asset('/images/hero.jpg')} alt="Các mô hình lắp ghép nhiều màu trên nền trắng" className="size-full object-cover" fetchPriority="high" />
              </div>
              <Link
                to="/product/sieu-xe-f1-velocity"
                className="absolute bottom-4 left-4 flex items-center gap-3 rounded-[14px] border border-line/70 bg-surface/95 py-2 pl-2 pr-4 text-[13px] shadow-soft backdrop-blur transition-colors hover:bg-surface"
              >
                <span className="image-frame size-11 rounded-[10px]">
                  <img src={asset('/images/f1-001-1.jpg')} alt="" className="size-full object-cover" />
                </span>
                <span>
                  <span className="block font-semibold">Siêu xe F1 Velocity</span>
                  <span className="text-muted">650.000₫</span>
                </span>
                <ArrowRight className="size-4 text-muted" />
              </Link>
              <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-bg/95 px-3 py-1.5 text-[12px] font-semibold shadow-soft backdrop-blur">
                <BadgeCheck className="size-4 text-accent" />
                Chính hãng 100%
              </span>
            </motion.div>
          </div>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="pt-16 sm:pt-20">
        <Container>
          <ul className="grid gap-4 rounded-card border border-line bg-surface px-6 py-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {[
              { icon: Truck, title: 'Giao nhanh 24h', body: 'Nội thành TP.HCM và Hà Nội' },
              { icon: BadgeCheck, title: 'Hàng chính hãng', body: 'Kiểm định tem và mã sản phẩm' },
              { icon: RefreshCcw, title: 'Đổi trả 30 ngày', body: 'Miễn phí nếu lỗi từ nhà sản xuất' },
              { icon: Headphones, title: 'Tư vấn 9–21h', body: 'Chọn bộ phù hợp độ tuổi' },
            ].map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <li className="flex items-start gap-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-[10px] bg-bg text-accent shadow-soft">
                    <Icon className="size-4.5" />
                  </span>
                  <div>
                    <p className="text-[14.5px] font-semibold">{title}</p>
                    <p className="mt-0.5 text-[13px] text-muted">{body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* New arrivals */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Vừa về kho"
              title="Hàng mới"
              action={
                <Link to="/shop" className="hidden items-center gap-1.5 text-[14px] font-medium text-muted transition-colors hover:text-fg sm:inline-flex">
                  Xem tất cả
                  <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:gap-x-6">
            {newArrivals.slice(0, 4).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:gap-6">
            {categories.map((c, i) => (
              <Reveal key={c.key} delay={i * 0.08}>
                <Link to={`/shop?category=${c.key}`} className="group image-frame relative block aspect-[4/5] rounded-image">
                  <img src={c.image} alt={c.label} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-[14px] border border-line/60 bg-bg/95 p-4">
                    <div>
                      <p className="text-[17px] font-bold tracking-[-0.02em]">{c.label}</p>
                      <p className="mt-1 text-[13px] text-muted">{c.blurb}</p>
                    </div>
                    <span className="grid size-9 place-items-center rounded-[9px] bg-fg text-bg transition-all group-hover:translate-x-0.5 group-hover:bg-accent">
                      <ArrowRight className="size-4" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Brand story */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <div className="grid items-center gap-10 rounded-[26px] border border-line bg-surface p-6 sm:p-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:p-14">
            <Reveal className="order-2 lg:order-1">
              <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Về HaLo Toys</p>
              <h2 className="font-display mt-3 text-balance text-[34px] leading-[1.05] sm:text-[42px]">Một cửa hàng nhỏ, chọn từng bộ thật kỹ</h2>
              <p className="mt-5 text-pretty text-[16px] leading-relaxed text-muted">
                Chúng tôi chỉ bán những bộ mình đã tự lắp. Mỗi sản phẩm đều được kiểm tra tem, số chi tiết và độ tuổi phù hợp trước khi lên kệ — để bố mẹ yên tâm, còn con thì chỉ việc mở hộp.
              </p>
              <ButtonLink to="/about" variant="secondary" className="mt-8">
                Đọc câu chuyện
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.1} className="order-1 lg:order-2">
              <div className="rounded-[20px] bg-bg p-8 shadow-soft sm:p-10">
                <img src={asset('/logo.webp')} alt="Logo HaLo Toys" className="mx-auto w-full max-w-[380px]" width={380} height={253} />
                <div className="mt-8 grid grid-cols-3 gap-4 border-t border-line pt-6 text-center">
                  {[
                    ['2016', 'năm thành lập'],
                    ['12.000+', 'khách hàng'],
                    ['9', 'thương hiệu'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-[19px] font-bold tracking-[-0.02em]">{value}</p>
                      <p className="mt-0.5 text-[12px] text-muted">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Bestsellers */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Được chọn nhiều nhất" title="Bán chạy" />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-3 lg:gap-x-6">
            {featured.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ButtonLink to="/shop" variant="secondary" size="lg">
              Xem toàn bộ sản phẩm
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
