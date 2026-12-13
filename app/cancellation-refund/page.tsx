import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS as B } from '@/data/business'

export const metadata = { title: 'Cancellation & Refund Policy — DoMyPooja', description: 'Cancellation, rescheduling and refund rules for pooja services and Pooja Bhandar products.' }

export default function Page() {
  return (
    <LegalPage title="Cancellation & Refund Policy"
      intro="We know plans can change. This policy explains how cancellation, rescheduling and refunds work for pooja services and for products from Pooja Bhandar."
      sections={[
        { h: 'Pooja services: cancelling', body: <>
          <ul>
            <li><strong>48 hours or more before the ceremony:</strong> full refund of any amount paid, or free rescheduling if you prefer.</li>
            <li><strong>Less than 48 hours before:</strong> free rescheduling to another date, subject to Purohit/Pandit availability. A refund is not given because the Purohit/Pandit has been reserved.</li>
            <li><strong>After the ceremony has started, or if you are not available at the time:</strong> the service is treated as delivered and is not refundable.</li>
          </ul>
          <p>Special arrangements that have already been bought or prepared for you (for example specially sourced Saamagri, Alankara or items for large homas) are not refundable once purchased, and any unused advance after deducting those costs is refunded.</p>
        </> },
        { h: 'Pooja services: if we cannot perform it', body: <p>If we are unable to provide a Purohit/Pandit for the agreed date, we will offer another date or a full refund, whichever you choose.</p> },
        { h: 'Pooja Bhandar products: cancelling an order', body: <p>You can cancel an order before it is shipped by messaging us on WhatsApp ({B.phone}) or emailing {B.email} with your order number. We will refund the full amount. Once shipped, an order cannot be cancelled, but you may request a return as below.</p> },
        { h: 'Pooja Bhandar products: returns and replacements', body: <>
          <p>Raise a request within <strong>7 days of delivery</strong> if the product is:</p>
          <ul>
            <li>damaged or broken on arrival,</li>
            <li>different from what you ordered, or</li>
            <li>missing from the parcel.</li>
          </ul>
          <p>Please share clear photos (and an unboxing video if possible) on WhatsApp or email. We will send a replacement or refund after checking.</p>
          <p><strong>Not returnable</strong> (unless damaged or wrong): items that have been used, opened consumables such as agarbatti, dhoop, camphor and oils, and energised or personalised items such as yantras, rudraksha, malas and bracelets chosen for a specific purpose. Small natural variations in colour, size or grain are normal and are not defects.</p>
        </> },
        { h: 'How refunds are paid', body: <ul>
          <li>Refunds go back to the original payment method (or by bank transfer for payments made outside the website).</li>
          <li>We start the refund within 3 working days of approval. It usually reaches your account in 5 to 7 working days, depending on your bank.</li>
          <li>Shipping charges, if any, are refunded only when the problem was our error.</li>
        </ul> },
        { h: 'How to contact us', body: <p>Message us on WhatsApp ({B.phone}) or email <a href={`mailto:${B.email}`} style={{ color: 'var(--saffron-deep)' }}>{B.email}</a> with your name, phone number and booking or order number. We reply within 1 working day.</p> },
      ]} />
  )
}
