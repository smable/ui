import { type ReactNode, useState } from 'react'
import { readableTextClass } from './color'
import { type StockLevel, type TileSize, tileFooter } from './itemTile'
import { ItemTileV2 } from './ItemTileV2'

export interface PosItemTileProps {
  name: string
  /** Už naformátovaná cena („49,00“). */
  price: string
  /** Hex z backoffice; bez barvy = brand. */
  color?: string | null
  onClick: () => void
  disabled?: boolean
  /** Obrázek tlačítka (URL). Nenačte-li se, dlaždice je jako bez něj. */
  image?: string | null
  /** `cover` = oříznout na výplň (výchozí), `contain` = celý obrázek nad pruhem s názvem (gitpos image_screen_type 1). */
  imageFit?: 'cover' | 'contain'
  /** Výchozí true. Gitpos u obrázků ukazuje cenu jen s volbou okruhu „cena na tlačítku“. */
  showPrice?: boolean
  /** Řádek skladu vlevo dole: null = vypnutý, '' = zapnutý bez hodnoty (položka bez suroviny). */
  stock?: string | null
  /** Dlaždice v2 (Figma 4g) — výška a typografie podle velikosti okruhu. Bez ní se kreslí dlaždice 0.21 beze změny. */
  size?: TileSize
  /** Stav štítku skladu ve v2: běžný / málo / vyprodáno. */
  stockLevel?: StockLevel
  /** Jen v2 a `tone="soft"`: kolik kusů už je v účtu, naformátované („2“). Prázdné nebo bez něj = bez odznaku. */
  count?: string | null
  /**
   * `soft` = dlaždice vzdušné pokladny (Smable Air): jemný tón barvy (18 % na bílém), tmavý text, název nahoře
   * na dva řádky, cena dole vlevo, pevné rozměry 112 px (`compact` 96 px) bez ohledu na `size`. Fotka a štítek
   * skladu fungují dál. Výchozí `solid` = plná barva jako dosud.
   */
  tone?: 'solid' | 'soft'
  /** Jen `tone="soft"`: telefon — 96 px, menší písmo, odznak počtu vpravo dole u ceny místo vpravo nahoře. */
  compact?: boolean
  /**
   * Jen `tone="soft"` bez obrázku: ikona vlevo dole místo ceny (složka, Zpět) — dlaždice, která nic nepřidává,
   * se tak odliší od položky i v šedém tónu. Barvu dědí přes `currentColor`.
   */
  icon?: ReactNode
}

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-700 focus-visible:ring-offset-2'

function ItemTileLegacy({ name, price, color, onClick, disabled, image, imageFit = 'cover', showPrice = true, stock = null }: PosItemTileProps) {
  const [broken, setBroken] = useState<string | null>(null)
  const textClass = color ? readableTextClass(color) : 'text-white'
  const footer = tileFooter({ price, showPrice, stock })
  const withImage = !!image && broken !== image

  if (!withImage) {
    if (stock === null && showPrice) {
      return (
        <button
          type="button"
          onClick={onClick}
          disabled={disabled}
          style={color ? { backgroundColor: color } : undefined}
          className={`flex h-[120px] w-full flex-col justify-between rounded-lg p-3 text-left transition active:scale-[0.98] disabled:opacity-40 ${FOCUS} ${
            color ? '' : 'bg-brand-500 hover:bg-brand-600'
          } ${textClass}`}
        >
          <span className="line-clamp-3 text-[14px] font-semibold leading-[17px]">{name}</span>
          <span className="self-end text-[13px] leading-4">{price}</span>
        </button>
      )
    }
    return (
      <button
        type="button"
        onClick={onClick}
        disabled={disabled}
        style={color ? { backgroundColor: color } : undefined}
        className={`flex h-[120px] w-full flex-col justify-between rounded-lg p-3 text-left transition active:scale-[0.98] disabled:opacity-40 ${FOCUS} ${
          color ? '' : 'bg-brand-500 hover:bg-brand-600'
        } ${textClass}`}
      >
        <span className="line-clamp-3 text-[14px] font-semibold leading-[17px]">{name}</span>
        <span className="flex min-h-4 items-end justify-between gap-2 text-[13px] leading-4">
          <span className="min-w-0 truncate">{footer.left}</span>
          {footer.right !== null && <span className="shrink-0">{footer.right}</span>}
        </span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      style={color ? { backgroundColor: color } : undefined}
      className={`relative flex h-[120px] w-full flex-col justify-end overflow-hidden rounded-lg text-left transition active:scale-[0.98] disabled:opacity-40 ${FOCUS} ${
        color ? '' : 'bg-brand-500 hover:bg-brand-600'
      } ${textClass}`}
    >
      <img
        src={image}
        alt=""
        loading="lazy"
        decoding="async"
        onError={() => setBroken(image)}
        className={imageFit === 'contain' ? 'min-h-0 w-full flex-1 object-contain' : 'absolute inset-0 h-full w-full object-cover'}
      />
      <span
        style={color ? { backgroundColor: color } : undefined}
        className={`relative flex flex-col gap-0.5 px-2 py-1.5 ${color ? '' : 'bg-brand-500'}`}
      >
        <span className="line-clamp-2 text-[14px] font-semibold leading-[17px]">{name}</span>
        {(footer.left !== null || footer.right !== null) && (
          <span className="flex min-h-4 items-end justify-between gap-2 text-[13px] leading-4">
            <span className="min-w-0 truncate">{footer.left}</span>
            {footer.right !== null && <span className="shrink-0">{footer.right}</span>}
          </span>
        )}
      </span>
    </button>
  )
}

/** Dlaždice položky — rozměr a typografie podle Airu (120 px, název vlevo nahoře, cena vpravo dole). S `image` je název s cenou a skladem v pruhu dole; `imageFit="contain"` dá obrázek celý nad pruh, `showPrice` a `stock` řídí spodní řádek. Se `size` kreslí dlaždici v2 (viz `size`), s `tone="soft"` dlaždici vzdušné pokladny. */
export function PosItemTile(props: PosItemTileProps) {
  if (props.size || props.tone === 'soft') {
    return (
      <ItemTileV2
        name={props.name}
        price={props.price}
        color={props.color}
        onClick={props.onClick}
        disabled={props.disabled}
        image={props.image}
        imageFit={props.imageFit ?? 'cover'}
        showPrice={props.showPrice ?? true}
        stock={props.stock ?? null}
        stockLevel={props.stockLevel ?? 'ok'}
        size={props.size ?? 's'}
        count={props.count ?? null}
        tone={props.tone ?? 'solid'}
        compact={props.compact ?? false}
        icon={props.icon ?? null}
      />
    )
  }
  return <ItemTileLegacy {...props} />
}
