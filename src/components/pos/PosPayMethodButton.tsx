import { Banknote, CreditCard, Loader2 } from 'lucide-react'

export interface PosPayMethodButtonProps {
  method: 'card' | 'cash'
  /** „Kartou“ / „Hotově“. */
  title: string
  /** Jen velká varianta: „Platební terminál“, „Přesně, bez vracení“. */
  subtitle?: string
  /** Naformátovaná částka („348,10 Kč“). */
  amount: string
  /** Telefon: nižší tlačítko, ikona s názvem nahoře a částka pod nimi, bez podtitulku. */
  compact?: boolean
  onClick: () => void
  disabled?: boolean
  loading?: boolean
}

/** Hlavní způsob platby (Kartou / Hotově) jako velké teal tlačítko — obrazovka platby Smable Air. */
export function PosPayMethodButton({ method, title, subtitle, amount, compact = false, onClick, disabled, loading }: PosPayMethodButtonProps) {
  const Icon = loading ? Loader2 : method === 'card' ? CreditCard : Banknote
  const base = `w-full rounded-lg bg-brand-500 text-left text-neutral-50 transition hover:bg-brand-600 active:scale-[0.98] disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2`

  if (compact) {
    return (
      <button type="button" onClick={onClick} disabled={disabled || loading} className={`${base} flex h-[88px] flex-col justify-between px-3.5 py-3`}>
        <span className="flex items-center gap-2">
          <Icon aria-hidden className={`h-5 w-5 shrink-0 ${loading ? 'animate-spin' : ''}`} />
          <span className="truncate text-[18px] font-bold leading-[22px]">{title}</span>
        </span>
        <span className="whitespace-nowrap text-[17px] font-bold leading-[21px]">{amount}</span>
      </button>
    )
  }

  return (
    <button type="button" onClick={onClick} disabled={disabled || loading} className={`${base} flex h-[96px] items-center gap-3.5 px-5`}>
      <Icon aria-hidden className={`h-[30px] w-[30px] shrink-0 ${loading ? 'animate-spin' : ''}`} />
      <span className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="text-[22px] font-bold leading-[27px]">{title}</span>
        {subtitle && <span className="text-[14px] font-medium leading-[17px]">{subtitle}</span>}
      </span>
      <span className="shrink-0 whitespace-nowrap text-[22px] font-bold leading-[27px]">{amount}</span>
    </button>
  )
}
