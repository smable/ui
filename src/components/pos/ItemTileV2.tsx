import { type ReactNode, useState } from 'react'
import { readableTextClass, softTint } from './color'
import { type StockLevel, type TileSize, SOFT_TILE, TILE_SIZE, nbspUnits, stockPillClass } from './itemTile'

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2'
const SCRIM = 'linear-gradient(to top, rgba(0,0,0,.85) 0%, rgba(0,0,0,.35) 65%, rgba(0,0,0,0) 100%)'

export interface ItemTileV2Props {
  name: string
  price: string
  color?: string | null
  onClick: () => void
  disabled?: boolean
  image?: string | null
  imageFit: 'cover' | 'contain'
  showPrice: boolean
  stock: string | null
  stockLevel: StockLevel
  size: TileSize
  count: string | null
  tone: 'solid' | 'soft'
  compact: boolean
  icon: ReactNode
}

/** Kolik kusů položky už je v účtu (Air): tmavá pilulka, čtečka přečte „2 v účtu“. */
function CountBadge({ count, cls }: { count: string; cls: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-full bg-neutral-900 font-semibold leading-none text-neutral-50 ${cls}`}>
      {count}
      <span className="sr-only"> v účtu</span>
    </span>
  )
}

function Pill({ text, level, surface, cls }: { text: string; level: StockLevel; surface: 'photo' | 'dark' | 'light'; cls: string }) {
  return (
    <span className={`inline-flex min-w-0 items-center gap-1 rounded-full py-0.5 font-semibold ${cls} ${stockPillClass(level, surface)}`}>
      {level !== 'ok' && <span aria-hidden className="h-[5px] w-[5px] shrink-0 rounded-full bg-current" />}
      <span className="truncate">{text}</span>
    </span>
  )
}

/** Dlaždice v2 (Figma 4g): fotka přes celou plochu s gradientem, packshot na bílé kartě, barevná dlaždice; štítek skladu se stavem. `tone="soft"` = vzdušná pokladna. */
export function ItemTileV2({ name, price, color, onClick, disabled, image, imageFit, showPrice, stock, stockLevel, size, count, tone, compact, icon }: ItemTileV2Props) {
  const [broken, setBroken] = useState<string | null>(null)
  const soft = tone === 'soft'
  const m = soft ? SOFT_TILE[compact ? 'compact' : 'regular'] : TILE_SIZE[size]
  const label = nbspUnits(name)
  const hasStock = stock !== null && stock !== ''
  const showP = showPrice && price !== ''
  const withImage = !!image && broken !== image
  const badge = count ? <CountBadge count={count} cls={m.badge} /> : null
  const base = `relative flex w-full flex-col overflow-hidden ${m.radius} text-left transition active:scale-[0.98] disabled:opacity-40 ${FOCUS} ${m.height}`
  const img = (cls: string) => (
    <img src={image ?? undefined} alt="" loading="lazy" decoding="async" onError={() => setBroken(image ?? null)} className={cls} />
  )

  if (withImage && imageFit === 'cover') {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={`${base} justify-end bg-neutral-800 text-white`}>
        {img('absolute inset-0 h-full w-full object-cover')}
        {/* Sklad vlevo a odznak vpravo v jednom řádku: dlouhý stav skladu se zkrátí, místo aby podlezl pod odznak. */}
        {(hasStock || badge) && (
          <span className="absolute inset-x-1.5 top-1.5 flex items-start justify-between gap-1">
            {hasStock ? <Pill text={stock} level={stockLevel} surface="photo" cls={m.pill} /> : <span />}
            {badge}
          </span>
        )}
        <span className={`relative flex flex-col gap-0.5 pt-[34px] ${m.padX} pb-2`} style={{ backgroundImage: SCRIM }}>
          <span className={`line-clamp-2 font-semibold ${m.name}`}>{label}</span>
          {showP && <span className={`self-end whitespace-nowrap font-bold ${m.price}`}>{price}</span>}
        </span>
      </button>
    )
  }

  if (withImage) {
    return (
      <button type="button" onClick={onClick} disabled={disabled} className={`${base} border border-neutral-200 bg-white text-neutral-900`}>
        <span aria-hidden style={color ? { backgroundColor: color } : undefined} className={`h-1 w-full shrink-0 ${color ? '' : 'bg-brand-500'}`} />
        {img(`min-h-0 w-full flex-1 object-contain ${m.padX} pt-1.5`)}
        {badge && <span className="absolute right-1.5 top-2.5">{badge}</span>}
        <span className={`flex flex-col gap-0.5 ${m.padX} pb-2 pt-1`}>
          <span className={`line-clamp-2 font-semibold ${m.name}`}>{label}</span>
          {(hasStock || showP) && (
            <span className="flex items-center justify-between gap-1.5">
              {hasStock ? <Pill text={stock} level={stockLevel} surface="light" cls={m.pill} /> : <span />}
              {showP && <span className={`shrink-0 whitespace-nowrap font-bold ${m.price}`}>{price}</span>}
            </span>
          )}
        </span>
      </button>
    )
  }

  if (soft) {
    const tint = softTint(color)
    const priceEl = showP ? (
      <span className={`shrink-0 whitespace-nowrap font-semibold tabular-nums text-neutral-700 ${m.price}`}>{price}</span>
    ) : icon ? (
      <span aria-hidden className={`flex shrink-0 text-neutral-700 ${compact ? '[&_svg]:h-[18px] [&_svg]:w-[18px]' : '[&_svg]:h-5 [&_svg]:w-5'}`}>{icon}</span>
    ) : (
      <span />
    )
    const pill = hasStock ? <Pill text={stock} level={stockLevel} surface="light" cls={m.pill} /> : null
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        style={tint ? { backgroundColor: tint } : undefined}
        className={`${base} justify-between ${m.pad} text-neutral-900 ${tint ? '' : 'bg-brand-50'}`}
      >
        {/* Odznak na tabletu vpravo nahoře u názvu; na telefonu vpravo dole u ceny, aby se úzký název nezkracoval.
            Na telefonu se štítkem skladu jde odznak nad štítek (jako 0.22.1) a název má jeden řádek, aby se vše vešlo. */}
        {compact ? (
          <span className={`${badge && hasStock ? 'line-clamp-1' : 'line-clamp-2'} font-semibold ${m.name}`}>{label}</span>
        ) : (
          <span className="flex w-full items-start gap-2">
            <span className={`line-clamp-2 min-w-0 flex-1 font-semibold ${m.name}`}>{label}</span>
            {badge}
          </span>
        )}
        {(hasStock || showP || icon || (compact && badge)) && (
          <span className="flex w-full flex-col items-end gap-1">
            {compact && hasStock && badge}
            <span className="flex w-full items-center justify-between gap-1.5">
              {priceEl}
              {pill ?? (compact ? badge : null)}
            </span>
          </span>
        )}
      </button>
    )
  }

  const textClass = color ? readableTextClass(color) : 'text-white'
  const surface = textClass === 'text-white' ? 'dark' : 'light'
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={color ? { backgroundColor: color } : undefined}
      className={`${base} justify-between ${m.pad} ${color ? '' : 'bg-brand-500 hover:bg-brand-600'} ${textClass}`}
    >
      {/* Odznak počtu dole vlevo u ceny (Air na iPhonu) — vedle názvu by na úzké dlaždici ořízl slovo („Cappucci“).
          Dole vlevo je ale i štítek skladu; s ním jde odznak nad něj a název má dva řádky, aby se vše vešlo. */}
      <span className={`${badge && hasStock ? 'line-clamp-2' : 'line-clamp-3'} font-semibold ${m.name}`}>{label}</span>
      {(hasStock || showP || badge) && (
        <span className="flex flex-col items-start gap-1">
          {hasStock && badge}
          <span className="flex w-full items-center justify-between gap-1.5">
            {hasStock ? <Pill text={stock} level={stockLevel} surface={surface} cls={m.pill} /> : badge ?? <span />}
            {showP && <span className={`shrink-0 whitespace-nowrap font-bold ${m.price}`}>{price}</span>}
          </span>
        </span>
      )}
    </button>
  )
}
