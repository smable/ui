export type PosStatus = 'ok' | 'warning' | 'error'

/** Tečka stavu: success / warning / error (návrh Air #10B981 / #F59E0B / #EF4444). Třídy celé kvůli Tailwindu. */
export const STATUS_DOT: Record<PosStatus, string> = {
  ok: 'bg-emerald-500',
  warning: 'bg-amber-500',
  error: 'bg-red-500',
}
