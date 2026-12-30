import Link from 'next/link'

// Plain answers in the words people actually search with (pujari, puja, Bangalore, at home...).
const link = { color: 'var(--saffron-deep)', fontWeight: 700 }
const FAQ: { q: string; a: React.ReactNode }[] = [
  { q: 'How do I book a Purohit, Pandit or Pujari in Bangalore?', a: <>Choose your pooja on our <Link href="/puja-services" style={link}>services page</Link>, or call or WhatsApp us on <a href="https://wa.me/919742155777" style={link}>+91 97421 55777</a>. We confirm the date, Muhurtam and quotation, and arrange a verified Purohit/Pandit for you.</> },
  { q: 'How do I find a Pujari or Purohit near me?', a: <>Tell us your area and we arrange a Purohit who can come to you. We serve all of Bengaluru, including Jayanagar, Basavanagudi, Malleshwaram, Rajajinagar, Vijayanagar, Banashankari, JP Nagar, Whitefield, Electronic City and Yelahanka, and nearby places.</> },
  { q: 'Can I book an Aynoru (Ayyanavaru) for a pooje?', a: <>Yes. Whether you say Aynoru, Ayyanoru, Ayyanavaru, Pujari, Purohit or Pandit, you can book one here for any pooje. <span lang="kn">ಅಯ್ನೋರು, ಅಯ್ಯನವರು ಅಥವಾ ಪುರೋಹಿತರನ್ನು ಪೂಜೆಗೆ ಬುಕ್ ಮಾಡಿ.</span></> },
  { q: 'Do you take Lingayat pooje bookings?', a: <>Yes. Tell us your family tradition when you book, and we arrange an Ayyanavaru or Purohit who follows Lingayat customs.</> },
  { q: 'Can I book a puja at home?', a: <>Yes. Our Purohits perform poojas and homas at your home, office, shop or function hall in and around Bengaluru (Bangalore). Popular ones are Griha Pravesh, Satyanarayana Pooja and Ganapati Homa.</> },
  { q: 'Can a pooja be performed at a temple?', a: <>Please contact us for poojas at any temple. Call or WhatsApp <a href="https://wa.me/919742155777" style={link}>+91 97421 55777</a> with the temple name and your preferred date, and we will tell you what is possible.</> },
  { q: 'Can the priest perform the puja in my language?', a: <>Yes. Our Purohits and Pandits speak Kannada, Telugu, Hindi and English. Tell us your preference when you book.</> },
  { q: 'Do I need to buy the pooja items myself?', a: <>That is your choice. We arrange the Saamagri and Alankara (decoration) if you opt for it. You can also order items from <Link href="/shop" style={link}>Pooja Bhandar</Link>, our online shop.</> },
  { q: 'I cannot be there in person. Can I join online?', a: <>Yes. With <Link href="/epuja" style={link}>E-Pooja</Link>, the Purohit performs the puja live over video call and you take part from anywhere.</> },
]

export default function HomeFaq() {
  return (
    <section style={{ padding: '64px 6%', background: 'var(--ivory)' }}>
      <div style={{ maxWidth: 860, margin: '0 auto' }}>
        <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(1.7rem,4vw,2.5rem)', fontWeight: 700, lineHeight: 1.2, textAlign: 'center', color: 'var(--text-dark)', marginBottom: 26 }}>
          Booking a Pooja: Common Questions
        </h2>
        {FAQ.map((f, i) => (
          <details key={f.q} open={i === 0} style={{ background: 'white', border: '1px solid var(--border-warm)', borderRadius: 14, marginBottom: 12, padding: '4px 20px' }}>
            <summary style={{ cursor: 'pointer', padding: '14px 0', fontWeight: 700, color: 'var(--text-dark)', lineHeight: 1.4 }}>{f.q}</summary>
            <p style={{ margin: 0, padding: '0 0 16px', lineHeight: 1.7, color: 'var(--text-dark)' }}>{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}
