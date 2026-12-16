'use client'
import { useEffect, useState } from 'react'
import { NAKSHATRAS, RASHIS, DAYS, GENDERS, taarabala, chandrabala, gurubala, panchaka, kujaDosha } from '@/lib/bala'

type Out = { good: boolean; title: string; detail?: string } | null

const card: React.CSSProperties = {
  background: 'white', border: '1px solid var(--border-warm)', borderRadius: 18,
  padding: 'clamp(16px,3vw,26px)', boxShadow: '0 6px 24px rgba(249,115,22,0.07)',
}
const label: React.CSSProperties = { display: 'block', fontSize: '0.8rem', fontWeight: 700, color: 'var(--text-muted)', margin: '14px 0 6px' }
const select: React.CSSProperties = {
  width: '100%', minWidth: 0, height: 46, padding: '0 12px', borderRadius: 10,
  border: '1.5px solid var(--border-warm)', background: 'var(--ivory-warm)',
  fontFamily: 'var(--font-body)', fontSize: '0.92rem', color: 'var(--text-body)',
}
const btn: React.CSSProperties = {
  marginTop: 18, height: 46, padding: '0 24px', border: 'none', borderRadius: 10, cursor: 'pointer',
  background: 'linear-gradient(135deg,var(--saffron),var(--saffron-deep))', color: 'white',
  fontFamily: 'var(--font-body)', fontSize: '0.92rem', fontWeight: 700, boxShadow: '0 4px 14px rgba(249,115,22,0.3)',
}

function Result({ out }: { out: Out }) {
  return (
    <div aria-live="polite" style={{ marginTop: 16, minHeight: 0 }}>
      {out && (
        <div style={{
          padding: '12px 14px', borderRadius: 12, fontWeight: 600, lineHeight: 1.5,
          background: out.good ? '#DCFCE7' : '#FEE2E2',
          border: `1px solid ${out.good ? '#86EFAC' : '#FCA5A5'}`,
          color: out.good ? '#14532D' : '#7F1D1D',
        }}>
          <span aria-hidden>{out.good ? '✓ ' : '✕ '}</span>{out.title}
          {out.detail && <div style={{ fontWeight: 400, fontSize: '0.85rem', marginTop: 2 }}>{out.detail}</div>}
        </div>
      )}
    </div>
  )
}

function Meaning({ children }: { children: React.ReactNode }) {
  return (
    <details style={{ marginTop: 10 }}>
      <summary style={{ cursor: 'pointer', color: 'var(--saffron-deep)', fontWeight: 600, fontSize: '0.88rem' }}>What it means</summary>
      <div style={{ fontSize: '0.9rem', lineHeight: 1.75, color: 'var(--text-body)', marginTop: 8 }}>{children}</div>
    </details>
  )
}

const Opts = ({ list }: { list: readonly string[] }) => <>{list.map((n, i) => <option key={n} value={i}>{n}</option>)}</>

function todayIST() { return new Date(Date.now() + 5.5 * 3600e3).toISOString().slice(0, 10) }

export default function BalaCalculators() {
  const [date, setDate] = useState('')
  const [sky, setSky] = useState<{ nak: string; moon: string; guru: string; time: string } | null>(null)
  const [n, setN] = useState(0), [t, setT] = useState(0), [tOut, setTOut] = useState<Out>(null)
  const [r1, setR1] = useState(0), [m, setM] = useState(0), [cOut, setCOut] = useState<Out>(null)
  const [r2, setR2] = useState(0), [g, setG] = useState(0), [gOut, setGOut] = useState<Out>(null)
  const [pd, setPd] = useState(0), [pn, setPn] = useState(0), [pOut, setPOut] = useState<Out>(null)
  const [kf, setKf] = useState({ lagna: '', nak: '', chandra: '', shukra: '', kuja: '', gender: '' })
  const [kOut, setKOut] = useState<Out | 'missing'>(null)

  useEffect(() => { setDate(todayIST()) }, [])
  useEffect(() => {
    if (!date) return
    const [y, mo, d] = date.split('-').map(Number)
    if (!y || !mo || !d) return
    let live = true
    import('@/lib/panchang').then(({ skyAtSunrise }) => {
      if (!live) return
      const k = skyAtSunrise(y, mo, d)
      setT(k.nakshatra); setM(k.moonRashi); setG(k.guruRashi)
      setPn(k.nakshatra); setPd(new Date(Date.UTC(y, mo - 1, d)).getUTCDay())
      setTOut(null); setCOut(null); setGOut(null); setPOut(null)
      setSky({
        nak: NAKSHATRAS[k.nakshatra], moon: RASHIS[k.moonRashi], guru: RASHIS[k.guruRashi],
        time: k.when.toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', timeZone: 'Asia/Kolkata' }),
      })
    }).catch(() => setSky(null))
    return () => { live = false }
  }, [date])

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <section style={{ ...card, background: 'linear-gradient(135deg,#FFF3E6,#E8F5F2)' }} aria-labelledby="sky">
        <h2 id="sky" style={h2}>Sky for the day</h2>
        <label htmlFor="sky-d" style={label}>Date to check</label>
        <input id="sky-d" type="date" value={date} onChange={e => e.target.value && setDate(e.target.value)} style={{ ...select, maxWidth: 260 }} />
        {sky ? (
          <p style={{ fontSize: '0.92rem', lineHeight: 1.8, color: 'var(--text-body)', margin: '14px 0 0' }}>
            At sunrise in Bengaluru ({sky.time}): <strong>Nakshatra {sky.nak}</strong> · <strong>Moon in {sky.moon}</strong> · <strong>Jupiter in {sky.guru}</strong>.
            <br />These are filled into the calculators below. Choose your own Nakshatra and Rashi, then calculate.
          </p>
        ) : null}
        <p style={{ fontSize: '0.78rem', lineHeight: 1.6, color: 'var(--text-faint)', margin: '10px 0 0' }}>
          Calculated with the Lahiri (Chitrapaksha) ayanamsa. The Moon can change Nakshatra during the day, so for an exact muhurtam please check the Panchanga or ask us.
        </p>
      </section>
      {/* Taarabala */}
      <section style={card} aria-labelledby="taara">
        <h2 id="taara" style={h2}>Taarabala Calculator</h2>
        <Meaning>
          <p><strong>Taarabala</strong> is the strength of a star (nakshatra) in relation to a person&apos;s birth Nakshatra. It is used to judge how auspicious a day is for starting new ventures, performing rituals and other important activities. Days whose nakshatra falls under Sampat, Kshema, Sadhana, Mitra and Parama Mitra are generally considered auspicious. Vipat, Pratyak and Naidhana (Vadha) are considered inauspicious.</p>
          <p style={{ marginTop: 8 }}><strong>How to use:</strong> select your birth Nakshatra and the Nakshatra of the day you want to check (see today&apos;s Panchanga).</p>
        </Meaning>
        <label htmlFor="t-n" style={label}>Your Nakshatra</label>
        <select id="t-n" style={select} value={n} onChange={e => setN(+e.target.value)}><Opts list={NAKSHATRAS} /></select>
        <label htmlFor="t-d" style={label}>Day&apos;s Nakshatra</label>
        <select id="t-d" style={select} value={t} onChange={e => setT(+e.target.value)}><Opts list={NAKSHATRAS} /></select>
        <button type="button" style={btn} onClick={() => {
          const b = taarabala(n, t)
          setTOut({ good: b.good, title: `Taarabala: ${b.name} (${b.good ? 'Good' : 'Not good'})` })
        }}>Calculate Taarabala</button>
        <Result out={tOut} />
        <p style={note}><strong>Note:</strong> If unavoidable, donate vegetables for Janmataare, jaggery for Vipattaare, salt for Pratyaktaare, and sesame, gold, cloth etc. for Vadhataare. The dosha can be resolved if these donations are made.</p>
      </section>

      {/* Chandrabala */}
      <section style={card} aria-labelledby="chandra">
        <h2 id="chandra" style={h2}>Chandrabala Calculator</h2>
        <Meaning>
          <p><strong>Chandrabala</strong> is the strength and favourable position of the Moon at a given time, counted from your birth Moon sign (Rashi). It is an important factor in muhurta. The Moon is generally considered auspicious in the 1st (Janma), 3rd, 6th, 7th, 10th and 11th from your Rashi, and inauspicious in the 2nd, 4th, 5th, 8th, 9th and 12th.</p>
          <p style={{ marginTop: 8 }}><strong>How to use:</strong> select your Rashi and the Rashi where the Moon is placed on the day (see the Panchanga).</p>
        </Meaning>
        <label htmlFor="c-r" style={label}>Your Rashi</label>
        <select id="c-r" style={select} value={r1} onChange={e => setR1(+e.target.value)}><Opts list={RASHIS} /></select>
        <label htmlFor="c-m" style={label}>Current Chandra (Moon) Rashi</label>
        <select id="c-m" style={select} value={m} onChange={e => setM(+e.target.value)}><Opts list={RASHIS} /></select>
        <button type="button" style={btn} onClick={() => {
          const b = chandrabala(r1, m)
          setCOut({ good: b.good, title: `Chandrabala: ${b.name} (${b.good ? 'Good' : 'Not good'})`, detail: `Moon is in the ${ord(b.count)} from your Rashi.` })
        }}>Calculate Chandrabala</button>
        <Result out={cOut} />
      </section>

      {/* Gurubala */}
      <section style={card} aria-labelledby="guru">
        <h2 id="guru" style={h2}>Gurubala Calculator</h2>
        <Meaning>
          <p><strong>Gurubala</strong> is the strength and favourable position of Jupiter (Guru), the most benefic planet, associated with wisdom, prosperity and spiritual growth. It is used to judge the auspiciousness of a period for starting important activities, spiritual practices and significant decisions. Jupiter is considered favourable in the 2nd, 5th, 7th, 9th and 11th from your Rashi.</p>
          <p style={{ marginTop: 8 }}><strong>How to use:</strong> select your Rashi and the Rashi where Jupiter is currently placed.</p>
        </Meaning>
        <label htmlFor="g-r" style={label}>Your Rashi</label>
        <select id="g-r" style={select} value={r2} onChange={e => setR2(+e.target.value)}><Opts list={RASHIS} /></select>
        <label htmlFor="g-g" style={label}>Current Guru (Jupiter) Rashi</label>
        <select id="g-g" style={select} value={g} onChange={e => setG(+e.target.value)}><Opts list={RASHIS} /></select>
        <button type="button" style={btn} onClick={() => {
          const b = gurubala(r2, g)
          setGOut({ good: b.good, title: `Gurubala: ${b.good ? 'Yes (favourable)' : 'No (not favourable)'}`, detail: `Jupiter is in the ${ord(b.count)} from your Rashi.` })
        }}>Calculate Gurubala</button>
        <Result out={gOut} />
      </section>

      {/* Panchaka */}
      <section style={card} aria-labelledby="panchaka">
        <h2 id="panchaka" style={h2}>Panchaka Calculator</h2>
        <Meaning>
          <p><strong>Panchaka</strong> refers to a group of five inauspicious combinations based on the day and the nakshatra. It is considered during auspicious events to avoid obstacles.</p>
          <p style={{ marginTop: 8 }}><strong>How to use:</strong> the day and Nakshatra are filled in from &ldquo;Sky for the day&rdquo; above; you can change them.</p>
        </Meaning>
        <label htmlFor="p-d" style={label}>Day</label>
        <select id="p-d" style={select} value={pd} onChange={e => setPd(+e.target.value)}><Opts list={DAYS} /></select>
        <label htmlFor="p-n" style={label}>Nakshatra</label>
        <select id="p-n" style={select} value={pn} onChange={e => setPn(+e.target.value)}><Opts list={NAKSHATRAS} /></select>
        <button type="button" style={btn} onClick={() => {
          const bad = panchaka(pd, pn)
          setPOut({ good: !bad, title: bad ? 'The selected combination of day and nakshatra falls under Panchaka. It is considered inauspicious.' : 'The selected combination does not fall under Panchaka.' })
        }}>Check Panchaka</button>
        <Result out={pOut} />
      </section>

      {/* Kuja Dosha */}
      <section style={card} aria-labelledby="kuja">
        <h2 id="kuja" style={h2}>Kuja Dosha Calculator</h2>
        <form noValidate onSubmit={e => {
          e.preventDefault()
          if (Object.values(kf).some(v => v === '')) { setKOut('missing'); return }
          const r = kujaDosha(+kf.lagna, +kf.chandra, +kf.shukra, +kf.kuja, kf.gender as 'Male' | 'Female', +kf.nak)
          setKOut({ good: r.points === 0, title: `Kuja Dosha Points: ${r.points.toFixed(2)}`, detail: r.reason || undefined })
        }}>
          {([
            ['lagna', 'Birth time Lagna (Rashi)', RASHIS], ['nak', 'Your Nakshatra', NAKSHATRAS], ['chandra', 'Chandra house (Rashi)', RASHIS],
            ['shukra', 'Shukra house (Rashi)', RASHIS], ['kuja', 'Kuja house (Rashi)', RASHIS], ['gender', 'Gender', GENDERS],
          ] as const).map(([key, text, list]) => (
            <div key={key}>
              <label htmlFor={`k-${key}`} style={label}>{text}</label>
              <select id={`k-${key}`} style={select} value={kf[key]} onChange={e => { setKf({ ...kf, [key]: e.target.value }); setKOut(null) }}>
                <option value="">Select</option>
                {list.map((n, i) => <option key={n} value={key === 'gender' ? n : key === 'nak' ? i : i + 1}>{n}</option>)}
              </select>
            </div>
          ))}
          <button type="submit" style={btn}>Calculate Kuja Dosha</button>
        </form>
        {kOut === 'missing' ? <p role="alert" style={{ color: '#7F1D1D', fontWeight: 600, marginTop: 14 }}>Please select all the fields.</p> : <Result out={kOut} />}
        <p style={note}>Indicative only. For marriage matching, please consult your Purohit/Pandit.</p>
      </section>
    </div>
  )
}

const h2: React.CSSProperties = { fontFamily: 'var(--font-display)', fontSize: 'clamp(1.25rem,3vw,1.6rem)', fontWeight: 700, color: 'var(--text-dark)', margin: 0 }
const note: React.CSSProperties = { fontSize: '0.84rem', lineHeight: 1.7, color: 'var(--text-muted)', marginTop: 14 }
function ord(n: number) { return n === 1 ? '1st (Janma)' : n === 2 ? '2nd' : n === 3 ? '3rd' : `${n}th` }
