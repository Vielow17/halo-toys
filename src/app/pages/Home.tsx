import { motion } from 'motion/react'
import { ArrowDown, ArrowRight, BadgeCheck, Headphones, RefreshCcw, Truck } from 'lucide-react'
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
      <section className="relative overflow-hidden pt-10 sm:pt-16 lg:pt-20">
        {/* Mảng màu mềm phía sau ảnh, gợi phong cách mẫu tham khảo. */}
        <div aria-hidden className="pointer-events-none absolute right-[-10%] top-[-8%] hidden h-[680px] w-[680px] lg:block">
          <div className="absolute left-[18%] top-[6%] size-[380px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a3d,#e0241c_55%,transparent_72%)] opacity-45 blur-3xl" />
          <div className="absolute left-[42%] top-[34%] size-[420px] rounded-full bg-[radial-gradient(circle_at_50%_50%,#ffce00,#ff8a3d_50%,transparent_72%)] opacity-35 blur-3xl" />
          <div className="absolute left-[4%] top-[46%] size-[300px] rounded-full bg-[radial-gradient(circle_at_50%_50%,#8b5cf6,#c084fc_55%,transparent_72%)] opacity-25 blur-3xl" />
        </div>

        <Container className="relative">
          <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
            <div>
              <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }} className="eyebrow">
                <span className="size-1.5 rounded-full bg-accent" />
                Bộ sưu tập 2026 đã có mặt
              </motion.p>
              <h1 className="font-display mt-6 text-[42px] leading-[1.02] sm:text-[54px] lg:text-[56px] xl:text-[64px]">
                {['Xếp từng viên gạch,', 'mở cả thế giới'].map((line, i) => (
                  <span key={line} className="block overflow-hidden pb-[0.12em] -mb-[0.12em]">
                    <motion.span className="block" initial={{ y: '100%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.1 + i * 0.12, ease }}>
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>
              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.45, ease }} className="mt-7 max-w-sm text-[15.5px] leading-relaxed text-muted">
                Đồ chơi lắp ghép chính hãng cho trẻ em và người lớn còn thích xây dựng. Chọn lọc kỹ, giao trong 24 giờ tại nội thành, đổi trả trong 30 ngày.
              </motion.p>
              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.55, ease }} className="mt-9 flex flex-col gap-3 sm:flex-row">
                <ButtonLink to="/shop" size="lg" variant="secondary" className="w-full sm:w-auto">
                  Khám phá cửa hàng
                  <ArrowRight />
                </ButtonLink>
                <ButtonLink to="/about" size="lg" className="w-full sm:w-auto">
                  Về HaLo Toys
                </ButtonLink>
              </motion.div>
              <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.7 }} className="mt-12 flex flex-wrap items-center gap-x-10 gap-y-4 border-t border-line pt-6">
                {[
                  ['1.000+', 'bộ lắp ghép'],
                  ['4,9/5', 'từ 2.300 đánh giá'],
                  ['24h', 'giao nội thành'],
                ].map(([value, label]) => (
                  <div key={label}>
                    <dt className="text-[24px] font-normal tracking-[-0.03em]">{value}</dt>
                    <dd className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted">{label}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            <motion.div initial={{ opacity: 0, scale: 0.98, y: 16 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1.1, delay: 0.2, ease }} className="relative mx-auto w-full max-w-[560px] lg:max-w-none">
              <div className="image-frame relative aspect-[4/4.4] rounded-[36px]">
                <img src={asset('/images/hero.jpg')} alt="Các mô hình lắp ghép nhiều màu trên nền trắng" className="size-full object-cover" fetchPriority="high" />
              </div>
              <Link
                to="/product/sieu-xe-f1-velocity"
                className="absolute bottom-5 left-5 flex items-center gap-3 rounded-full border border-line bg-bg/95 py-1.5 pl-1.5 pr-5 text-[13px] shadow-soft backdrop-blur transition-colors hover:border-fg"
              >
                <span className="image-frame size-11 shrink-0 rounded-full">
                  <img src={asset('/images/f1-001-1.jpg')} alt="" className="size-full object-cover" />
                </span>
                <span>
                  <span className="block font-medium">Siêu xe F1 Velocity</span>
                  <span className="text-[12px] text-muted">650.000₫</span>
                </span>
                <ArrowRight className="size-4 text-muted" />
              </Link>
              <span className="absolute right-5 top-5 inline-flex items-center gap-1.5 rounded-full border border-line bg-bg/95 px-3.5 py-2 text-[10.5px] font-semibold uppercase tracking-[0.14em] shadow-soft backdrop-blur">
                <BadgeCheck className="size-3.5 text-accent" />
                Chính hãng
              </span>
              <span className="absolute -bottom-5 right-8 hidden items-center gap-2 rounded-full bg-fg px-5 py-3 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-bg shadow-soft sm:inline-flex">
                <ArrowDown className="size-3.5" />
                Xem thêm
              </span>
            </motion.div>
          </div>

          {/* Thẻ số thứ tự giống mẫu tham khảo: số lớn, nhãn nhỏ, mô tả bên phải. */}
          <Reveal delay={0.1}>
            <div className="mt-16 grid gap-6 rounded-[28px] border border-line px-6 py-7 sm:px-9 lg:mt-20 lg:grid-cols-[110px_1fr_1.25fr_auto] lg:items-center lg:gap-10">
              <p className="text-[54px] font-light leading-none tracking-[-0.04em] sm:text-[64px]">01</p>
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">Bộ sưu tập 2026</p>
                <p className="mt-3 max-w-[300px] text-[22px] leading-[1.12] tracking-[-0.03em] sm:text-[26px]">Đồ chơi lắp ghép chọn lọc cho mọi độ tuổi</p>
              </div>
              <p className="max-w-md text-[13.5px] leading-relaxed text-muted">
                HaLo Toys chọn từng bộ thật kỹ: kiểm tem, đếm chi tiết và lắp thử trước khi lên kệ. Từ siêu xe, mô hình thể thao đến món quà trang trí — tất cả đều có hàng sẵn.
              </p>
              <Link to="/shop" aria-label="Xem cửa hàng" className="hidden size-14 place-items-center rounded-full border border-line-strong text-fg transition-colors hover:border-fg hover:bg-fg hover:text-bg lg:grid">
                <ArrowRight className="size-5" />
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* Trust strip */}
      <section className="pt-16 sm:pt-20">
        <Container>
          <ul className="grid gap-8 border-y border-line py-9 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: 'Giao nhanh 24h', body: 'Nội thành TP.HCM và Hà Nội' },
              { icon: BadgeCheck, title: 'Hàng chính hãng', body: 'Kiểm định tem và mã sản phẩm' },
              { icon: RefreshCcw, title: 'Đổi trả 30 ngày', body: 'Miễn phí nếu lỗi từ nhà sản xuất' },
              { icon: Headphones, title: 'Tư vấn 9–21h', body: 'Chọn bộ phù hợp độ tuổi' },
            ].map(({ icon: Icon, title, body }) => (
              <li key={title} className="flex items-start gap-4">
                <Icon className="mt-0.5 size-5 shrink-0 stroke-[1.4] text-fg" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.16em]">{title}</p>
                  <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{body}</p>
                </div>
              </li>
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
                <Link to="/shop" className="hidden items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted transition-colors hover:text-fg sm:inline-flex">
                  Xem tất cả
                  <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:gap-x-7">
            {newArrivals.slice(0, 4).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      {/* Categories */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Danh mục" title="Chọn theo sở thích" />
          </Reveal>
          <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-6">
            {categories.map((c, i) => (
              <Reveal key={c.key} delay={i * 0.08}>
                <Link to={`/shop?category=${c.key}`} className="group image-frame relative block aspect-[4/5] rounded-[26px]">
                  <img src={c.image} alt={c.label} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" />
                  <div className="absolute inset-x-4 bottom-4 flex items-end justify-between rounded-[20px] border border-line/70 bg-bg/95 p-5">
                    <div>
                      <p className="text-[10.5px] font-medium tabular-nums tracking-[0.16em] text-muted">{String(i + 1).padStart(2, '0')}</p>
                      <p className="mt-1.5 text-[19px] font-medium tracking-[-0.02em]">{c.label}</p>
                      <p className="mt-1 text-[13px] text-muted">{c.blurb}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full border border-line-strong text-fg transition-all group-hover:border-fg group-hover:bg-fg group-hover:text-bg">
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
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="grid items-center gap-10 rounded-[32px] border border-line p-6 sm:p-10 lg:grid-cols-[1fr_1.05fr] lg:gap-16 lg:p-14">
            <Reveal className="order-2 lg:order-1">
              <p className="eyebrow">
                <span className="size-1.5 rounded-full bg-accent" />
                Về HaLo Toys
              </p>
              <h2 className="font-display mt-5 text-balance text-[36px] leading-[1.04] sm:text-[46px]">Một cửa hàng nhỏ, chọn từng bộ thật kỹ</h2>
              <p className="mt-6 text-pretty text-[15.5px] leading-relaxed text-muted">
                Chúng tôi chỉ bán những bộ mình đã tự lắp. Mỗi sản phẩm đều được kiểm tra tem, số chi tiết và độ tuổi phù hợp trước khi lên kệ — để bố mẹ yên tâm, còn con thì chỉ việc mở hộp.
              </p>
              <ButtonLink to="/about" variant="secondary" className="mt-9">
                Đọc câu chuyện
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.1} className="order-1 lg:order-2">
              <div className="relative overflow-hidden rounded-[26px] bg-surface p-8 sm:p-12">
                <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle_at_40%_40%,#ffce00,#ff8a3d_55%,transparent_72%)] opacity-30 blur-3xl" />
                <img src={asset('/logo.webp')} alt="Logo HaLo Toys" className="relative mx-auto w-full max-w-[360px]" width={380} height={253} />
                <div className="relative mt-10 grid grid-cols-3 gap-4 border-t border-line pt-7 text-center">
                  {[
                    ['2016', 'năm thành lập'],
                    ['12.000+', 'khách hàng'],
                    ['9', 'thương hiệu'],
                  ].map(([value, label]) => (
                    <div key={label}>
                      <p className="text-[24px] font-normal tracking-[-0.03em]">{value}</p>
                      <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Bestsellers */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Được chọn nhiều nhất" title="Bán chạy" />
          </Reveal>
          <div className="mt-12 grid grid-cols-2 gap-x-4 gap-y-12 lg:grid-cols-3 lg:gap-x-7">
            {featured.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
          <div className="mt-16 flex justify-center">
            <ButtonLink to="/shop" variant="secondary" size="lg">
              Xem toàn bộ sản phẩm
            </ButtonLink>
          </div>
        </Container>
      </section>
    </>
  )
}
