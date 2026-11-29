export interface PosTabBarProps<T extends string> {
  /** `count` = odznak s počtem vedle popisku (Účty · 3 otevřené, Air); prázdný nebo bez něj = bez odznaku. */
  tabs: { value: T; label: string; count?: string | null }[]
  value: T
  onChange: (value: T) => void
  /** Přes celou šířku rodiče, záložky stejně široké (pokladna na výšku, Figma T4/T10). */
  fluid?: boolean
}

/** Hlavní záložky pokladny (Pokladna / Účty / Transakce / …) — teal pilulka jako Air, volitelně s odznakem počtu. */
export function PosTabBar<T extends string>({ tabs, value, onChange, fluid = false }: PosTabBarProps<T>) {
  return (
    <div role="tablist" className={`${fluid ? 'flex w-full' : 'inline-flex'} gap-0.5 rounded-full bg-neutral-200 p-1`}>
      {tabs.map((tab) => {
        const selected = tab.value === value
        return (
          <button
            key={tab.value}
            type="button"
            role="tab"
            aria-selected={selected}
            onClick={() => onChange(tab.value)}
            className={`relative before:absolute before:inset-x-0 before:-inset-y-1 rounded-full ${fluid ? 'min-w-0 flex-1 px-0.5' : 'px-[18px]'} py-2 text-[15px] leading-[18px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 ${
              selected ? 'bg-brand-500 font-semibold text-white' : 'text-neutral-600 hover:text-neutral-900'
            }`}
          >
            <span className={`${fluid ? 'flex min-w-0 justify-center' : 'inline-flex'} items-center gap-1.5`}>
              <span className={fluid ? 'truncate' : undefined}>{tab.label}</span>
              {tab.count && (
                <span className={`inline-flex h-5 min-w-5 shrink-0 items-center justify-center rounded-full px-1.5 text-[12px] font-semibold leading-none ${selected ? 'bg-white text-brand-600' : 'bg-brand-500 text-white'}`}>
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
