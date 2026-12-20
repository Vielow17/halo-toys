import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowRight, ArrowUpRight, BadgeCheck, Headphones, RefreshCcw, Search, Truck } from 'lucide-react'
import { useRef, useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router'

import { categories, featured, newArrivals } from '../../data/products'
import { asset } from '../../lib/asset'
import { ProductCard } from '../components/ProductCard'
import { ArrowPill, ButtonLink, Container, CountUp, Marquee, Reveal, SectionTitle } from '../components/ui'

const ease = [0.22, 1, 0.36, 1] as const

const heroWords = ['LẮP GHÉP', 'SÁNG TẠO', 'BỀN BỈ', 'CHO MỌI LỨA TUỔI']

export function Home() {
  const navigate = useNavigate()
  const [query, setQuery] = useState('')
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 80])
  const imageScale = useTransform(scrollYProgress, [0, 1], [1, 1.07])

  function search(e: FormEvent) {
    e.preventDefault()
    const q = query.trim()
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop')
  }

  return (
    <>
      {/* Hero */}
      <section ref={heroRef} className="relative -mt-[76px] overflow-hidden bg-[radial-gradient(120%_90%_at_78%_0%,#dcdce2_0%,#efeff2_42%,#ffffff_100%)] pt-[100px] sm:pt-[120px]">
        {/* Quầng sáng màu mềm phía sau ảnh. */}
        <div aria-hidden className="pointer-events-none absolute right-[-6%] top-[4%] hidden h-[620px] w-[620px] lg:block">
          <div className="absolute left-[16%] top-[8%] size-[340px] rounded-full bg-[radial-gradient(circle_at_35%_30%,#ff8a3d,#e0241c_55%,transparent_72%)] opacity-30 blur-3xl" />
          <div className="absolute left-[40%] top-[36%] size-[380px] rounded-full bg-[radial-gradient(circle_at_50%_50%,#ffce00,#ff8a3d_50%,transparent_72%)] opacity-25 blur-3xl" />
          <div className="absolute left-[2%] top-[48%] size-[280px] rounded-full bg-[radial-gradient(circle_at_50%_50%,#8b5cf6,#c084fc_55%,transparent_72%)] opacity-20 blur-3xl" />
        </div>

        <Container className="relative pb-10 sm:pb-14">
          <div className="grid items-center gap-12 lg:grid-cols-[1.02fr_1fr] lg:gap-10">
            <div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease }}
                className="glass inline-flex items-center gap-2 rounded-full px-4 py-2 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-fg shadow-soft"
              >
                <span className="size-1.5 rounded-full bg-accent" />
                Bộ sưu tập 2026 đã có mặt
              </motion.p>

              <h1 className="font-display mt-6 text-[44px] leading-[0.98] sm:text-[58px] lg:text-[60px] xl:text-[68px]">
                {['Xếp từng viên gạch,', 'mở cả thế giới'].map((line, i) => (
                  <span key={line} className="-mb-[0.1em] block overflow-hidden pb-[0.1em]">
                    <motion.span className="block" initial={{ y: '105%' }} animate={{ y: 0 }} transition={{ duration: 0.9, delay: 0.08 + i * 0.12, ease }}>
                      {line}
                    </motion.span>
                  </span>
                ))}
              </h1>

              <motion.p initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.42, ease }} className="mt-6 max-w-md text-[15.5px] leading-relaxed text-muted">
                Đồ chơi lắp ghép cho trẻ em và người lớn còn thích xây dựng. Chọn lọc kỹ, giao trong 24 giờ tại nội thành, đổi trả trong 30 ngày.
              </motion.p>

              {/* Thanh tìm kiếm kính mờ, giống thanh tìm kiếm trong ảnh mẫu. */}
              <motion.form
                onSubmit={search}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.5, ease }}
                role="search"
                className="glass mt-8 flex h-14 max-w-md items-center gap-2 rounded-full py-2 pl-5 pr-2 shadow-soft"
              >
                <Search className="size-[18px] shrink-0 text-muted" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Tìm xe, mô hình, quà tặng…"
                  aria-label="Tìm sản phẩm"
                  className="h-full min-w-0 flex-1 bg-transparent text-[14.5px] text-fg outline-none placeholder:text-muted"
                />
                <button type="submit" aria-label="Tìm kiếm" className="grid size-10 shrink-0 place-items-center rounded-full bg-fg text-white transition-colors hover:bg-accent">
                  <ArrowRight className="size-4" />
                </button>
              </motion.form>

              <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7, delay: 0.6, ease }} className="mt-7 flex flex-wrap items-center gap-3">
                <ArrowPill to="/shop">Khám phá cửa hàng</ArrowPill>
                <ButtonLink to="/about" size="lg" variant="secondary">
                  Về HaLo Toys
                </ButtonLink>
              </motion.div>

              <motion.dl initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.8, delay: 0.72 }} className="mt-11 flex flex-wrap items-center gap-x-10 gap-y-4">
                {[
                  { value: 1000, suffix: '+', label: 'bộ lắp ghép' },
                  { value: 4.9, decimals: 1, suffix: '/5', label: 'từ 2.300 đánh giá' },
                  { value: 24, suffix: 'h', label: 'giao nội thành' },
                ].map((s) => (
                  <div key={s.label}>
                    <dt className="text-[26px] font-semibold tracking-[-0.04em]">
                      <CountUp to={s.value} decimals={s.decimals} suffix={s.suffix} />
                    </dt>
                    <dd className="mt-1 text-[10.5px] font-medium uppercase tracking-[0.14em] text-muted">{s.label}</dd>
                  </div>
                ))}
              </motion.dl>
            </div>

            {/* Ảnh chính nổi, có thẻ thông số kính mờ. */}
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.15, ease }}
              className="relative mx-auto w-full max-w-[560px] lg:max-w-none"
            >
              <motion.div style={{ y: imageY, scale: imageScale }} className="relative">
                <div className="image-frame relative aspect-[4/4.15] overflow-hidden rounded-[40px] border border-white/70 shadow-card">
                  <img src={asset('/images/hero.jpg')} alt="Các mô hình lắp ghép nhiều màu trên nền trắng" className="size-full object-cover" fetchPriority="high" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_10_12/0.28),transparent_38%)]" />
                </div>

                <motion.span
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                  className="glass absolute right-4 top-4 inline-flex items-center gap-2 rounded-full px-4 py-2.5 text-[10.5px] font-semibold uppercase tracking-[0.14em] shadow-soft sm:right-5 sm:top-5"
                >
                  <BadgeCheck className="size-3.5 text-accent" />
                  Kiểm tra từng bộ
                </motion.span>

                <motion.span
                  animate={{ y: [0, 7, 0] }}
                  transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
                  className="glass absolute left-4 top-[38%] hidden items-center gap-2.5 rounded-full py-2 pl-2.5 pr-4 text-[11px] font-semibold shadow-soft sm:left-[-18px] sm:inline-flex"
                >
                  <span className="grid size-8 place-items-center rounded-full bg-fg text-white">
                    <span className="text-[13px]">★</span>
                  </span>
                  <span>
                    <span className="block text-[12.5px] leading-tight">4,9/5</span>
                    <span className="block text-[10px] font-medium uppercase tracking-[0.12em] text-muted">2.300 đánh giá</span>
                  </span>
                </motion.span>

                <Link
                  to="/product/sieu-xe-f1-velocity"
                  className="glass group absolute bottom-4 left-4 right-4 flex items-center gap-3 rounded-[22px] p-2 pr-4 shadow-soft transition-colors hover:border-white sm:bottom-5 sm:left-5 sm:right-auto sm:pr-6"
                >
                  <span className="image-frame size-12 shrink-0 rounded-[16px]">
                    <img src={asset('/images/f1-001-1.jpg')} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-110" />
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate text-[13.5px] font-semibold">Siêu xe F1 Velocity</span>
                    <span className="text-[12px] text-muted">650.000₫ · 1:8</span>
                  </span>
                  <span className="ml-auto grid size-9 shrink-0 place-items-center rounded-full bg-fg text-white transition-colors group-hover:bg-accent">
                    <ArrowUpRight className="size-4" />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </div>

          {/* Thẻ số thứ tự 01 */}
          <Reveal delay={0.1}>
            <div className="glass mt-14 grid gap-6 rounded-[30px] px-6 py-7 shadow-soft sm:px-9 lg:mt-16 lg:grid-cols-[110px_1fr_1.25fr_auto] lg:items-center lg:gap-10">
              <p className="text-[54px] font-light leading-none tracking-[-0.05em] sm:text-[64px]">01</p>
              <div>
                <p className="text-[10.5px] font-medium uppercase tracking-[0.16em] text-muted">Bộ sưu tập 2026</p>
                <p className="mt-3 max-w-[300px] text-[22px] font-medium leading-[1.12] tracking-[-0.03em] sm:text-[26px]">Đồ chơi lắp ghép chọn lọc cho mọi độ tuổi</p>
              </div>
              <p className="max-w-md text-[13.5px] leading-relaxed text-muted">
                HaLo Toys chọn từng bộ thật kỹ: kiểm tem, đếm chi tiết và lắp thử trước khi lên kệ. Từ siêu xe, mô hình thể thao đến món quà trang trí — tất cả đều có hàng sẵn.
              </p>
              <Link to="/shop" aria-label="Xem cửa hàng" className="hidden size-14 place-items-center rounded-full bg-fg text-white transition-colors hover:bg-accent lg:grid">
                <ArrowRight className="size-5" />
              </Link>
            </div>
          </Reveal>
        </Container>

        {/* Dải chữ lớn chạy ngang */}
        <div className="border-y border-line bg-white/60 py-5 backdrop-blur">
          <Marquee speed={30} pauseOnHover>
            {heroWords.map((w) => (
              <span key={w} className="flex items-center whitespace-nowrap text-[30px] font-semibold uppercase tracking-[-0.04em] sm:text-[42px]">
                {w}
                <span className="mx-7 inline-block size-2.5 rounded-full bg-accent sm:mx-10" />
              </span>
            ))}
          </Marquee>
        </div>
      </section>

      {/* Thẻ cam kết */}
      <section className="pt-14 sm:pt-16">
        <Container>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { icon: Truck, title: 'Giao hàng toàn quốc', body: 'Nội thành 24h, tỉnh khác 2–4 ngày' },
              { icon: BadgeCheck, title: 'Kiểm tra từng bộ', body: 'Đếm chi tiết và kiểm tem trước khi gửi' },
              { icon: RefreshCcw, title: 'Đổi trả 30 ngày', body: 'Miễn phí nếu lỗi từ nhà sản xuất' },
              { icon: Headphones, title: 'Tư vấn 9–21h', body: 'Chọn bộ phù hợp độ tuổi' },
            ].map(({ icon: Icon, title, body }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <li className="flex h-full items-start gap-4 rounded-[24px] border border-line bg-white p-5 transition-[transform,box-shadow] duration-300 hover:-translate-y-1 hover:shadow-soft">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-surface-2 text-fg">
                    <Icon className="size-5 stroke-[1.6]" />
                  </span>
                  <div>
                    <p className="text-[11px] font-semibold uppercase tracking-[0.15em]">{title}</p>
                    <p className="mt-1.5 text-[13px] leading-relaxed text-muted">{body}</p>
                  </div>
                </li>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>

      {/* Hàng mới */}
      <section className="pt-20 sm:pt-28">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Vừa về kho"
              title="Hàng mới"
              action={
                <Link to="/shop" className="hidden items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg transition-colors hover:border-fg sm:inline-flex">
                  Xem tất cả
                  <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">
            {newArrivals.slice(0, 4).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} priority={i < 2} />
            ))}
          </div>
        </Container>
      </section>

      {/* Danh mục */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle eyebrow="Danh mục" title="Chọn theo sở thích" />
          </Reveal>
          <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-3 lg:gap-5">
            {categories.map((c, i) => (
              <Reveal key={c.key} delay={i * 0.08}>
                <Link to={`/shop?category=${c.key}`} className="group image-frame relative block aspect-[4/5] rounded-[30px] border border-white/70 shadow-soft">
                  <img src={c.image} alt={c.label} className="size-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.06]" />
                  <div aria-hidden className="absolute inset-0 bg-[linear-gradient(to_top,rgb(10_10_12/0.35),transparent_45%)]" />
                  <div className="glass absolute inset-x-3 bottom-3 flex items-end justify-between rounded-[22px] p-4 sm:inset-x-4 sm:bottom-4 sm:p-5">
                    <div>
                      <p className="text-[10.5px] font-semibold tabular-nums tracking-[0.16em] text-muted">{String(i + 1).padStart(2, '0')}</p>
                      <p className="mt-1.5 text-[20px] font-semibold tracking-[-0.03em]">{c.label}</p>
                      <p className="mt-1 text-[13px] text-muted">{c.blurb}</p>
                    </div>
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-fg text-white transition-colors group-hover:bg-accent">
                      <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* Câu chuyện thương hiệu */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <div className="grid items-center gap-8 overflow-hidden rounded-[36px] border border-line bg-white p-5 shadow-soft sm:p-8 lg:grid-cols-[1fr_1.05fr] lg:gap-14 lg:p-12">
            <Reveal>
              <p className="eyebrow rounded-full border border-line px-3.5 py-1.5">
                <span className="size-1.5 rounded-full bg-accent" />
                Về HaLo Toys
              </p>
              <h2 className="font-display mt-5 text-balance text-[34px] sm:text-[46px]">Một cửa hàng nhỏ ở Quảng Ninh, chọn từng bộ thật kỹ</h2>
              <p className="mt-6 text-pretty text-[15.5px] leading-relaxed text-muted">
HaLo Toys bắt đầu năm 2026 tại Quảng Ninh từ một cửa hàng nhỏ và một niềm tin: chỉ bán những bộ mình đã tự lắp. Mỗi sản phẩm đều được kiểm tra tem, số chi tiết và độ tuổi phù hợp trước khi lên kệ — để bố mẹ yên tâm, còn con thì chỉ việc mở hộp.
              </p>
              <ButtonLink to="/about" variant="secondary" className="mt-8">
                Đọc câu chuyện
                <ArrowRight />
              </ButtonLink>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-[28px] bg-[radial-gradient(120%_100%_at_20%_0%,#f6f6f8_0%,#e3e3e8_60%,#d6d6dc_100%)] p-7 sm:p-10">
                <div aria-hidden className="pointer-events-none absolute -right-16 -top-16 size-64 rounded-full bg-[radial-gradient(circle_at_40%_40%,#ffce00,#ff8a3d_55%,transparent_72%)] opacity-30 blur-3xl" />
                <img src={asset('/logo.webp')} alt="Logo HaLo Toys" className="relative mx-auto w-full max-w-[340px]" width={380} height={253} />
                <div className="relative mt-9 grid grid-cols-3 gap-4 border-t border-fg/10 pt-6 text-center">
                  {[
                    { value: 2026, label: 'năm thành lập', raw: true },
                    { value: 12, suffix: 'K+', label: 'khách hàng' },
                    { value: 4.9, label: 'đánh giá', raw: true, text: '4,9/5' },
                  ].map((s) => (
                    <div key={s.label}>
                      <p className="text-[24px] font-semibold tracking-[-0.04em] sm:text-[28px]">
                        {'text' in s ? s.text : s.raw ? s.value : <CountUp to={s.value} suffix={s.suffix ?? ''} />}
                      </p>
                      <p className="mt-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted">{s.label}</p>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Bán chạy */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <SectionTitle
              eyebrow="Được chọn nhiều nhất"
              title="Bán chạy"
              action={
                <Link to="/shop" className="hidden items-center gap-2 rounded-full border border-line-strong bg-white px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg transition-colors hover:border-fg sm:inline-flex">
                  Xem tất cả
                  <ArrowRight className="size-4" />
                </Link>
              }
            />
          </Reveal>
          <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-3">
            {featured.slice(0, 6).map((p, i) => (
              <ProductCard key={p.slug} product={p} index={i} />
            ))}
          </div>
          <div className="mt-12 flex justify-center">
            <ArrowPill to="/shop" variant="light">
              Xem toàn bộ sản phẩm
            </ArrowPill>
          </div>
        </Container>
      </section>

      {/* Khối kêu gọi */}
      <section className="pt-24 sm:pt-32">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[36px] bg-fg px-7 py-14 text-white sm:px-12 sm:py-16">
              <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 size-80 rounded-full bg-[radial-gradient(circle_at_40%_40%,#ffce00,#e0241c_60%,transparent_74%)] opacity-50 blur-3xl" />
              <div aria-hidden className="pointer-events-none absolute -bottom-28 left-[20%] size-72 rounded-full bg-[radial-gradient(circle_at_50%_50%,#8b5cf6,#c084fc_55%,transparent_74%)] opacity-30 blur-3xl" />
              <div className="relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
                <div>
                  <p className="inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/70">
                    <span className="size-1.5 rounded-full bg-brand-yellow" />
                    Sẵn hàng giao ngay
                  </p>
                  <h2 className="font-display mt-5 max-w-xl text-balance text-[36px] leading-[1] sm:text-[52px]">Sẵn sàng mở hộp cho bộ tiếp theo?</h2>
                </div>
                <ArrowPill to="/shop" variant="light">
                  Chọn bộ ngay
                </ArrowPill>
              </div>
            </div>
          </Reveal>
        </Container>
      </section>
    </>
  )
}
