// Festival calendar (Karnataka / Kannada panchanga). Dates are for Bengaluru.
// NOTE: tithi-based festivals can differ by a day between panchangas — verify against your
// preferred Kannada calendar and edit the date strings below (YYYY-MM-DD).
export interface Festival { date: string; name: string; note: string; serviceId?: string }

export const FESTIVAL_YEAR_LABEL = '2027'

export const FESTIVALS: Festival[] = [
  { date: '2027-01-15', name: 'Makara Sankranti',   note: 'Sun enters Makara — Surya worship, til-jaggery', serviceId: 'surya-japa' },
  { date: '2027-02-11', name: 'Vasant Panchami',    note: 'Saraswati Pooja · Aksharabhyasam', serviceId: 'saraswati-homa' },
  { date: '2027-02-13', name: 'Ratha Saptami',      note: 'Surya Jayanti', serviceId: 'surya-japa' },
  { date: '2027-03-06', name: 'Maha Shivaratri',    note: 'Rudrabhishekam through the night', serviceId: 'rudrabhishekam' },
  { date: '2027-04-07', name: 'Ugadi',              note: 'Kannada / Telugu New Year', serviceId: 'navagraha-homa' },
  { date: '2027-04-15', name: 'Rama Navami',        note: 'Sri Rama Janmotsava', serviceId: 'satyanarayana-pooja' },
  { date: '2027-04-20', name: 'Hanuman Jayanti',    note: 'Hanuman Pooja', serviceId: 'navagraha-japa' },
  { date: '2027-05-09', name: 'Akshaya Tritiya',    note: 'Auspicious for new beginnings', serviceId: 'lakshmi-pooja' },
  { date: '2027-05-18', name: 'Narasimha Jayanti',  note: 'Lakshmi Narasimha worship', serviceId: 'lakshmi-narasimha' },
  { date: '2027-06-04', name: 'Shani Jayanti',      note: 'Shani Japa and Abhisheka', serviceId: 'shani-japa' },
  { date: '2027-07-18', name: 'Guru Purnima',       note: 'Guru worship', serviceId: 'guru-japa' },
  { date: '2027-08-06', name: 'Nagara Panchami',    note: 'Naga worship', serviceId: 'kala-sarpa' },
  { date: '2027-08-13', name: 'Varalakshmi Vratam', note: 'Sri Varamahalakshmi Pooja', serviceId: 'vara-mahalakshmi' },
  { date: '2027-08-25', name: 'Krishna Janmashtami',note: 'Sri Krishna Janmotsava', serviceId: 'satyanarayana-pooja' },
  { date: '2027-09-03', name: 'Gowri Habba',        note: 'Swarna Gowri Vratam', serviceId: 'swayamvara-parvati' },
  { date: '2027-09-04', name: 'Ganesha Chaturthi',  note: 'Ganapathi Pooja & Homa', serviceId: 'ganapathi-pooja' },
  { date: '2027-09-16', name: 'Pitru Paksha begins',note: 'Mahalaya · Shraddha for ancestors', serviceId: 'pitru-paksha' },
  { date: '2027-09-30', name: 'Navaratri begins',   note: 'Durga Pooja for nine nights', serviceId: 'navaratri-pooja' },
  { date: '2027-10-08', name: 'Maha Navami',        note: 'Ayudha Pooja', serviceId: 'durga-homa' },
  { date: '2027-10-09', name: 'Vijayadashami',      note: 'Dasara · Vidyarambham', serviceId: 'chandi-homa' },
  { date: '2027-10-29', name: 'Deepavali',          note: 'Lakshmi Pooja', serviceId: 'lakshmi-pooja' },
  { date: '2027-11-11', name: 'Tulasi Vivaha',      note: 'Tulasi Vivaha ceremony', serviceId: 'lakshmi-narayana-homa' },
  { date: '2027-12-13', name: 'Dattatreya Jayanti', note: 'Datta Jayanti', serviceId: 'navagraha-homa' },
]

export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']
export function parts(date: string) {
  const [y, m, d] = date.split('-').map(Number)
  const dow = ['Sunday','Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'][new Date(Date.UTC(y, m - 1, d)).getUTCDay()]
  return { y, m, d, mon: MONTHS[m - 1], dow }
}
