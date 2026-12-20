import { ArrowUpRight } from 'lucide-react'
import { asset } from '../../lib/asset'
import { ArrowPill, Container, CountUp, Reveal } from '../components/ui'

export function About() {
  return (
    <div className="relative -mt-[76px] bg-[radial-gradient(110%_60%_at_50%_0%,#e3e3e8_0%,#f1f1f3_42%,#ffffff_100%)] pt-[112px] sm:pt-[128px]">
      <Container>
        <div className="max-w-3xl">
          <p className="eyebrow rounded-full border border-line bg-white/70 px-3.5 py-1.5 backdrop-blur">
            <span className="size-1.5 rounded-full bg-accent" />
            Về HaLo Toys
          </p>
          <h1 className="font-display mt-5 text-balance text-[40px] leading-[0.98] sm:text-[62px]">Cửa hàng đồ chơi lắp ghép cho những người thích tự tay xây</h1>
        </div>

        <Reveal className="image-frame mt-11 aspect-[16/9] overflow-hidden rounded-[34px] border border-white/70 shadow-card">
          <img src={asset('/images/hero.jpg')} alt="Các mô hình lắp ghép trên nền trắng" className="size-full object-cover" />
        </Reveal>

        <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16">
          <Reveal>
            <p className="text-[26px] font-medium leading-[1.15] tracking-[-0.035em] sm:text-[30px]">Bắt đầu từ 2026, tại Quảng Ninh, với một kệ hàng và niềm tin vào đồ chơi tử tế.</p>
          </Reveal>
          <Reveal delay={0.1} className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-muted">
            <p>
              HaLo Toys mở cửa lần đầu ở Móng Cái, Quảng Ninh năm 2026 với vài chục bộ lắp ghép và một nguyên tắc đơn giản: chỉ bán những gì mình đã tự lắp và thấy thật sự đáng tiền.
            </p>
            <p>
              Từ những ngày đầu đó, chúng tôi vẫn làm đúng như vậy. Mỗi bộ hàng về đều được kiểm tem, đếm chi tiết và thử ráp một lượt. Những bộ thiếu phụ kiện sẽ không lên kệ.
            </p>
            <p>
              Chúng tôi tin đồ chơi tốt không cần phải ồn ào. Nó chỉ cần đủ chi tiết để trẻ con kiên nhẫn, đủ mở để người lớn sáng tạo, và đủ bền để ở lại qua nhiều thế hệ trong nhà.
            </p>
            <ArrowPill to="/shop" className="mt-2 self-start">
              Xem các bộ đang có
            </ArrowPill>
          </Reveal>
        </div>

        <dl className="mt-16 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {[
            { label: 'Từ năm', raw: '2026' },
            { label: 'Bộ đã kiểm tra', value: 1000, suffix: '+' },
            { label: 'Khách hàng', value: 12, suffix: 'K+' },
            { label: 'Đổi trả', raw: '30 ngày' },
          ].map((s, i) => (
            <Reveal key={s.label} delay={i * 0.06}>
              <div className="h-full rounded-[26px] border border-line bg-white p-6 shadow-soft">
                <dt className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">{s.label}</dt>
                <dd className="mt-3 text-[34px] font-semibold leading-none tracking-[-0.045em]">
                  {s.raw ?? <CountUp to={s.value!} suffix={s.suffix} />}
                </dd>
              </div>
            </Reveal>
          ))}
        </dl>

        <div className="mt-16">
          <p className="max-w-2xl text-[16.5px] leading-relaxed text-muted">
            HaLo Toys chuyên sỉ lẻ đồ chơi toàn quốc. Mọi đơn lẻ, báo giá sỉ và tư vấn chọn bộ đều nhận qua điện thoại, Zalo hoặc tin nhắn — chọn cách bạn thấy tiện nhất.
          </p>
          <div className="mt-7 grid gap-3 sm:grid-cols-3">
            <div className="rounded-[26px] border border-line bg-white p-6">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Cửa hàng</p>
              <p className="mt-2 text-[15.5px] font-semibold">96B Lý Tự Trọng</p>
              <p className="mt-1 text-[13.5px] text-muted">Móng Cái 1, Quảng Ninh, Việt Nam</p>
            </div>
            <a href="tel:+84393633633" className="group rounded-[26px] border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-fg hover:shadow-soft">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Điện thoại</p>
              <p className="mt-2 flex items-center justify-between text-[15.5px] font-semibold">
                0393 633 633
                <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-fg" />
              </p>
              <p className="mt-1 text-[13.5px] text-muted">Gọi trực tiếp để đặt hàng</p>
            </a>
            <a href="https://zalo.me/0393633633" target="_blank" rel="noreferrer" className="group rounded-[26px] border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-fg hover:shadow-soft">
              <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Zalo</p>
              <p className="mt-2 flex items-center justify-between text-[15.5px] font-semibold">
                0393 633 633
                <ArrowUpRight className="size-4 text-muted transition-colors group-hover:text-fg" />
              </p>
              <p className="mt-1 text-[13.5px] text-muted">Nhắn tin đặt hàng, báo giá sỉ</p>
            </a>
          </div>

          <p className="mt-10 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">Theo dõi HaLo Toys</p>
          <div className="mt-3 grid gap-3 sm:grid-cols-3">
            {[
              ['Facebook', "HaLo Toy's", 'Nhắn tin đặt hàng và báo giá sỉ', 'https://www.facebook.com/profile.php?id=61596809412557'],
              ['Instagram', '@halotoys.store', 'Ảnh sản phẩm mới mỗi tuần', 'https://www.instagram.com/halotoys.store/'],
              ['TikTok', '@halotoys.611', 'Video lắp ghép và feedback', 'https://www.tiktok.com/@halotoys.611'],
            ].map(([title, value, note, href]) => (
              <a
                key={title}
                href={href}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[26px] border border-line bg-white p-6 transition-[transform,box-shadow,border-color] duration-300 hover:-translate-y-1 hover:border-fg hover:shadow-soft"
              >
                <p className="flex items-center justify-between text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
                  {title}
                  <ArrowUpRight className="size-4 transition-colors group-hover:text-fg" />
                </p>
                <p className="mt-2 text-[15.5px] font-semibold">{value}</p>
                <p className="mt-1 text-[13.5px] text-muted">{note}</p>
              </a>
            ))}
          </div>
        </div>
      </Container>
    </div>
  )
}
