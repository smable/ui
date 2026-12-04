export interface PosTabBarProps<T extends string> {
  /** `count` = odznak s počtem vedle popisku (Účty · 3 otevřené, Air); prázdný nebo bez něj = bez odznaku. */
  tabs: { value: T; label: string; count?: string | null }[]
  value: T
  onChange: (value: T) => void
  /** Přes celou šířku rodiče, záložky stejně široké (pokladna na výšku, Figma T4/T10). */
  fluid?: boolean
  /**
   * `airy` = hlavní navigace vzdušné pokladny (Smable Air): šedý podklad, vybraná záložka bílá se stínem a tmavým
   * textem, záložky 40 px, odznak počtu vždy tyrkysový. Výchozí `classic` = tyrkysová vybraná pilulka jako dosud.
   */
  variant?: 'classic' | 'airy'
}

/** Hlavní záložky pokladny (Pokladna / Účty / Transakce / …) — teal pilulka jako Air, volitelně s odznakem počtu. */
export function PosTabBar<T extends string>({ tabs, value, onChange, fluid = false, variant = 'classic' }: PosTabBarProps<T>) {
  const airy = variant === 'airy'
  return (
    <div role="tablist" className={`${fluid ? 'flex w-full' : 'inline-flex'} ${airy ? 'gap-1' : 'gap-0.5'} rounded-full bg-neutral-200 p-1`}>
      {tabs.map((tab) => {
        const selected = tab.value === value
        const tone = airy
          ? selected ? 'bg-white font-semibold text-neutral-900 shadow-[0_2px_8px_rgba(0,0,0,0.08)]' : 'font-medium text-neutral-600 hover:text-neutral-900'
          : selected ? 'bg-brand-500 font-semibold text-white' : 'text-neutral-600 hover:text-neutral-900'
        const badge = airy || !selected ? 'bg-brand-500 text-white' : 'bg-white text-brand-600'
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.value)}
            className={`relative before:absolute before:inset-x-0 before:-inset-y-1 rounded-full ${fluid ? 'min-w-0 flex-1 px-0.5' : 'px-[18px]'} ${airy ? 'min-h-10' : 'py-2'} text-[15px] leading-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${tone}`}
          >
            <span className={`${fluid ? 'flex min-w-0 justify-center' : 'inline-flex'} items-center ${airy ? 'gap-1.5 whitespace-nowrap' : 'gap-1.5'}`}>
              <span className={fluid ? 'truncate' : undefined}>{tab.label}</span>
              {tab.count && (
                <span className={`inline-flex ${airy ? 'h-[22px] min-w-[22px] font-bold' : 'h-5 min-w-5 font-semibold'} shrink-0 items-center justify-center rounded-full px-1.5 text-[12px] leading-none ${badge}`}>
                  <span className="sr-only">, </span>
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        )
      })}
    </div>
  )
}
