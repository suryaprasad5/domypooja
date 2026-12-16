// Taarabala, Chandrabala and Gurubala rules. Pure functions, no side effects.
// Ported from the original calculator; the rules and result names are unchanged.

export const NAKSHATRAS = [
  'Ashwini', 'Bharani', 'Krittika', 'Rohini', 'Mrigashira', 'Ardra', 'Punarvasu', 'Pushya', 'Ashlesha',
  'Magha', 'Purva Phalguni (Pubba)', 'Uttara Phalguni (Uttara)', 'Hasta', 'Chitra', 'Swati', 'Vishakha',
  'Anuradha', 'Jyeshtha', 'Mula', 'Purva Ashadha', 'Uttara Ashadha', 'Shravana', 'Dhanishta',
  'Shatabhisha', 'Purva Bhadrapada', 'Uttara Bhadrapada', 'Revati',
] as const

export const RASHIS = [
  'Mesha (Aries)', 'Vrishabha (Taurus)', 'Mithuna (Gemini)', 'Karkataka (Cancer)', 'Simha (Leo)',
  'Kanya (Virgo)', 'Tula (Libra)', 'Vrischika (Scorpio)', 'Dhanu (Sagittarius)', 'Makara (Capricorn)',
  'Kumbha (Aquarius)', 'Meena (Pisces)',
] as const

export type Bala = { name: string; good: boolean; count: number }

const TAARA: { name: string; good: boolean }[] = [
  { name: 'Janmataare', good: false },
  { name: 'Sampattaare', good: true },
  { name: 'Vipattaare', good: false },
  { name: 'Kshemataare', good: true },
  { name: 'Pratyaktaare', good: false },
  { name: 'Saadhakataare', good: true },
  { name: 'Vadhataare', good: false },
  { name: 'Mitrataare', good: true },
  { name: 'Paramamaitrataare', good: true },
]

const CHANDRA: { name: string; good: boolean }[] = [
  { name: 'Dehasoukhya', good: true },        // 1
  { name: 'Kalaha', good: false },            // 2
  { name: 'Dravyalaabha', good: true },       // 3
  { name: 'Rogabhaya', good: false },         // 4
  { name: 'Karyavikalpa', good: false },      // 5
  { name: 'Shatrunaasha', good: true },       // 6
  { name: 'Soukhyavriddhi', good: true },     // 7
  { name: 'Arogyavriddhi', good: true },      // 8
  { name: 'Karyataamasa', good: false },      // 9
  { name: 'Udyogavriddhi', good: true },      // 10
  { name: 'Ishtarthasiddhi', good: true },    // 11
  { name: 'Dhanavyaya', good: false },        // 12
]

/** Taarabala: count from your nakshatra to the day's nakshatra (both included), then mod 9. */
export function taarabala(natal: number, day: number): Bala {
  const count = ((day - natal + 27) % 27) + 1
  const r = count % 9
  const t = TAARA[r === 0 ? 8 : r - 1]
  return { ...t, count }
}

/** House (1–12) of the target rashi counted from your rashi. */
export function houseFrom(natal: number, current: number): number {
  return ((current - natal + 12) % 12) + 1
}

/** Chandrabala: Moon's house from your Moon sign. */
export function chandrabala(natal: number, moon: number): Bala {
  const count = houseFrom(natal, moon)
  return { ...CHANDRA[count - 1], count }
}

const GURU_GOOD = [2, 5, 7, 9, 11]

/** Gurubala: Jupiter is favourable in the 2nd, 5th, 7th, 9th and 11th from your Moon sign. */
export function gurubala(natal: number, guru: number): { good: boolean; count: number } {
  const count = houseFrom(natal, guru)
  return { good: GURU_GOOD.includes(count), count }
}
