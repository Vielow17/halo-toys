import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link } from 'react-router'

import { Container } from './ui'
import { Logo } from './Nav'

const columns = [
  { title: 'Cửa hàng', links: [['Tất cả sản phẩm', '/shop'], ['CAR', '/shop?category=car'], ['SPORT', '/shop?category=sport'], ['DECOR', '/shop?category=decor'], ['Giới thiệu', '/about']] },
  { title: 'Hỗ trợ', links: [['Giao hàng', '/about'], ['Đổi trả', '/about'], ['Hướng dẫn lắp ghép', '/about'], ['Liên hệ', '/about']] },
  { title: 'HaLo Toys', links: [['Về chúng tôi', '/about'], ['Cửa hàng', '/shop'], ['Tuyển dụng', '/about'], ['Bán buôn', '/about']] },
]

export function Footer() {
  const [email, setEmail] = useState('')
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle')

  async function submit(e: FormEvent) {
    e.preventDefault()
    setState('sending')
    try {
      const response = await fetch('/api/newsletter', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ email }) })
      setState(response.ok ? 'done' : 'error')
    } catch {
      setState('error')
    }
  }

  return (
    <footer className="mt-24 rounded-t-[40px] bg-fg text-white">
      <Container className="py-16 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.3fr_1fr]">
          <div className="max-w-md">
            <h2 className="font-display text-[32px] leading-[1.02] sm:text-[42px]">Nhận bộ sưu tập mới trước ai hết</h2>
            <p className="mt-3 text-[15px] leading-relaxed text-white/60">Mỗi tháng một email: bộ mới, mẹo lắp ghép và ưu đãi cho khách quen. Đây là biểu mẫu demo, chưa lưu địa chỉ hay gửi email.</p>
            {state === 'done' ? (
              <p className="mt-6 inline-flex h-12 items-center rounded-full border border-white/20 bg-white/5 px-5 text-[14px]">Đã hoàn tất demo. Không có địa chỉ nào được lưu.</p>
            ) : (
              <form onSubmit={submit} className="mt-7 flex gap-2">
                <label className="sr-only" htmlFor="newsletter">
                  Email
                </label>
                <input
                  id="newsletter"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ban@example.com"
                  className="h-12 w-full min-w-0 rounded-full border border-white/15 bg-white/5 px-5 text-[15px] text-white placeholder:text-white/40 transition-colors focus:border-white/60 focus:outline-none"
                />
                <button type="submit" aria-label="Đăng ký" disabled={state === 'sending'} className="grid size-12 shrink-0 place-items-center rounded-full bg-white text-fg transition-colors hover:bg-brand-yellow">
                  <ArrowRight className="size-4" />
                </button>
              </form>
            )}
            {state === 'error' && <p className="mt-2 text-[13px] text-[#ff8a80]">Chưa gửi được. Kiểm tra lại email và thử lần nữa.</p>}
          </div>
          <div className="grid grid-cols-3 gap-6">
            {columns.map((col) => (
              <div key={col.title}>
                <p className="text-[10.5px] font-semibold uppercase tracking-[0.16em] text-white/45">{col.title}</p>
                <ul className="mt-4 flex flex-col gap-2.5">
                  {col.links.map(([label, to]) => (
                    <li key={label}>
                      <Link to={to} className="text-[14px] text-white/75 transition-colors hover:text-white">
                        {label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-white/10 pt-7 sm:flex-row sm:items-center">
          <div className="flex flex-col gap-2">
            <p className="text-[13px] text-white/40">© {new Date().getFullYear()} HaLo Toys. Sỉ lẻ đồ chơi lắp ghép toàn quốc.</p>
            <p className="text-[13px] text-white/65">
              96B Lý Tự Trọng, Móng Cái 1, Quảng Ninh ·{' '}
              <a href="tel:+84393633633" className="transition-colors hover:text-white">
                0393 633 633
              </a>{' '}
              ·{' '}
              <a href="https://zalo.me/0393633633" target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                Zalo
              </a>
            </p>
            <div className="flex flex-wrap gap-4">
              {[
                ['Facebook', 'https://www.facebook.com/profile.php?id=61596809412557'],
                ['Instagram', 'https://www.instagram.com/halotoys.store/'],
                ['TikTok', 'https://www.tiktok.com/@halotoys.611'],
              ].map(([label, href]) => (
                <a key={label} href={href} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-[13px] text-white/70 transition-colors hover:text-white">
                  {label}
                  <ArrowUpRight className="size-3.5" />
                </a>
              ))}
            </div>
          </div>
          <Logo className="rounded-2xl bg-white px-4 py-2.5" />
        </div>
      </Container>
    </footer>
  )
}
