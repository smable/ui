/**
 * Barva dlaždice přichází z backoffice (`buttons.display.button_color`, hex).
 * Text musí zůstat čitelný i na žluté nebo bílé — tmavý text, když kontrast
 * bílé proti barvě (WCAG) je ≤ 3:1. Parita s gitposem (`ButtonsTabletAdapter`,
 * `getColorRatio()`) a Airem (`HexColorContrast.gitposColorRatio`).
 */
export function readableTextClass(hex: string | null | undefined): 'text-white' | 'text-neutral-900' {
  if (!hex) return 'text-white'
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return 'text-white'
  const n = parseInt(m[1], 16)
  const channel = (v: number) => {
    const c = v / 255
    return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
  }
  const lum = 0.2126 * channel((n >> 16) & 255) + 0.7152 * channel((n >> 8) & 255) + 0.0722 * channel(n & 255)
  return 1.05 / (lum + 0.05) <= 3 ? 'text-neutral-900' : 'text-white'
}

/** Podíl barvy z backoffice v jemném tónu dlaždice vzdušné pokladny (zbytek je bílá). */
export const SOFT_TINT = 0.18

/**
 * Jemný tón dlaždice vzdušné pokladny (Smable Air): 18 % barvy na bílém, každý kanál
 * `255 − (255 − c) × 0,18` zaokrouhlený. Text na něm je vždy tmavý. Neplatná nebo chybějící barva = `null`.
 */
export function softTint(hex: string | null | undefined): string | null {
  if (!hex) return null
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim())
  if (!m) return null
  const n = parseInt(m[1], 16)
  const channel = (c: number) => Math.round(255 - (255 - c) * SOFT_TINT).toString(16).padStart(2, '0')
  return `#${channel((n >> 16) & 255)}${channel((n >> 8) & 255)}${channel(n & 255)}`
}
