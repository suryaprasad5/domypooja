import LegalPage from '@/components/legal/LegalPage'
import { BUSINESS as B } from '@/data/business'

export const metadata = { title: 'Privacy Policy — DoMyPooja', description: 'How DoMyPooja collects, uses and protects your personal information.' }

export default function Page() {
  return (
    <LegalPage title="Privacy Policy"
      intro={`${B.brand} (“we”, “us”) provides pooja services by Purohits/Pandits in Bengaluru and sells pooja items through ${B.site} and our mobile app. This policy explains what personal information we collect, why, and the choices you have. By using our website or app you agree to it.`}
      sections={[
        { h: 'Information we collect', body: <>
          <p>We collect only what is needed to arrange your services and orders:</p>
          <ul>
            <li><strong>Account details:</strong> name, email, phone number, preferred language, and your password (stored only in protected form by our sign-in provider).</li>
            <li><strong>Booking details:</strong> address, area, pincode, ceremony date and time, gotra and nakshatra (only if you give them), and any notes you add.</li>
            <li><strong>Order details:</strong> products ordered, delivery address, order and payment status.</li>
            <li><strong>Device and usage data:</strong> basic technical data such as browser type and pages visited, and, if you switch on notifications in our app, a device notification token.</li>
          </ul>
          <p>We do not collect or store your card, UPI or bank details. Payments are handled by our payment partner on its own secure pages.</p>
        </> },
        { h: 'How we use your information', body: <ul>
          <li>To confirm and carry out your bookings and deliver your orders.</li>
          <li>To contact you about quotations, scheduling, delivery and support, by phone, WhatsApp, email or app notification.</li>
          <li>To verify your account, keep it secure and let you recover your password.</li>
          <li>To prevent fraud and misuse, and to meet legal and accounting requirements.</li>
          <li>To improve the website and our services.</li>
        </ul> },
        { h: 'Who we share it with', body: <>
          <p>We do not sell your personal information. We share it only as needed with:</p>
          <ul>
            <li>The Purohit/Pandit assigned to your ceremony (name, phone, address and ceremony details).</li>
            <li>Delivery partners, to ship your orders (name, phone, delivery address).</li>
            <li>Service providers who run our platform: hosting, database, sign-in and email or messaging, and our payment partner. They may use your data only to provide their service to us.</li>
            <li>Authorities, where the law requires it.</li>
          </ul>
        </> },
        { h: 'Cookies', body: <p>We use a small number of essential cookies to keep you signed in and remember your cart. We do not use advertising cookies. You can block cookies in your browser, but sign-in and the cart will not work without them.</p> },
        { h: 'How long we keep it', body: <p>We keep account data while your account is active. Booking and order records are kept for as long as needed for accounting, tax and legal purposes. If you delete your account, your personal details are erased and past orders are kept without your name.</p> },
        { h: 'Your rights and choices', body: <>
          <p>Subject to applicable law, including the Digital Personal Data Protection Act, 2023, you can:</p>
          <ul>
            <li>See and correct your details from your Account page or by contacting us.</li>
            <li>Delete your account from the Account page (“Delete my account”), or by writing to us.</li>
            <li>Withdraw consent for notifications in your phone settings or the app.</li>
            <li>Ask us a question or make a complaint about how your data is handled.</li>
          </ul>
        </> },
        { h: 'Security', body: <p>We use encrypted connections (HTTPS), restrict access to personal data and rely on reputable providers. No system is completely secure, so please keep your password private.</p> },
        { h: 'Children', body: <p>Our services are meant for adults. If a ceremony is for a child, the booking must be made by a parent or guardian.</p> },
        { h: 'Changes to this policy', body: <p>We may update this policy from time to time. The date at the top shows the latest version. Continued use after a change means you accept it.</p> },
        { h: 'Grievance contact', body: <p>For privacy questions or complaints, write to {B.grievanceOfficer ? `${B.grievanceOfficer}, ` : 'our support team at '}<a href={`mailto:${B.email}`} style={{ color: 'var(--saffron-deep)' }}>{B.email}</a>. We aim to reply within 7 working days.</p> },
      ]} />
  )
}
