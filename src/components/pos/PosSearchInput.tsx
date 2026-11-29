import { forwardRef } from 'react'
import { Search, XCircle } from 'lucide-react'
import { PosKbd } from './PosKbd'

export interface PosSearchInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
  /** Zkratka, která pole zaměří (zobrazí se vpravo). */
  hint?: string
  /** Enter v poli — čtečka čárových kódů posílá kód zakončený Enterem. */
  onEnter?: () => void
  /** Pole dostalo fokus (vzdušná pokladna podle toho sbalené hledání rozbalí). */
  onFocus?: () => void
  /**
   * `airy` = hledání vzdušné pokladny (Smable Air): bílá pilulka 56 px, písmo 17 px, s textem křížek „Vymazat hledání“.
   * Výchozí `classic` = šedé pole 42 px jako dosud.
   */
  variant?: 'classic' | 'airy'
  /** Jen `airy`: telefon — 44 px. */
  compact?: boolean
  /** `-1` = pole mimo pořadí tabulátoru (sbalené hledání pod lupou, které se zaměřuje jen programově). */
  tabIndex?: number
}

/** Vyhledávání a zároveň pole pro čtečku. `ref` = zaměření zkratkou (F2). */
export const PosSearchInput = forwardRef<HTMLInputElement, PosSearchInputProps>(function PosSearchInput(
  { value, onChange, placeholder = 'Hledat', hint, onEnter, onFocus, variant = 'classic', compact = false, tabIndex },
  ref,
) {
  const airy = variant === 'airy'
  const frame = airy
    ? `${compact ? 'h-11 pl-3 pr-1' : 'h-14 pl-4 pr-2'} rounded-full bg-white`
    : 'h-[42px] rounded-[10px] bg-neutral-200 px-3.5'
  return (
    <label className={`flex w-full min-w-0 items-center gap-2 focus-within:ring-2 focus-within:ring-brand-500 ${frame}`}>
      <Search aria-hidden className={`h-[18px] w-[18px] shrink-0 ${airy ? 'text-neutral-500' : 'text-neutral-400'}`} />
      <input
        ref={ref}
        type="search"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onFocus={onFocus}
        tabIndex={tabIndex}
        onKeyDown={(e) => {
          if (e.key === 'Enter' && onEnter) {
            e.preventDefault()
            onEnter()
          }
        }}
        placeholder={placeholder}
        aria-label={placeholder}
        autoComplete="off"
        spellCheck={false}
        className={`min-w-0 flex-1 border-0 bg-transparent p-0 text-neutral-900 placeholder:text-neutral-400 focus:outline-none focus:ring-0 ${
          airy ? 'text-[17px] [&::-webkit-search-cancel-button]:appearance-none' : 'text-[15px]'
        }`}
      />
      {airy && value !== '' && (
        <button
          type="button"
          aria-label="Vymazat hledání"
          onClick={() => onChange('')}
          className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-neutral-500 hover:text-neutral-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500"
        >
          <XCircle aria-hidden className="h-[18px] w-[18px]" />
        </button>
      )}
      {hint && <PosKbd>{hint}</PosKbd>}
    </label>
  )
})
