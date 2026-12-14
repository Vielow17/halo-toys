import { asset } from '../../lib/asset'
import { ButtonLink, Container, Reveal } from '../components/ui'

export function About() {
  return (
    <Container className="pt-10 sm:pt-16">
      <div className="max-w-3xl">
        <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-accent">Về HaLo Toys</p>
        <h1 className="font-display mt-3 text-balance text-[38px] leading-[1.02] sm:text-[56px]">Cửa hàng đồ chơi lắp ghép cho những người thích tự tay xây</h1>
      </div>
      <Reveal className="image-frame mt-12 aspect-[16/9] rounded-[24px]">
        <img src={asset('/images/hero.jpg')} alt="Các mô hình lắp ghép trên nền trắng" className="size-full object-cover" />
      </Reveal>
      <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_2fr]">
        <Reveal>
          <p className="text-[24px] font-bold leading-[1.15] tracking-[-0.03em]">Bắt đầu từ 2016, với một kệ hàng và niềm tin vào đồ chơi tử tế.</p>
        </Reveal>
        <Reveal delay={0.1} className="flex flex-col gap-5 text-[16.5px] leading-relaxed text-muted">
          <p>
            HaLo Toys mở cửa lần đầu ở Sài Gòn với vài chục bộ lắp ghép và một nguyên tắc đơn giản: chỉ bán những gì mình đã tự lắp và thấy thật sự đáng tiền.
          </p>
          <p>
            Chín năm sau, chúng tôi vẫn làm đúng như vậy. Mỗi bộ hàng về đều được kiểm tem, đếm chi tiết và thử ráp một lượt. Những bộ thiếu phụ kiện sẽ không lên kệ.
          </p>
          <p>
            Chúng tôi tin đồ chơi tốt không cần phải ồn ào. Nó chỉ cần đủ chi tiết để trẻ con kiên nhẫn, đủ mở để người lớn sáng tạo, và đủ bền để ở lại qua nhiều thế hệ trong nhà.
          </p>
          <ButtonLink to="/shop" className="mt-2 self-start">
            Xem các bộ đang có
          </ButtonLink>
        </Reveal>
      </div>
      <dl className="mt-20 grid gap-8 border-t border-line pt-10 sm:grid-cols-4">
        {[
          ['Từ năm', '2016'],
          ['Bộ đã kiểm tra', '1.000+'],
          ['Khách hàng', '12.000+'],
          ['Đổi trả', '30 ngày'],
        ].map(([label, value]) => (
          <div key={label}>
            <dt className="text-[13px] text-muted">{label}</dt>
            <dd className="mt-2 text-[34px] font-bold leading-none tracking-[-0.03em]">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-16">
        <p className="max-w-2xl text-[16.5px] leading-relaxed text-muted">
          HaLo Toys chuyên sỉ lẻ đồ chơi toàn quốc. Mọi đơn lẻ, báo giá sỉ và tư vấn chọn bộ đều nhận qua điện thoại, Zalo hoặc tin nhắn — chọn cách bạn thấy tiện nhất.
        </p>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-card border border-line bg-surface p-6">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Cửa hàng</p>
            <p className="mt-2 text-[15px] font-semibold">96B Lý Tự Trọng</p>
            <p className="mt-1 text-[13.5px] text-muted">Móng Cái 1, Quảng Ninh, Việt Nam</p>
          </div>
          <a href="tel:+84393633633" className="rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Điện thoại</p>
            <p className="mt-2 text-[15px] font-semibold">0393 633 633</p>
            <p className="mt-1 text-[13.5px] text-muted">Gọi trực tiếp để đặt hàng</p>
          </a>
          <a href="https://zalo.me/0393633633" target="_blank" rel="noreferrer" className="rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent">
            <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Zalo</p>
            <p className="mt-2 text-[15px] font-semibold">0393 633 633</p>
            <p className="mt-1 text-[13.5px] text-muted">Nhắn tin đặt hàng, báo giá sỉ</p>
          </a>
        </div>
        <p className="mt-10 text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">Theo dõi HaLo Toys</p>
        <div className="mt-3 grid gap-4 sm:grid-cols-3">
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
              className="rounded-card border border-line bg-surface p-6 transition-colors hover:border-accent"
            >
              <p className="text-[13px] font-semibold uppercase tracking-[0.08em] text-muted">{title}</p>
              <p className="mt-2 text-[15px] font-semibold">{value}</p>
              <p className="mt-1 text-[13.5px] text-muted">{note}</p>
            </a>
          ))}
        </div>
      </div>
    </Container>
  )
}
