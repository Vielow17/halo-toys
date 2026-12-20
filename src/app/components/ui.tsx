import { motion } from 'motion/react'
import { ArrowRight, Loader2 } from 'lucide-react'
import { useEffect, useRef, useState, type ComponentPropsWithoutRef, type ReactNode } from 'react'
import { Link } from 'react-router'

import { cx } from '../lib/cx'

type Variant = 'primary' | 'secondary' | 'ghost'
type Size = 'md' | 'lg' | 'sm'

const base =
  'inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap font-semibold uppercase tracking-[0.14em] transition-[background-color,color,transform,border-color,box-shadow] duration-200 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50 [&_svg]:size-4 [&_svg]:shrink-0'
const variants: Record<Variant, string> = {
  primary: 'bg-fg text-white hover:bg-accent',
  secondary: 'border border-line-strong bg-white/70 text-fg backdrop-blur hover:border-fg hover:bg-white',
  ghost: 'text-muted hover:text-fg',
}
// Chiều cao khớp với ô nhập: sm 40, md 48, lg 52. Nút dạng viên thuốc.
const sizes: Record<Size, string> = {
  sm: 'h-10 rounded-full px-5 text-[11px]',
  md: 'h-12 rounded-full px-7 text-[11.5px]',
  lg: 'h-[52px] rounded-full px-8 text-[12px]',
}

type Props = { variant?: Variant; size?: Size; className?: string; children: ReactNode; loading?: boolean }

export function Button({ variant = 'primary', size = 'md', className, children, loading, ...rest }: Props & ComponentPropsWithoutRef<'button'>) {
  return (
    <button type="button" className={cx(base, variants[variant], sizes[size], className)} disabled={loading || rest.disabled} {...rest}>
      {loading ? <Loader2 className="animate-spin" /> : children}
    </button>
  )
}

export function ButtonLink({ variant = 'primary', size = 'md', className, children, to, ...rest }: Props & { to: string } & Omit<ComponentPropsWithoutRef<typeof Link>, 'to'>) {
  return (
    <Link to={to} className={cx(base, variants[variant], sizes[size], className)} {...rest}>
      {children}
    </Link>
  )
}

// Nút viên thuốc lớn có nút tròn mũi tên ở cuối, giống nút trong ảnh mẫu.
export function ArrowPill({ to, children, variant = 'dark', className }: { to: string; children: ReactNode; variant?: 'dark' | 'light'; className?: string }) {
  return (
    <Link
      to={to}
      className={cx(
        'group inline-flex h-14 shrink-0 items-center gap-4 rounded-full pl-7 pr-2 text-[12px] font-semibold uppercase tracking-[0.16em] transition-transform duration-300 active:scale-[0.98]',
        variant === 'dark' ? 'bg-fg text-white shadow-soft' : 'border border-white/70 bg-white/75 text-fg shadow-soft backdrop-blur',
        className,
      )}
    >
      <span>{children}</span>
      <span
        className={cx(
          'grid size-10 shrink-0 place-items-center rounded-full transition-[transform,background-color] duration-300 group-hover:translate-x-0.5',
          variant === 'dark' ? 'bg-white text-fg group-hover:bg-brand-yellow' : 'bg-fg text-white group-hover:bg-accent',
        )}
      >
        <ArrowRight className="size-4" />
      </span>
    </Link>
  )
}

export const inputClass =
  'h-12 w-full min-w-0 rounded-full border border-line-strong bg-white px-5 text-[15px] text-fg placeholder:text-faint transition-colors focus:border-fg focus:outline-none'

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cx('mx-auto w-full max-w-[1280px] px-5 sm:px-8', className)}>{children}</div>
}

export function Reveal({ children, delay = 0, className, y = 24 }: { children: ReactNode; delay?: number; className?: string; y?: number }) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}

export function SectionTitle({ eyebrow: label, title, action, className }: { eyebrow?: string; title: string; action?: ReactNode; className?: string }) {
  return (
    <div className={cx('flex items-end justify-between gap-6', className)}>
      <div>
        {label && (
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-[10.5px] font-semibold uppercase tracking-[0.16em] text-muted">
            <span className="size-1.5 rounded-full bg-accent" />
            {label}
          </p>
        )}
        <h2 className="font-display text-balance text-[34px] sm:text-[46px]">{title}</h2>
      </div>
      {action}
    </div>
  )
}

export function Stepper({ value, onChange, min = 1, className }: { value: number; onChange: (v: number) => void; min?: number; className?: string }) {
  return (
    <div className={cx('grid h-12 grid-cols-[48px_1fr_48px] items-center rounded-full border border-line-strong bg-white text-[15px]', className)}>
      <button type="button" aria-label="Decrease" onClick={() => onChange(Math.max(min, value - 1))} className="h-full rounded-l-full text-muted transition-colors hover:text-fg">
        −
      </button>
      <span className="text-center tabular-nums">{value}</span>
      <button type="button" aria-label="Increase" onClick={() => onChange(value + 1)} className="h-full rounded-r-full text-muted transition-colors hover:text-fg">
        +
      </button>
    </div>
  )
}

// Dải chữ chạy ngang, lặp lại hai bản sao để vòng lặp liền mạch.
export function Marquee({ children, className, speed = 34, pauseOnHover = false }: { children: ReactNode; className?: string; speed?: number; pauseOnHover?: boolean }) {
  return (
    <div className={cx('marquee-mask flex overflow-hidden', className)}>
      <div
        className={cx('flex w-max animate-marquee items-center', pauseOnHover && 'hover:[animation-play-state:paused]')}
        style={{ animationDuration: `${speed}s` }}
      >
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  )
}

// Số đếm tăng dần khi cuộn tới.
export function CountUp({
  to,
  prefix = '',
  suffix = '',
  decimals = 0,
  duration = 1500,
  className,
}: {
  to: number
  prefix?: string
  suffix?: string
  decimals?: number
  duration?: number
  className?: string
}) {
  const ref = useRef<HTMLSpanElement>(null)
  const [val, setVal] = useState(0)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVal(to)
      return
    }
    let frame = 0
    const io = new IntersectionObserver(
      (entries) => {
        if (!entries[0].isIntersecting) return
        io.disconnect()
        const t0 = performance.now()
        const tick = (now: number) => {
          const p = Math.min(1, (now - t0) / duration)
          const eased = 1 - Math.pow(1 - p, 3)
          setVal(to * eased)
          if (p < 1) frame = requestAnimationFrame(tick)
        }
        frame = requestAnimationFrame(tick)
      },
      { threshold: 0.4 },
    )
    io.observe(el)
    return () => {
      io.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [to, duration])

  const text = decimals ? val.toFixed(decimals).replace('.', ',') : Math.round(val).toLocaleString('vi-VN')
  return (
    <span ref={ref} className={className}>
      {prefix}
      {text}
      {suffix}
    </span>
  )
}
