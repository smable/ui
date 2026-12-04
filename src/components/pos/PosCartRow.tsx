import { Minus, Plus, Trash } from 'lucide-react'
import { DANGER_TEXT } from './status'

export interface PosCartRowProps {
  qty: string
  name: string
  /** Druhý řádek pod názvem (přísady jídla); bez něj se nekreslí. */
  detail?: string
  /** Částka řádku tak, jak ji chce konzument zobrazit (pokladna: po slevě na položku), naformátovaná. */
  price: string
  /** Sleva zobrazená pod částkou („−8,90“); bez ní se druhý řádek nekreslí. */
  discount?: string
  onIncrement: () => void
  onDecrement: () => void
  /** Klik na název (detail řádku). */
  onClick?: () => void
  /** Ubrání řádek odebere (poslední kus) — místo − se kreslí červený koš jako v Airu. Rozhoduje konzument podle svého košíku. */
  last?: boolean
  /**
   * `airy` = řádek vzdušné pokladny (Smable Air): aspoň 56 px, vlevo − (počet v kolečku) + vždy vidět, název 17 px
   * nejvýš na dva řádky, cena vpravo, bez vlastního vodorovného odsazení (odsazení dává karta účtu).
   * Výchozí `classic` = řádek jako dosud.
   */
  variant?: 'classic' | 'airy'
}

const DANGER = DANGER_TEXT
const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500'

function AiryCartRow({ qty, name, detail, price, discount, onIncrement, onDecrement, onClick, last }: PosCartRowProps) {
  const step = `flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${FOCUS}`
  return (
    <div className="flex min-h-[56px] items-center gap-3 border-b border-neutral-100">
      <div className="flex shrink-0 items-center">
        {last ? (
          <button type="button" aria-label={`Odebrat ${name}`} onClick={onDecrement} className={`${step} ${DANGER} hover:bg-red-50 active:bg-red-100`}>
            <Trash aria-hidden strokeWidth={2.2} className="h-[18px] w-[18px]" />
          </button>
        ) : (
          <button type="button" aria-label={`Ubrat ${name}`} onClick={onDecrement} className={`${step} text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200`}>
            <Minus aria-hidden strokeWidth={2.4} className="h-[18px] w-[18px]" />
          </button>
        )}
        {/* Pevná šířka pro 1–2 číslice: − a + i názvy pod sebou lícují; delší počet (váha) kolečko roztáhne. */}
        <span className="flex min-w-9 justify-center">
          <span className="inline-flex h-7 min-w-7 items-center justify-center rounded-full bg-neutral-100 px-1.5 text-[14px] font-semibold tabular-nums text-neutral-900">
            {qty}
          </span>
        </span>
        <button type="button" aria-label={`Přidat ${name}`} onClick={onIncrement} className={`${step} text-neutral-900 hover:bg-neutral-100 active:bg-neutral-200`}>
          <Plus aria-hidden strokeWidth={2.4} className="h-[18px] w-[18px]" />
        </button>
      </div>
      <button
        type="button"
        onClick={onClick}
        disabled={!onClick}
        className={`min-w-0 flex-1 self-stretch rounded-lg py-2 text-left text-[17px] leading-[21px] text-neutral-900 disabled:cursor-default ${FOCUS}`}
      >
        <span className="line-clamp-2">{name}</span>
        {detail && <span className="mt-0.5 block text-[13px] leading-4 text-neutral-600">{detail}</span>}
      </button>
      <div className="flex shrink-0 flex-col items-end">
        <span className="whitespace-nowrap text-[17px] font-medium tabular-nums text-neutral-900">{price}</span>
        {discount && <span className="whitespace-nowrap text-[13px] font-semibold tabular-nums text-brand-800">{discount}</span>}
      </div>
    </div>
  )
}

export function PosCartRow(props: PosCartRowProps) {
  if (props.variant === 'airy') return <AiryCartRow {...props} />
  const { qty, name, detail, price, discount, onIncrement, onDecrement, onClick, last = false } = props
  const step = 'flex h-[42px] w-[42px] items-center justify-center rounded-md text-[17px] font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500'
  return (
    <div className="flex items-center gap-2.5 border-b border-neutral-200 px-4 py-1.5">
      <div className="flex items-center">
        {last ? (
          <button type="button" aria-label={`Odebrat ${name}`} onClick={onDecrement} className={`${step} ${DANGER} hover:bg-red-50`}>
            <Trash aria-hidden className="h-[18px] w-[18px]" />
          </button>
        ) : (
          <button type="button" aria-label={`Ubrat ${name}`} onClick={onDecrement} className={`${step} text-neutral-600 hover:bg-neutral-100`}>−</button>
        )}
        <span className="min-w-[24px] text-center text-[15px] font-semibold tabular-nums text-neutral-900">{qty}</span>
        <button type="button" aria-label={`Přidat ${name}`} onClick={onIncrement} className={`${step} text-brand-500 hover:bg-brand-50`}>+</button>
      </div>
      <button type="button" onClick={onClick} disabled={!onClick} className="min-w-0 flex-1 self-stretch truncate text-left text-[15px] font-semibold text-neutral-900 disabled:cursor-default">
        {name}
        {detail && <span className="block truncate text-[12px] font-normal text-neutral-600">{detail}</span>}
      </button>
      <div className="flex flex-col items-end">
        <span className="text-[15px] font-semibold text-neutral-900">{price}</span>
        {discount && <span className="text-[11px] text-red-500">{discount}</span>}
      </div>
    </div>
  )
}
