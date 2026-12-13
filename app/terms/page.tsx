import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS as B } from '@/data/business'

export const metadata = { title: 'Terms of Use — DoMyPooja', description: 'Terms for using DoMyPooja pooja services and Pooja Bhandar shop.' }

export default function Page() {
  return (
    <LegalPage title="Terms of Use"
      intro={`Please read these terms before using ${B.site}, our mobile app, our pooja services or our Pooja Bhandar shop. By using them you agree to these terms.`}
      sections={[
        { h: 'Who we are and what we do', body: <p>{B.brand} is a platform that connects families with experienced Purohits/Pandits for ceremonies in Bengaluru, and also sells pooja items (“Pooja Bhandar”). Pooja services are performed by independent Purohits/Pandits whom we verify and arrange. Products are sold and shipped by us.</p> },
        { h: 'Your account', body: <ul>
          <li>You must give correct details and keep your login private. You are responsible for activity on your account.</li>
          <li>You must be at least 18 years old to book or order.</li>
          <li>We may suspend an account that gives false information or misuses the service.</li>
        </ul> },
        { h: 'Pooja services', body: <ul>
          <li>Service areas: at present only Bengaluru.</li>
          <li>Pooja services do not have fixed online prices. We give you a quotation after you contact us, and your booking is confirmed only when you accept it.</li>
          <li>Saamagri (materials) and Alankara (decoration) are arranged only if you ask for them and are included in your quotation.</li>
          <li>Muhurtam (auspicious time) guidance is free for all users.</li>
          <li>You must give an accurate address, date and time, and make the place reasonably ready. Delays caused by you can shorten or end the service.</li>
          <li>Rituals follow the traditions you tell us. We cannot promise any particular spiritual, astrological or worldly result.</li>
        </ul> },
        { h: 'Pooja Bhandar (products)', body: <ul>
          <li>Product prices are shown in Indian rupees and are fixed on the site. We may correct a pricing or stock error and will tell you before shipping if an order is affected.</li>
          <li>Images are for reference. Natural items such as rudraksha, crystals and wood vary in colour, size and pattern.</li>
          <li>Orders are subject to stock. Shipping, returns and refunds follow our Shipping Policy and Cancellation &amp; Refund Policy.</li>
          <li>Items are for devotional use. They are not medical, financial or guaranteed-outcome products.</li>
        </ul> },
        { h: 'Payments', body: <p>Payments are made through our payment partner or as agreed with you for services after quotation. We do not store card or bank details. You are responsible for any bank or gateway charges that apply to your payment method.</p> },
        { h: 'Cancellations and refunds', body: <p>These are set out in our Cancellation &amp; Refund Policy and Shipping Policy, which form part of these terms.</p> },
        { h: 'Acceptable use', body: <ul>
          <li>Do not misuse the site, attempt to break into it, copy it automatically in bulk, or place false orders.</li>
          <li>Do not behave abusively toward our Purohits/Pandits, delivery partners or staff. We may cancel a service without refund in such cases.</li>
        </ul> },
        { h: 'Content and ownership', body: <p>The logo, text, images, Sanskrit content and design of this site belong to {B.brand} or its licensors. You may not copy or reuse them for commercial purposes without our written permission.</p> },
        { h: 'Our responsibility', body: <p>We take care to provide reliable services and products. To the extent allowed by law, we are not liable for indirect or consequential losses, for events outside our control (weather, strikes, travel disruption, government orders), or for results you expected from a ritual. Our total liability for any booking or order is limited to the amount you paid us for it.</p> },
        { h: 'Changes', body: <p>We may update these terms. The latest version is always on this page, and using the service after an update means you accept it.</p> },
        { h: 'Governing law and disputes', body: <p>These terms are governed by the laws of India. Courts in Bengaluru, Karnataka have jurisdiction. Please contact us first at <a href={`mailto:${B.email}`} style={{ color: 'var(--saffron-deep)' }}>{B.email}</a> and we will try to resolve any complaint quickly.</p> },
      ]} />
  )
}
