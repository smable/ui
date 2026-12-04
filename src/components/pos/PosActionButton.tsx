import type { ReactNode } from 'react'
import { Loader2 } from 'lucide-react'
import { PosKbd } from './PosKbd'
import { ACTION_SIZE, type PosActionSize } from './actionButton'
import { DANGER_TEXT } from './status'

export type PosActionVariant = 'primary' | 'outline' | 'danger' | 'soft' | 'softDanger' | 'pay'
export type { PosActionSize }

export interface PosActionButtonProps {
  variant: PosActionVariant
  children: ReactNode
  /** Klávesová zkratka zobrazená v tlačítku („Enter“, „Esc“, „F4“). */
  hint?: string
  onClick?: () => void
  disabled?: boolean
  loading?: boolean
  type?: 'button' | 'submit'
  className?: string
  /**
   * Jen vzdušné varianty (`soft`, `softDanger`, `pay`): `sm` 56 px (lišta účtu na telefonu), `md` 52 px tlačítka
   * a 60 px Zaplatit, `lg` 64 px (Zaplatit, tlačítka účtu na tabletu). Výchozí `md` (`pay` = `lg`).
   */
  size?: PosActionSize
}

const VARIANT: Record<'primary' | 'outline' | 'danger', string> = {
  primary: 'h-[58px] bg-brand-500 text-[18px] text-white hover:bg-brand-600',
  outline: 'h-[49px] border-[1.5px] border-brand-500 text-[16px] text-brand-600 hover:bg-brand-50',
  danger: 'h-[49px] border-[1.5px] border-red-500 text-[16px] text-red-500 hover:bg-red-50',
}

const AIRY_TONE = {
  soft: 'bg-neutral-100 text-neutral-900 hover:bg-neutral-200',
  softDanger: `bg-neutral-100 ${DANGER_TEXT} hover:bg-red-50`,
  pay: 'justify-between bg-brand-500 font-bold text-white hover:bg-brand-600 tabular-nums',
} as const

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2'

/**
 * Velké akce pokladny (Zaplatit / Uložit / Storno / Nová účtenka). Vzdušná pokladna (Smable Air): `soft` a
 * `softDanger` = šedé tlačítko s tmavým / červeným textem (Uložit účet, Zrušit účet), `pay` = Zaplatit s popiskem
 * vlevo a částkou vpravo (děti jsou dva `<span>`).
 */
export function PosActionButton({ variant, children, hint, onClick, disabled, loading, type = 'button', className = '', size }: PosActionButtonProps) {
  const airy = variant === 'soft' || variant === 'softDanger' || variant === 'pay'
  const look = airy
    ? `${ACTION_SIZE[variant === 'pay' ? 'pay' : 'soft'][size ?? (variant === 'pay' ? 'lg' : 'md')]} ${AIRY_TONE[variant]}`
    : `rounded-lg px-4 ${VARIANT[variant]}`
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`inline-flex items-center justify-center gap-2.5 font-semibold transition disabled:opacity-40 ${FOCUS} ${look} ${className}`}
    >
      {loading && <Loader2 aria-hidden className="h-5 w-5 shrink-0 animate-spin" />}
      {children}
      {hint && !loading && <PosKbd tone={variant === 'primary' || variant === 'pay' ? 'brand' : 'light'}>{hint}</PosKbd>}
    </button>
  )
}
