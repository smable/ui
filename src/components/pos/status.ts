export type PosStatus = 'ok' | 'warning' | 'error'

/** Destruktivní text vzdušné pokladny (Zrušit účet, koš u řádku) — návrh Air `#C62828`, v presetu odstín chybí. */
export const DANGER_TEXT = 'text-[#c62828]'

/** Tečka stavu: success / warning / error (návrh Air #10B981 / #F59E0B / #EF4444). Třídy celé kvůli Tailwindu. */
export const STATUS_DOT: Record<PosStatus, string> = {
  ok: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
}
