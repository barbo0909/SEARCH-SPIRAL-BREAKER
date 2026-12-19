import { useEffect, useId, useRef } from 'react'
import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Check, Info, X, Sprout } from 'lucide-react'

export function Brand({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand">
      <span className="brand-symbol">
        <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
          <path
            d="M35 16C25 5 9 16 15 29c5 10 20 6 18-4-1-7-12-8-13-1-1 5 5 8 8 4"
            stroke="currentColor"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <path d="m35 9 1 8-8 1" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" />
        </svg>
      </span>
      {!compact && (
        <span>
          search spiral
          <span className="brand-line">
            breaker<span className="brand-dot">.</span>
          </span>
        </span>
      )}
    </span>
  )
}
export function Button({
  children,
  variant = 'primary',
  className = '',
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { variant?: 'primary' | 'secondary' | 'ghost' }) {
  return (
    <button className={`button button-${variant} ${className}`} {...props}>
      {children}
    </button>
  )
}
export function ActionLink({
  to,
  children,
  variant = 'primary',
  className = '',
}: {
  to: string
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
}) {
  return (
    <Link to={to} className={`button button-${variant} ${className}`}>
      {children}
    </Link>
  )
}
export function Badge({
  children,
  tone = '',
}: {
  children: ReactNode
  tone?: 'mint' | 'warm' | ''
}) {
  return <span className={`badge ${tone ? `badge-${tone}` : ''}`}>{children}</span>
}
export function Card({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <section className={`card ${className}`}>{children}</section>
}
export function PageHeading({
  eyebrow,
  title,
  description,
  action,
}: {
  eyebrow: string
  title: string
  description: string
  action?: ReactNode
}) {
  return (
    <div className="page-heading">
      <div>
        <span className="eyebrow">{eyebrow}</span>
        <h1 tabIndex={-1}>{title}</h1>
        <p>{description}</p>
      </div>
      {action}
    </div>
  )
}
export function Note({ children }: { children: ReactNode }) {
  return (
    <div className="note">
      <Info size={17} aria-hidden="true" />
      <div>{children}</div>
    </div>
  )
}
export function EmptyState({
  title,
  children,
  to,
  action,
}: {
  title: string
  children: ReactNode
  to?: string
  action?: string
}) {
  return (
    <div className="empty-state">
      <span className="icon-bubble">
        <Sprout size={25} />
      </span>
      <h3>{title}</h3>
      <p>{children}</p>
      {to && (
        <ActionLink to={to} variant="secondary">
          {action} <ArrowRight size={16} />
        </ActionLink>
      )}
    </div>
  )
}
export function Progress({ value, label }: { value: number; label: string }) {
  return (
    <div
      className="progress-track"
      role="progressbar"
      aria-label={label}
      aria-valuenow={value}
      aria-valuemin={0}
      aria-valuemax={100}
    >
      <span style={{ width: `${value}%` }} />
    </div>
  )
}
export function CheckLine({ done, children }: { done: boolean; children: ReactNode }) {
  return (
    <div className={`check-line ${done ? 'is-done' : ''}`}>
      <span>{done && <Check size={13} />}</span>
      {children}
    </div>
  )
}
export function Modal({
  title,
  children,
  onClose,
}: {
  title: string
  children: ReactNode
  onClose: () => void
}) {
  const id = useId()
  const dialog = useRef<HTMLDivElement>(null)
  const closeRef = useRef(onClose)
  closeRef.current = onClose
  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const getFocusable = () =>
      Array.from(
        dialog.current?.querySelectorAll<HTMLElement>(
          'button:not([disabled]), a[href], input:not([disabled]), select:not([disabled]), [tabindex="0"]',
        ) ?? [],
      )
    getFocusable()[0]?.focus()
    function handleKey(event: KeyboardEvent) {
      if (event.key === 'Escape') closeRef.current()
      if (event.key === 'Tab') {
        const list = getFocusable()
        const first = list[0]
        const last = list[list.length - 1]
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault()
          last?.focus()
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault()
          first?.focus()
        }
      }
    }
    document.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', handleKey)
      previous?.focus()
    }
  }, [])
  return (
    <div
      className="modal-backdrop"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose()
      }}
    >
      <div ref={dialog} className="modal" role="dialog" aria-modal="true" aria-labelledby={id}>
        <div className="section-heading">
          <h2 id={id}>{title}</h2>
          <Button variant="ghost" onClick={onClose} aria-label="Pencereyi kapat">
            <X size={20} />
          </Button>
        </div>
        {children}
      </div>
    </div>
  )
}
export function SpiralArt({ small = false }: { small?: boolean }) {
  return (
    <div className={`spiral-art ${small ? 'spiral-small' : ''}`} aria-hidden="true">
      <div className="art-grid" />
      <div className="orbit orbit-one" />
      <div className="orbit orbit-two" />
      <div className="orbit orbit-three" />
      <div className="art-core">
        <span />
        <span />
      </div>
      <span className="art-point point-one" />
      <span className="art-point point-two" />
      <span className="art-point point-three" />
      {!small && (
        <>
          <div className="art-label art-label-one">
            <span className="tiny-dot" /> Bir an durakla
          </div>
          <div className="art-label art-label-two">
            <Sprout size={17} /> Kendine alan aç
          </div>
          <span className="art-caption">KÜÇÜK BİR DURAKLAMA. YENİ BİR BAŞLANGIÇ.</span>
        </>
      )}
    </div>
  )
}
