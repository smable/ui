import type { ReactNode } from 'react'
import { type PosStatus, STATUS_DOT } from './status'

export type { PosStatus }

export interface PosStatusBadgeProps {
  status: PosStatus
  children: ReactNode
  /** Klikatelný odznak (např. tiskárna → nastavení). */
  onClick?: () => void
}

export function PosStatusBadge({ status, children, onClick }: PosStatusBadgeProps) {
  const className =
    'inline-flex items-center gap-1.5 rounded-full bg-neutral-200 px-2.5 py-1.5 text-[13px] font-semibold text-neutral-700 whitespace-nowrap'
  const content = (
    <>
      <span aria-hidden className={`h-2 w-2 rounded-full ${STATUS_DOT[status]}`} />
      {children}
    </>
  )
  return onClick ? (
    <button type="button" onClick={onClick} className={`${className} relative before:absolute before:inset-x-0 before:-inset-y-[6px] hover:bg-neutral-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500`}>
      {content}
    </button>
  ) : (
    <span className={className}>{content}</span>
  )
}
