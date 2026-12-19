export type PujaCategory =
  | 'ceremonies' | 'poojas' | 'homa' | 'japas'
  | 'parihara' | 'devi' | 'ancestor' | 'temple' | 'other'

export interface PujaService {
  id: string
  name: string
  emoji: string
  category: PujaCategory
  badge?: 'popular' | 'festival' | 'homa' | 'japa' | 'remedy' | 'devi' | 'pitru' | 'temple' | 'grand'
  description?: string
  isSamskara?: boolean
}

export const CATEGORIES: Record<PujaCategory, { label: string; icon: string; description: string }> = {
  ceremonies: { label: 'Ceremonies',            icon: '🙏', description: 'Life-event Samskaras' },
  poojas:     { label: 'Poojas',                icon: '🪔', description: 'Traditional worship' },
  homa:       { label: 'Homas & Havans',        icon: '🔥', description: 'Sacred fire rituals' },
  japas:      { label: 'Japas',                 icon: '📿', description: 'Mantra recitation' },
  parihara:   { label: 'Parihara & Remedies',   icon: '🌟', description: 'Astrological remedies' },
  devi:       { label: 'Powerful Devi Homas',   icon: '🌺', description: 'Shakti fire rituals' },
  ancestor:   { label: 'Ancestor Rituals',      icon: '🕯️', description: 'Shradha, Tarpana & death rites' },
  temple:     { label: 'Temple Services',       icon: '🏛️', description: 'Gokarna · Srirangapatna' },
  other:      { label: 'Other Services',        icon: '📋', description: 'Astrology & group services' },
}

// The 16 Shodasha Samskaras
export const SHODASHA_SAMSKARAS = [
  'Garbhadhana', 'Pumsavana', 'Simantonnayana (Seemantha)',
  'Jatakarma', 'Namakarana', 'Nishkramana', 'Annaprasana',
  'Chudakarma (Mundan)', 'Karnavedha (Ear Piercing)', 'Vidyarambha (Aksharabhyasa)',
  'Upanayana (Thread Ceremony)', 'Vedarambha', 'Keshanta', 'Samavartana',
  'Vivaha (Marriage)', 'Antyeshti (Last Rites)',
]

export const SERVICES: PujaService[] = [
  // CEREMONIES (Samskaras highlighted)
  { id:'pumsavana', name:'Pumsavana', emoji:'🤰', category:'ceremonies', isSamskara:true },
  { id:'ritu-shanti', name:'Ritu Shanti (Age Attaining Ceremony)', emoji:'🌸', category:'ceremonies' },
  { id:'pandakkal-pooja', name:'Mantapa Pooja', emoji:'🎋', category:'ceremonies' },
  { id:'aksharabhyasa',        name:'Aksharabhyasa',                      emoji:'✏️',           category:'ceremonies', isSamskara:true },
  { id:'annaprasana',          name:'Annaprasana',                        emoji:'🍚',    category:'ceremonies', badge:'popular', isSamskara:true, description:'Baby\'s first solid food ceremony — one of the 16 Shodasha Samskaras, performed in the 5th or 6th month.' },
  { id:'bhima-ratha-shanti',   name:'Bhima Ratha Shanti (70th Birthday)', emoji:'🎉', category:'ceremonies' },
  { id:'chaula',               name:'Chaula / Chudakarma (Mundan)',       emoji:'✂️',           category:'ceremonies', isSamskara:true, description:'First hair-cutting ceremony — one of the 16 Shodasha Samskaras, typically done in the 1st or 3rd year.' },
  { id:'devata-kalyanotsavam', name:'Devata Kalyanotsavam',               emoji:'🌸',           category:'ceremonies' },
  { id:'fix-muhurtha',         name:'Fix Your Muhurtha',                  emoji:'📅',       category:'ceremonies' },
  { id:'gruhapravesha',        name:'Gruhapravesha Pooja',                emoji:'🏠',   category:'ceremonies', badge:'popular', description:'Sacred housewarming ceremony. Purifies the home and invokes divine blessings for prosperity and happiness.' },
  { id:'kadali-vivaha',        name:'Kadali Vivaha',                      emoji:'🌴',   category:'ceremonies' },
  { id:'karna-vedhana',        name:'Karna Vedhana (Ear Piercing)',       emoji:'💎',    category:'ceremonies', isSamskara:true, description:'Ear-piercing ceremony — one of the 16 Shodasha Samskaras, performed for boys and girls.' },
  { id:'kumbha-vivaha',        name:'Kumbha Vivaha',                      emoji:'🏺',   category:'ceremonies' },
  { id:'marriage',             name:'Marriage',                           emoji:'💍',           category:'ceremonies', badge:'popular', isSamskara:true, description:'Complete Vedic Vivaha Samskara conducted as per your community customs.' },
  { id:'namakarana',           name:'Namakarana',                         emoji:'👶',    category:'ceremonies', badge:'popular', isSamskara:true, description:'Baby naming ceremony — one of the 16 Shodasha Samskaras, performed on the 11th or 12th day after birth.' },
  { id:'nischitartha',         name:'Nischitartha (Engagement)',          emoji:'🎊',     category:'ceremonies' },
  { id:'sashtiapthapoorthi',   name:'Sashtiapthapoorthi (60th Birthday)', emoji:'🎂', category:'ceremonies' },
  { id:'sathabhishekam',       name:'Sathabhishekam (80th Birthday)',     emoji:'🌟', category:'ceremonies' },
  { id:'seemantha',            name:'Seemantha (Baby Shower)',            emoji:'🤰',    category:'ceremonies', isSamskara:true, description:'Simantonnayana — one of the 16 Shodasha Samskaras, performed in the 5th or 7th month of pregnancy.' },
  { id:'upanayana',            name:'Upanayana (Thread Ceremony)',        emoji:'🧵', category:'ceremonies', badge:'popular', isSamskara:true, description:'Sacred thread ceremony — one of the most important Shodasha Samskaras. Gayatri Mantra initiation.' },
  { id:'upakarma',             name:'Upakarma',                           emoji:'📜',           category:'ceremonies', isSamskara:true },
  // POOJAS
  { id:'ayyappa-pooja', name:'Ayyappa Swamy Pooja', emoji:'🕉️', category:'poojas' },
  { id:'bhagavathi-seva', name:'Bhagavathi Seva Pooja', emoji:'🌺', category:'poojas' },
  { id:'krishna-janmashtami', name:'Krishna Janmashtami Pooja', emoji:'🦚', category:'poojas', badge:'festival' },
  { id:'samaradhanai', name:'Vaikunta Samaradhane / Kailasa Ganaraadhane Pooja', emoji:'🍛', category:'poojas' },
  { id:'srimad-bhagavatam', name:'Srimad Bhagavatam Parayanam', emoji:'📖', category:'poojas' },
  { id:'veda-parayanam', name:'Veda Parayanam', emoji:'📜', category:'poojas' },
  { id:'ananta-padmanabha',    name:'Ananta Padmanabha Vratha Pooja', emoji:'🐍',           category:'poojas' },
  { id:'ayudha-pooja',         name:'Ayudha Pooja',                   emoji:'⚔️',     category:'poojas', badge:'festival' },
  { id:'bhoomi-pooja',         name:'Bhoomi Pooja',                   emoji:'🌱',     category:'poojas', description:'Ground-breaking ceremony before construction begins.' },
  { id:'durga-deepa',          name:'Durga Deepa Namaskara',          emoji:'🪔',   category:'poojas' },
  { id:'durga-saptashati',     name:'Durga Saptashati Parayana',      emoji:'🌺',    category:'poojas' },
  { id:'ganapathi-pooja',      name:'Ganapathi Pooja',                emoji:'🐘',     category:'poojas', badge:'popular', description:'Worship of Lord Ganesha for blessings and removal of all obstacles.' },
  { id:'kedareswara',          name:'Kedareswara Vratha Pooja',       emoji:'🔱',     category:'poojas' },
  { id:'lnh-parayana',         name:'Lakshmi Narayana Hrudaya Parayana',emoji:'🪷',     category:'poojas' },
  { id:'lakshmi-pooja',        name:'Lakshmi Pooja',                  emoji:'🌸',     category:'poojas', badge:'popular', description:'Invokes Goddess Lakshmi\'s blessings for wealth and abundance.' },
  { id:'lalitha-sahasranama',  name:'Lalitha Sahasranama Pooja',      emoji:'🌹',    category:'poojas' },
  { id:'makar-sankranti',      name:'Makar Sankranti Pooja',          emoji:'🌞',     category:'poojas', badge:'festival' },
  { id:'mangala-gowri',        name:'Mangala Gowri Vratha Pooja',     emoji:'🌼',     category:'poojas' },
  { id:'navaratri-pooja',      name:'Navaratri Pooja',                emoji:'🌺',     category:'poojas', badge:'festival' },
  { id:'office-pooja',         name:'New Business / Office Opening Pooja',emoji:'💼',  category:'poojas', badge:'popular', description:'Vedic puja for your business or office — for growth, success and prosperity.' },
  { id:'vehicle-pooja',        name:'New Vehicle Pooja',              emoji:'🚗',     category:'poojas' },
  { id:'punyahavachanam',      name:'Punyahavachanam',                emoji:'💧',     category:'poojas' },
  { id:'rudrabhishekam',       name:'Rudrabhishekam Pooja',           emoji:'🔱',    category:'poojas', badge:'popular', description:'Sacred abhisheka of Lord Shiva with Sri Rudram mantras for health and spiritual wellbeing.' },
  { id:'saraswathi-pooja',     name:'Saraswathi Pooja',               emoji:'📚',    category:'poojas', badge:'festival' },
  { id:'satyanarayana-pooja',  name:'Satyanarayana Pooja',            emoji:'🕉️',    category:'poojas', badge:'popular', description:'Worship of Lord Vishnu for blessings, prosperity and fulfillment of desires.' },
  { id:'sumangali-pooja',      name:'Sumangali Pooja',                emoji:'🌸',     category:'poojas' },
  { id:'swarna-gowri',         name:'Swarna Gowri Vratha Pooja',      emoji:'💛',     category:'poojas' },
  { id:'udakashanti',          name:'Udakashanti',                    emoji:'🏺',   category:'poojas' },
  { id:'vara-mahalakshmi',     name:'Vara Mahalakshmi Pooja',         emoji:'🪷',    category:'poojas', badge:'festival' },
  { id:'vasakal-pooja',        name:'Vasakal Pooja',                  emoji:'🚪',    category:'poojas' },
  { id:'vastu-shanti',         name:'Vastu Shanti Pooja',             emoji:'🏗️',   category:'poojas', badge:'popular', description:'Harmonize the cosmic energy of your home or property by appeasing the 32 Vastu Devatas.' },
  // HOMAS
  { id:'gayatri-homa', name:'Gayatri Homa', emoji:'🔥', category:'homa', badge:'homa' },
  { id:'hayagreeva-homa', name:'Hayagreeva Homa', emoji:'🐴', category:'homa', badge:'homa' },
  { id:'homa-job', name:'Homa for Job & Career', emoji:'💼', category:'homa', badge:'homa' },
  { id:'ashlesha-bali',        name:'Ashlesha Bali',                           emoji:'🐍',           category:'homa', badge:'homa' },
  { id:'ayusha-homa',          name:'Ayusha Homa',                             emoji:'🔥',           category:'homa', badge:'homa' },
  { id:'bhadrakali-homa',      name:'Bhadrakali Homa',                         emoji:'🌋',           category:'homa', badge:'homa' },
  { id:'chandi-homa',          name:'Chandi Homa',                             emoji:'🔥', category:'homa', badge:'homa' },
  { id:'dhanvantari-homa',     name:'Dhanvantari Homa',                        emoji:'💊',           category:'homa', badge:'homa' },
  { id:'durga-homa',           name:'Durga Homa',                              emoji:'🌺',           category:'homa', badge:'homa' },
  { id:'gana-homa',            name:'Gana Homa',                               emoji:'🐘',    category:'homa', badge:'popular', description:'Fire ritual invoking Lord Ganesha\'s blessings to remove all obstacles and ensure success.' },
  { id:'gnana-saraswati-homa', name:'Gnana Saraswati & Vidhya Ganapathi Homa',emoji:'📚',    category:'homa', badge:'homa' },
  { id:'homa-education',       name:'Homa for Good Education',                 emoji:'🎓',   category:'homa', badge:'homa' },
  { id:'homa-health',          name:'Homa for Good Health',                    emoji:'❤️',   category:'homa', badge:'homa' },
  { id:'homa-pregnancy',       name:'Homa for Pregnancy',                      emoji:'🤰',   category:'homa', badge:'homa' },
  { id:'homa-wealth',          name:'Homa for Wealth',                         emoji:'💰',   category:'homa', badge:'homa' },
  { id:'kala-bhairava-homa',   name:'Kala Bhairava Homa',                      emoji:'🌑',    category:'homa', badge:'homa' },
  { id:'karthaveeryarjuna',    name:'Karthaveeryarjuna Homa',                  emoji:'⚔️',    category:'homa', badge:'homa' },
  { id:'kushmanda-homa',       name:'Kushmanda Homa',                          emoji:'🎃',   category:'homa', badge:'homa' },
  { id:'lakshmi-hayagreeva',   name:'Lakshmi Hayagreeva Homa',                 emoji:'🐴',    category:'homa', badge:'homa' },
  { id:'lakshmi-kubera',       name:'Lakshmi Kubera Homa',                     emoji:'💎',    category:'homa', badge:'popular', description:'Invoke both Goddess Lakshmi and Lord Kubera for wealth, financial prosperity and abundance.' },
  { id:'lakshmi-narasimha',    name:'Lakshmi Narasimha Homa',                  emoji:'🦁',    category:'homa', badge:'homa' },
  { id:'lakshmi-narayana-homa',name:'Lakshmi Narayana Homa',                   emoji:'🪷',    category:'homa', badge:'homa' },
  { id:'markandeya-homa',      name:'Markandeya Homa',                         emoji:'🔥',   category:'homa', badge:'homa' },
  { id:'moola-nakshatra',      name:'Moola Nakshatra Shanti Homa',             emoji:'⭐',    category:'homa', badge:'homa' },
  { id:'mrityunjaya-homa',     name:'Mrityunjaya Homa',                        emoji:'🔱',    category:'homa', badge:'popular', description:'Powerful Vedic fire ritual for health, longevity and protection from illness and untimely death.' },
  { id:'narayana-bali-homa',   name:'Narayana Bali',                           emoji:'🙏',           category:'homa', badge:'homa' },
  { id:'navagraha-homa',       name:'Navagraha Homa',                          emoji:'🌠',    category:'homa', badge:'popular', description:'Appease all nine planetary deities simultaneously and neutralize malefic planetary influences.' },
  { id:'pavamana-homa',        name:'Pavamana Homa',                           emoji:'🌬️',   category:'homa', badge:'homa' },
  { id:'pratyangira-homa',     name:'Pratyangira Homa',                        emoji:'⚡',   category:'homa', badge:'homa' },
  { id:'raja-mathangi',        name:'Raja Mathangi Homa',                      emoji:'👸',    category:'homa', badge:'homa' },
  { id:'rudra-homa',           name:'Rudra Homa',                              emoji:'🔱', category:'homa', badge:'grand' },
  { id:'santana-gopala-homa',  name:'Santana Gopala Homa',                     emoji:'👶',    category:'homa', badge:'homa' },
  { id:'saraswati-homa',       name:'Saraswati Homa',                          emoji:'📖',    category:'homa', badge:'homa' },
  { id:'sri-sukta-homa',       name:'Sri Sukta Homa',                          emoji:'🌾',    category:'homa', badge:'homa' },
  { id:'sudarshana-homa',      name:'Sudarshana Homa',                         emoji:'☀️',    category:'homa', badge:'homa' },
  { id:'swayamvara-parvati',   name:'Swayamvara Parvati Homa',                 emoji:'💑',    category:'homa', badge:'homa' },
  // JAPAS
  { id:'budha-japa',          name:'Budha Graha Japa (Mercury)', emoji:'🔵',    category:'japas', badge:'japa' },
  { id:'chandra-japa',        name:'Chandra Graha Japa (Moon)',  emoji:'🌙',            category:'japas', badge:'japa' },
  { id:'guru-japa',           name:'Guru Graha Japa (Jupiter)',  emoji:'🟡',    category:'japas', badge:'japa' },
  { id:'ketu-japa',           name:'Ketu Graha Japa',            emoji:'⬛',    category:'japas', badge:'japa' },
  { id:'maha-mrityunjaya-japa',name:'Maha Mrityunjaya Japa',     emoji:'🔱',  category:'japas', badge:'popular' },
  { id:'mangal-japa',         name:'Mangal Graha Japa (Mars)',   emoji:'🔴',    category:'japas', badge:'japa' },
  { id:'nakshatra-japa',      name:'Nakshatra Japa',             emoji:'⭐',     category:'japas', badge:'japa' },
  { id:'navagraha-japa',      name:'Navagraha Japa',             emoji:'🌠',     category:'japas', badge:'popular' },
  { id:'rahu-japa',           name:'Rahu Graha Japa',            emoji:'🌑',    category:'japas', badge:'japa' },
  { id:'shani-japa',          name:'Shani Graha Japa (Saturn)',  emoji:'🪐',    category:'japas', badge:'japa' },
  { id:'shukra-japa',         name:'Shukra Graha Japa (Venus)',  emoji:'🤍',    category:'japas', badge:'japa' },
  { id:'surya-japa',          name:'Surya Graha Japa (Sun)',     emoji:'☀️',    category:'japas', badge:'japa' },
  // PARIHARA
  { id:'dhanishta-shanti',    name:'Dhanishta Panchaka Shanti',           emoji:'✨',           category:'parihara', badge:'remedy' },
  { id:'drishti-durga',       name:'Drishti Durga Homa (Evil Eye)',        emoji:'👁️',           category:'parihara', badge:'remedy' },
  { id:'durga-lakshmi-sara',  name:'Durga Lakshmi Saraswati Homa',        emoji:'🌺',           category:'parihara', badge:'remedy' },
  { id:'janana-nakshatra',    name:'Janana Nakshatra Shanti Homa',         emoji:'⭐',   category:'parihara', badge:'remedy' },
  { id:'kala-sarpa',          name:'Kala Sarpa Dosha Nivarana',            emoji:'🐍',           category:'parihara', badge:'popular', description:'Remedy for Kala Sarpa Dosha in the horoscope — all 7 planets between Rahu and Ketu.' },
  { id:'kalathra-dosha',      name:'Kalathra Dosha Nivarana',              emoji:'💍',           category:'parihara', badge:'remedy' },
  { id:'kuja-rahu-sandhi',    name:'Kuja Rahu Sandhi Shanti',              emoji:'🔴',   category:'parihara', badge:'remedy' },
  { id:'rahu-brihaspati',     name:'Rahu Brihaspati Sandhi Shanti',        emoji:'🌑',   category:'parihara', badge:'remedy' },
  { id:'santana-gopala-par',  name:'Santana Gopala Homa (Fertility)',       emoji:'👶',    category:'parihara', badge:'popular' },
  { id:'shatru-samhara',      name:'Shatru Samhara Homa',                  emoji:'🛡️',   category:'parihara', badge:'remedy' },
  { id:'shukra-aditya',       name:'Shukra Aditya Sandhi Shanti',          emoji:'🌤️',   category:'parihara', badge:'remedy' },
  { id:'kadali-par',          name:'Kadali Vivaha (Parihara)',              emoji:'🌴',   category:'parihara', badge:'remedy' },
  { id:'kumbha-par',          name:'Kumbha Vivaha (Parihara)',              emoji:'🏺',   category:'parihara', badge:'remedy' },
  { id:'swayamvara-par',      name:'Swayamvara Parvati Homa (Marriage)',   emoji:'💑',    category:'parihara', badge:'popular' },
  { id:'homa-edu-par',        name:'Homa for Good Education (Parihara)',   emoji:'🎒',   category:'parihara', badge:'remedy' },
  { id:'homa-preg-par',       name:'Homa for Pregnancy (Parihara)',        emoji:'🍼',   category:'parihara', badge:'remedy' },
  { id:'homa-wealth-par',     name:'Homa for Wealth (Parihara)',           emoji:'💰',   category:'parihara', badge:'remedy' },
  // DEVI
  { id:'bagalamukhi',   name:'Bagalamukhi Homa', emoji:'💛', category:'devi', badge:'devi' },
  { id:'varahi-homa',   name:'Varahi Homa',       emoji:'🐗', category:'devi', badge:'devi' },
  // ANCESTOR
  { id:'annadana',      name:'Annadana for Brahmins',              emoji:'🍽️',              category:'ancestor', badge:'pitru' },
  { id:'pitru-paksha',  name:'Pitru Paksha Shradha',               emoji:'🕯️',    category:'ancestor', badge:'popular', description:'Annual ancestral rites performed during Pitru Paksha for peace of departed souls.' },
  { id:'pitru-gokarna', name:'Pitru Paksha Shradha at Gokarna',    emoji:'⛱️',           category:'ancestor', badge:'pitru' },
  { id:'shradha',       name:'Shradha',                            emoji:'🙏',           category:'ancestor', badge:'pitru' },
  { id:'tarpana',       name:'Tarpana / Hiranya Shradha',          emoji:'💧',     category:'ancestor', badge:'pitru' },
  { id:'uttara-kriya',  name:'Uttara Kriya Karma (Death Rituals)', emoji:'🪔',           category:'ancestor', badge:'pitru' },
  { id:'narayana-bali-a',name:'Narayana Bali',                     emoji:'🌊',           category:'ancestor', badge:'pitru' },
  // TEMPLE
  { id:'asthi-gokarna',    name:'Asthi Visarjan In Gokarna',              emoji:'🌊', category:'temple', badge:'temple' },
  { id:'asthi-sriranga',   name:'Asthi Visarjan In Srirangapatna',        emoji:'🌊', category:'temple', badge:'temple' },
  { id:'kadali-sriranga',  name:'Kadali Vivaha In Srirangapatna',         emoji:'🌴', category:'temple', badge:'temple' },
  { id:'kumbha-sriranga',  name:'Kumbha Vivaha In Srirangapatna',         emoji:'🏺', category:'temple', badge:'temple' },
  { id:'narayan-gokarna',  name:'Narayan Bali at Gokarna',                emoji:'🙏', category:'temple', badge:'temple' },
  { id:'narayan-sriranga', name:'Narayan Bali at Srirangapatna',          emoji:'🙏', category:'temple', badge:'temple' },
  { id:'pitru-sriranga',   name:'Pitru Paksha Shradha at Srirangapatna',  emoji:'🕯️', category:'temple', badge:'temple' },
  { id:'shraddha-sriranga',name:'Shraddha Karma In Srirangapatna',        emoji:'🌿', category:'temple', badge:'temple' },
  { id:'thila-gokarna',    name:'Thila Homam At Gokarna',                 emoji:'🔥', category:'temple', badge:'temple' },
  { id:'thila-sriranga',   name:'Thila Homam In Srirangapatna',           emoji:'🔥', category:'temple', badge:'temple' },
  // OTHER
  { id:'horoscope',  name:'Horoscope Report (Softcopy)',         emoji:'🔮',    category:'other' },
  { id:'samuhika',   name:'Samuhika Lakshmi Sahasranama Archane',emoji:'🌸', category:'other' },
  { id:'office-subscription', name:'Subscribe for Office Pooja', emoji:'🏢', category:'other', badge:'popular', description:'Monthly subscription for regular Office/Business Poojas — Ganesh Pooja, Lakshmi Pooja and seasonal festivals performed by our Purohits at your workplace on a scheduled basis.' },
]

export const POPULAR = SERVICES.filter(s => s.badge === 'popular').slice(0, 8)
// Samskaras shown in the order they occur in a lifetime
const SAMSKARA_ORDER = ['pumsavana','seemantha','namakarana','annaprasana','chaula','karna-vedhana','aksharabhyasa','upanayana','upakarma','marriage']
export const SAMSKARAS = SERVICES.filter(s => s.isSamskara)
  .sort((a, b) => {
    const ia = SAMSKARA_ORDER.indexOf(a.id), ib = SAMSKARA_ORDER.indexOf(b.id)
    return (ia < 0 ? 99 : ia) - (ib < 0 ? 99 : ib)
  })

