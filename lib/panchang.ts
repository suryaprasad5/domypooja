// Sidereal (Lahiri) Moon and Jupiter positions, computed in the browser with astronomy-engine.
// Tropical longitude (ecliptic of date) minus the Lahiri ayanamsa for that date.
import * as A from 'astronomy-engine'

const AYANAMSA_J2000 = 23.857092 // Lahiri (Chitrapaksha) at J2000.0
const BENGALURU = new A.Observer(12.9716, 77.5946, 920)

const norm = (d: number) => ((d % 360) + 360) % 360
/** Lahiri ayanamsa: J2000 value plus general precession in longitude (IAU 2006), T in Julian centuries. */
function ayanamsa(t: A.AstroTime): number {
  const T = t.tt / 36525
  return AYANAMSA_J2000 + (5028.796195 * T + 1.1054348 * T * T) / 3600
}
function sidereal(body: A.Body, t: A.AstroTime): number {
  const v = A.GeoVector(body, t, false)
  return norm(A.Ecliptic(v).elon - ayanamsa(t))
}

export type Sky = { when: Date; moonLon: number; guruLon: number; nakshatra: number; moonRashi: number; guruRashi: number; sunrise: boolean }

/** Positions at a given instant. */
export function skyAt(when: Date, sunrise = false): Sky {
  const t = A.MakeTime(when)
  const moonLon = sidereal(A.Body.Moon, t)
  const guruLon = sidereal(A.Body.Jupiter, t)
  return {
    when, moonLon, guruLon, sunrise,
    nakshatra: Math.floor(moonLon / (360 / 27)),
    moonRashi: Math.floor(moonLon / 30),
    guruRashi: Math.floor(guruLon / 30),
  }
}

/** Positions at sunrise in Bengaluru on the given calendar day (IST), as the Panchanga reckons the day. */
export function skyAtSunrise(y: number, m: number, d: number): Sky {
  const startUtc = new Date(Date.UTC(y, m - 1, d, 0, 0) - 5.5 * 3600e3) // 00:00 IST
  const rise = A.SearchRiseSet(A.Body.Sun, BENGALURU, +1, startUtc, 1)
  return skyAt(rise ? rise.date : new Date(startUtc.getTime() + 6.25 * 3600e3), true)
}
