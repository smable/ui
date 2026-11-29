/**
 * Spodní řádek dlaždice: sklad vlevo, cena vpravo (gitpos ButtonsTabletAdapter).
 * stock: null = řádek skladu vypnutý, '' = zapnutý, ale položka nemá surovinu.
 */
export function tileFooter({ price, showPrice, stock }: { price: string; showPrice: boolean; stock: string | null }): {
  left: string | null
  right: string | null
} {
  return {
    left: stock ?? null,
    right: showPrice && price !== '' ? price : null,
  }
}

export type TileSize = 'xs' | 's' | 'l'
export type StockLevel = 'ok' | 'low' | 'out'

export interface TileMetrics {
  height: string
  radius: string
  pad: string
  padX: string
  name: string
  price: string
  pill: string
  badge: string
}

/** Dlaždice v2 (Figma 4g): výška a typografie podle velikosti okruhu (gitpos size_of_item 126 / 157 / 210). Třídy celé kvůli Tailwindu. */
export const TILE_SIZE: Record<TileSize, TileMetrics> = {
  xs: { height: 'h-[96px]', radius: 'rounded-xl', pad: 'p-2', padX: 'px-2', name: 'text-[12px] leading-[15px]', price: 'text-[12px] leading-[15px]', pill: 'text-[10px] leading-[13px] px-[5px]', badge: 'h-[22px] min-w-[22px] px-1.5 text-[12px]' },
  s: { height: 'h-[120px]', radius: 'rounded-xl', pad: 'p-2.5', padX: 'px-2.5', name: 'text-[14px] leading-[17px]', price: 'text-[13px] leading-4', pill: 'text-[11px] leading-[14px] px-[7px]', badge: 'h-[26px] min-w-[26px] px-2 text-[14px]' },
  l: { height: 'h-[148px]', radius: 'rounded-xl', pad: 'p-3', padX: 'px-3', name: 'text-[15px] leading-[19px]', price: 'text-[15px] leading-[19px]', pill: 'text-[12px] leading-[15px] px-[7px]', badge: 'h-[28px] min-w-[28px] px-2 text-[15px]' },
}

/**
 * Dlaždice vzdušné pokladny (`tone="soft"`): pevné rozměry z návrhu Smable Air, velikost okruhu je nemění.
 * `regular` = tablet a počítač (112 px, název 17, cena 16), `compact` = telefon (96 px, 15 / 15).
 */
export const SOFT_TILE: Record<'regular' | 'compact', TileMetrics> = {
  regular: { height: 'h-[112px]', radius: 'rounded-[20px]', pad: 'p-4', padX: 'px-4', name: 'text-[17px] leading-[21px]', price: 'text-[16px] leading-5', pill: 'text-[12px] leading-[15px] px-[7px]', badge: 'h-[26px] min-w-[26px] px-2 text-[14px]' },
  compact: { height: 'h-[96px]', radius: 'rounded-[18px]', pad: 'p-3', padX: 'px-3', name: 'text-[15px] leading-[18px]', price: 'text-[15px] leading-[18px]', pill: 'text-[11px] leading-[14px] px-[7px]', badge: 'h-[22px] min-w-[22px] px-1.5 text-[12px]' },
}

/** Štítek skladu: málo / vyprodáno mají vlastní barvu, běžný stav se přizpůsobí podkladu. */
export function stockPillClass(level: StockLevel, surface: 'photo' | 'dark' | 'light'): string {
  if (level === 'low') return 'bg-[#fef3c7] text-[#92400e]'
  if (level === 'out') return 'bg-[#fee2e2] text-[#991b1b]'
  if (surface === 'photo') return 'bg-white/90 text-neutral-800'
  return surface === 'dark' ? 'bg-white/20 text-white' : 'bg-black/10 text-neutral-800'
}

/** „0,33 l“ se nesmí rozdělit na dva řádky — pevná mezera mezi číslem a jednotkou. */
export function nbspUnits(name: string): string {
  return name.replace(/(\d) (ml|cl|dl|l|kg|g|ks)(?=$|[\s,.;)/!?-])/gi, '$1\u00a0$2')
}
