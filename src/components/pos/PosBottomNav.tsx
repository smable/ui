import type { ReactNode } from 'react'

export interface PosBottomNavItem<T extends string> {
  value: T
  label: string
  /** Ikona 24 px (např. lucide), barvu dědí přes `currentColor`. */
  icon: ReactNode
  /** Odznak s počtem (Účty · otevřené účty); prázdný nebo bez něj = bez odznaku. */
  count?: string | null
}

export interface PosBottomNavProps<T extends string> {
  items: PosBottomNavItem<T>[]
  value: T
  onChange: (value: T) => void
  /** Popis navigace pro čtečky. */
  label?: string
}

/**
 * Spodní hlavní navigace pokladny na telefonu (Smable Air): bílý pruh s ikonami a popisky, vybraná položka tyrkysově.
 * Spodní odsazení respektuje bezpečnou zónu (`env(safe-area-inset-bottom)`).
 */
export function PosBottomNav<T extends string>({ items, value, onChange, label = 'Hlavní navigace' }: PosBottomNavProps<T>) {
  return (
    <nav aria-label={label} className="flex shrink-0 justify-around border-t border-neutral-200 bg-white px-4 pb-[max(6px,env(safe-area-inset-bottom))] pt-1.5">
      {items.map((item) => {
        const selected = item.value === value
        return (
          <button
            key={item.value}
            type="button"
            aria-current={selected ? 'page' : undefined}
            onClick={() => onChange(item.value)}
            className={`relative flex min-h-12 w-[88px] min-w-0 flex-col items-center justify-center gap-0.5 rounded-xl text-[11px] leading-[13px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
              selected ? 'font-semibold text-brand-700' : 'font-medium text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <span aria-hidden className="relative flex h-6 w-6 items-center justify-center [&_svg]:h-6 [&_svg]:w-6">
              {item.icon}
              {item.count && (
                <span className="absolute -right-3 -top-1 inline-flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-brand-500 px-1 text-[11px] font-bold leading-none text-white">
                  {item.count}
                </span>
              )}
            </span>
            <span className="max-w-full truncate">
              {item.label}
              {item.count && <span className="sr-only">, {item.count}</span>}
            </span>
          </button>
        )
      })}
    </nav>
  )
}
