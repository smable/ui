import { ChevronDown } from 'lucide-react'
import { type PosStatus, STATUS_DOT } from './status'

export interface PosStatusPillProps {
  status: PosStatus
  /** Viditelný text: název pokladny, nebo co je špatně („Bez spojení“). */
  label: string
  onClick: () => void
  /** Okno Stav je otevřené (`aria-expanded`). */
  expanded?: boolean
  /** Celý popis pro čtečky. Výchozí „{stav}, {label}“, stav = V pořádku / Upozornění / Chyba. */
  ariaLabel?: string
  /** Telefon: 40 px vysoká (dotyková plocha 44 px) a roztažená do šířky rodiče. */
  compact?: boolean
}

const STATUS_TEXT: Record<PosStatus, string> = {
  ok: 'V pořádku',
  warning: 'Upozornění',
  error: 'Chyba',
}

/** Stavová pilulka v hlavičce pokladny (Smable Air): tečka nejhoršího stavu, text a šipka. Otevírá okno Stav. */
export function PosStatusPill({ status, label, onClick, expanded, ariaLabel, compact = false }: PosStatusPillProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-haspopup="dialog"
      aria-expanded={expanded}
      aria-label={ariaLabel ?? `${STATUS_TEXT[status]}, ${label}`}
      className={`relative min-w-0 items-center gap-2 rounded-full bg-white text-neutral-600 hover:bg-neutral-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
        compact ? 'flex h-10 w-full flex-1 px-3 before:absolute before:inset-x-0 before:-inset-y-0.5' : 'inline-flex h-11 max-w-full px-3.5'
      }`}
    >
      <span aria-hidden className={`h-2 w-2 shrink-0 rounded-full ${STATUS_DOT[status]}`} />
      <span className="min-w-0 truncate text-[13px] font-medium leading-4">{label}</span>
      <ChevronDown aria-hidden strokeWidth={2.4} className="h-3.5 w-3.5 shrink-0 text-neutral-500" />
    </button>
  )
}
