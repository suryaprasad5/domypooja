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

export const DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const

/** Panchaka (as per the original calculator): Dhanishta–Revati on Sunday, Tuesday or Friday. */
export function panchaka(day: number, nakshatra: number): boolean {
  return nakshatra >= 22 && [0, 2, 5].includes(day)
}

export const GENDERS = ['Male', 'Female'] as const

const KUJA_HOUSES = [1, 2, 4, 5, 7, 8, 12]
const MALE_EXTRA = [2, 7, 8]
const FEMALE_EXTRA = [4, 8, 12]
// Nakshatra indexes: Ashwini, Mrigashira, Punarvasu, Pushya, Ashlesha, Uttara Phalguni, Swati, Anuradha,
// Purva Ashadha, Uttara Ashadha, Shravana, Uttara Bhadrapada, Revati
const KUJA_EXCEPTION_NAKSHATRAS = [0, 4, 6, 7, 8, 11, 14, 16, 19, 20, 21, 25, 26]

function dist(from: number, to: number) { const d = (to - from + 12) % 12; return d === 0 ? 12 : d }

/** Kuja Dosha points. All rashis are 1–12 (Mesha = 1), nakshatra is 0–26. */
export function kujaDosha(lagna: number, chandra: number, shukra: number, kuja: number, gender: 'Male' | 'Female', nakshatra: number): { points: number; reason: string } {
  let pts = 0
  let reason = ''
  const extra = (d: number) => (gender === 'Male' && MALE_EXTRA.includes(d)) || (gender === 'Female' && FEMALE_EXTRA.includes(d)) ? 0.5 : 0
  const l = dist(lagna, kuja)
  if (KUJA_HOUSES.includes(l)) pts += 2 + extra(l)
  const c = dist(chandra, kuja)
  if (KUJA_HOUSES.includes(c)) pts += 1 + extra(c)
  const s = dist(shukra, kuja)
  if (KUJA_HOUSES.includes(s)) pts += 1 + extra(s)

  if (KUJA_EXCEPTION_NAKSHATRAS.includes(nakshatra)) { pts = 0; reason = 'Kuja Dosha canceled due to exception Nakshatra.' }
  else if (chandra === 5 || chandra === 11) { pts = 0; reason = 'Kuja Dosha canceled due to Chandra Rashi being Simha or Kumbha.' }
  else if (lagna === 4 || lagna === 5) { pts = 0; reason = 'Kuja Dosha canceled due to Lagna being Karka or Simha.' }
  else if (lagna === 9 || lagna === 12) { pts = pts / 2; reason = 'Kuja Dosha reduced by 50% due to Lagna being Dhanu or Meena.' }
  else if (lagna === 10 || lagna === 11) { pts = pts * 0.25; reason = 'Kuja Dosha reduced by 75% due to Lagna being Makara or Kumbha.' }
  else if (lagna === 1 || lagna === 8) { pts = pts * 0.75; reason = 'Kuja Dosha reduced by 25% due to Lagna being Mesha or Vrischika.' }
  return { points: pts, reason }
}
