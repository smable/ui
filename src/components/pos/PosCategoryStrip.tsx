export interface PosCategoryStripItem<T extends string | number> {
  value: T
  label: string
}

export interface PosCategoryStripProps<T extends string | number> {
  items: PosCategoryStripItem<T>[]
  /** Vybraná kategorie; `null` = žádná (hledání, kalkulačka). */
  value: T | null
  onChange: (value: T) => void
  /** Telefon: chipy 44 px, písmo 15 px. Pruh patří od okraje k okraji obrazovky, odsazení 16 px vlevo má sám. */
  compact?: boolean
  /** Popis skupiny pro čtečky. */
  label?: string
}

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500'

/**
 * Pruh kategorií nad mřížkou dlaždic (Smable Air): vodorovně posuvné chipy, vybraný černý s bílým textem,
 * ostatní průhledné. Na pravém okraji přechod do pozadí `neutral-100`. Bez „Vše“ — to konzument nepřidává.
 * Chipy jsou obyčejná tlačítka s `aria-pressed`, mezi nimi se chodí tabulátorem.
 */
export function PosCategoryStrip<T extends string | number>({ items, value, onChange, compact = false, label = 'Kategorie' }: PosCategoryStripProps<T>) {
  if (items.length === 0) return null
  return (
    <div className="relative min-w-0">
      <div
        role="group"
        aria-label={label}
        className={`flex overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${compact ? 'gap-1.5 pl-4 pr-14' : 'gap-2 pr-12'}`}
      >
        {items.map((item) => {
          const selected = item.value === value
          return (
            <button
              key={String(item.value)}
              type="button"
              aria-pressed={selected}
              onClick={() => onChange(item.value)}
              className={`shrink-0 whitespace-nowrap rounded-full ${compact ? 'h-11 px-[18px] text-[15px]' : 'h-14 min-w-[96px] px-6 text-[17px]'} ${
                selected ? 'bg-neutral-900 font-semibold text-white' : 'font-medium text-neutral-600 hover:text-neutral-900'
              } ${FOCUS}`}
            >
              {item.label}
            </button>
          )
        })}
      </div>
      <div aria-hidden className={`pointer-events-none absolute inset-y-0 right-0 bg-gradient-to-r from-neutral-100/0 to-neutral-100 ${compact ? 'w-12' : 'w-14'}`} />
    </div>
  )
}
