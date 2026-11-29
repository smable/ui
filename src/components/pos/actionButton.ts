export type PosActionSize = 'sm' | 'md' | 'lg'

/**
 * Rozměry vzdušných tlačítek (Smable Air): výška, radius, vodorovné odsazení a písmo. Třídy celé kvůli Tailwindu.
 * `soft` = Uložit účet / Zrušit účet, `pay` = Zaplatit {částka}.
 */
export const ACTION_SIZE: Record<'soft' | 'pay', Record<PosActionSize, string>> = {
  soft: {
    sm: 'h-12 rounded-[14px] px-3 text-[15px]',
    md: 'h-[52px] rounded-2xl px-4 text-[17px]',
    lg: 'h-16 rounded-[18px] px-4 text-[17px]',
  },
  pay: {
    sm: 'h-14 rounded-[14px] px-4 text-[17px]',
    md: 'h-[60px] rounded-2xl px-5 text-[19px]',
    lg: 'h-16 rounded-[18px] px-6 text-[20px]',
  },
}
