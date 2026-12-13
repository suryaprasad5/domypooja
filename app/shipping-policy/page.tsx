import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS as B } from '@/data/business'

export const metadata = { title: 'Shipping Policy — DoMyPooja', description: 'Delivery areas, timelines and charges for Pooja Bhandar orders.' }

export default function Page() {
  return (
    <LegalPage title="Shipping Policy"
      intro="This policy applies to physical products ordered from Pooja Bhandar. Pooja services are performed in person at your location in Bengaluru and are not shipped."
      sections={[
        { h: 'Where we deliver', body: <p>We deliver to addresses across India through our courier partners, subject to the courier serving your pincode. If we cannot deliver to your pincode, we will tell you and cancel the order with a full refund.</p> },
        { h: 'Processing and delivery time', body: <ul>
          <li>Orders are packed and handed to the courier within 1 to 3 working days.</li>
          <li>Delivery usually takes 3 to 7 working days after dispatch, depending on your location. Remote areas may take longer.</li>
          <li>Festival periods and weather can cause delays. We will keep you informed on WhatsApp.</li>
        </ul> },
        { h: 'Shipping charges', body: <p>Any shipping charge is shown before you place the order. Charges and free-shipping offers, if any, can change from time to time.</p> },
        { h: 'Order tracking', body: <p>After dispatch we share the courier name and tracking details on WhatsApp or by phone, and the order status is shown on your Account page.</p> },
        { h: 'On delivery', body: <ul>
          <li>Please check the parcel on receipt. If the outer packing is damaged, record a short video while opening it and tell us within 48 hours.</li>
          <li>Damaged, wrong or missing items are handled under our Cancellation &amp; Refund Policy.</li>
          <li>If delivery fails because the address or phone number is wrong or nobody is available, the parcel may return to us. We can re-send it after the shipping charge is paid again.</li>
        </ul> },
        { h: 'Questions', body: <p>WhatsApp {B.phone} or email <a href={`mailto:${B.email}`} style={{ color: 'var(--saffron-deep)' }}>{B.email}</a> with your order number.</p> },
      ]} />
  )
}
