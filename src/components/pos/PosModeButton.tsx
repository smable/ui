import type { ReactNode } from 'react'

export interface PosModeButtonProps {
  /** Ikona režimu (např. lucide). Velikost nastaví tlačítko, barvu dědí přes `currentColor`. */
  icon: ReactNode
  /** Knihovna / Kalkulačka. Na telefonu jen pro čtečky (`aria-label`). */
  label: string
  selected: boolean
  onClick: () => void
  /** Telefon: jen ikona, 44 × 44 px. */
  compact?: boolean
}

const FOCUS = 'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-brand-500'

/**
 * Přepínač režimu zadávání vedle pruhu kategorií (Smable Air): ikona s popiskem pod ní, 76 × 56 px, vybraný černý.
 * Víc tlačítek patří do skupiny `<div role="group" aria-label="Režim zadávání" className="flex rounded-full bg-white">`.
 */
export function PosModeButton({ icon, label, selected, onClick, compact = false }: PosModeButtonProps) {
  const tone = selected ? 'bg-neutral-900 text-white' : 'text-neutral-600 hover:text-neutral-900'
  if (compact) {
    return (
      <button
        type="button"
        aria-pressed={selected}
        aria-label={label}
        onClick={onClick}
        className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tone} ${FOCUS}`}
      >
        <span aria-hidden className="flex h-[19px] w-[19px] items-center justify-center [&_svg]:h-[19px] [&_svg]:w-[19px]">{icon}</span>
      </button>
    )
  }
  return (
    <button
      type="button"
      aria-pressed={selected}
      onClick={onClick}
      className={`flex h-14 w-[76px] shrink-0 flex-col items-center justify-center gap-0.5 rounded-full ${tone} ${FOCUS}`}
    >
      <span aria-hidden className="flex h-[18px] w-[18px] items-center justify-center [&_svg]:h-[18px] [&_svg]:w-[18px]">{icon}</span>
      <span className="text-[11px] font-semibold leading-[13px]">{label}</span>
    </button>
  )
}
