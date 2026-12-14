export const site = {
  name: 'Rama Krishna Public School',
  url: 'https://www.ramakrishnapublicschool.com',
  session: '2027–28',
  address: 'Sector 69, Tulip Road, Badshahpur, Gurugram, Haryana 122101',
  phones: ['+91 96434 40055', '+91 96544 40055'],
  email: 'rkps12021@gmail.com',
  officeHours: 'Monday to Friday, 9:00 am – 1:00 pm',
  affiliationNo: '532257',
  schoolCode: '29049',
  social: {
    facebook: 'https://www.facebook.com/RAMAKIDSZONE',
    instagram: 'https://www.instagram.com/ramakrishnapublicschool',
    // The school tour video. Replace with the school's YouTube channel link.
    youtube: 'https://www.youtube.com/watch?v=xAG86dgbxN4',
  },
  mapQuery: 'Rama Krishna Public School, Tulip Road, Sector 69, Gurugram',
} as const

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`

export type NavLink = { label: string; href: string; note?: string }
export type NavItem = { label: string; href?: string; children?: NavLink[] }

export const campusLinks: NavLink[] = [
  { label: 'About Campus', href: '/about-campus' },
  { label: 'Our Founder', href: '/our-founder' },
  { label: 'Chairperson’s Message', href: '/chairpersons-message' },
  { label: 'Director’s Message', href: '/directors-message' },
  { label: 'Principal’s Message', href: '/principals-message' },
  { label: 'Our Faculty', href: '/our-faculty' },
  { label: 'School Tour', href: '/school-tour' },
]

export const admissionLinks: NavLink[] = [
  { label: 'Admission Process', href: '/admission-process' },
  { label: 'Fee Structure', href: '/fee-structure' },
  { label: 'Prospectus', href: '/prospectus' },
  { label: 'Enquiry Form', href: '/admission-enquiry' },
  { label: 'Admission Instructions', href: '/admission-instructions' },
  { label: 'Admission Form', href: '/admission-form' },
]

// Set to true to show the Activities pages. While false their links work but the pages say "Coming Soon".
export const activitiesReady: boolean = true

// Same switch for the Facilities page.
export const facilitiesReady: boolean = true

export const activityLinks: NavLink[] = [
  { label: 'Vocational Club', href: '/activities/vocational-club' },
  { label: 'Sports Club', href: '/activities/sports-club' },
  { label: 'Houses', href: '/activities/houses' },
  { label: 'Subject Enrichment Activity', href: '/activities/subject-enrichment' },
  { label: 'Events', href: '/activities/events' },
]

export const facilityLinks: NavLink[] = [
  { label: 'Smart Classrooms', href: '/facilities/smart-classrooms' },
  { label: 'Library', href: '/facilities/library' },
  { label: 'Chemistry Lab', href: '/facilities/chemistry-lab' },
  { label: 'Physics Lab', href: '/facilities/physics-lab' },
  { label: 'Biology Lab', href: '/facilities/biology-lab' },
  { label: 'Composite Lab', href: '/facilities/composite-lab' },
  { label: 'Mathematics Lab', href: '/facilities/mathematics-lab' },
  { label: 'Activity Room', href: '/facilities/activity-room' },
  { label: 'Dance Room', href: '/facilities/dance-room' },
  { label: 'Music Room', href: '/facilities/music-room' },
  { label: 'Sports and Games', href: '/facilities/sports' },
  { label: 'Elevator', href: '/facilities/elevator' },
  { label: 'AC Rooms', href: '/facilities/ac-rooms' },
  { label: 'AC Buses', href: '/facilities/ac-buses' },
  { label: 'Medical Room', href: '/facilities/medical-room' },
  { label: 'CCTV in Rooms & Buses', href: '/facilities/cctv' },
  { label: 'GPS', href: '/facilities/gps' },
]

export const galleryLinks: NavLink[] = [
  { label: 'Kilkari Block', note: 'Montessori / Pre-Primary', href: '/gallery?block=kilkari#albums' },
  { label: 'Srijan Block', note: 'Classes I–V', href: '/gallery?block=srijan#albums' },
  { label: 'Pragati Block', note: 'Classes VI–VIII', href: '/gallery?block=pragati#albums' },
  { label: 'Lakshya Block', note: 'Classes IX–XII', href: '/gallery?block=lakshya#albums' },
]

export const parentLinks: NavLink[] = [
  { label: 'Curriculum & Circulars', href: '/curriculum' },
  { label: 'PTMs', href: '/ptms' },
  { label: 'School Timings', href: '/school-timings' },
  { label: 'Holiday Calendar', href: '/holiday-calendar' },
  { label: 'Transport Information', href: '/transport-information' },
  { label: 'Uniform and Books', href: '/uniform-books' },
]

export const moreLinks: NavLink[] = [
  { label: 'Co-Curricular', href: '/co-curricular' },
  { label: 'Achievements', href: '/achievements' },
  { label: 'Public Disclosure', href: '/public-disclosure' },
  { label: 'Refer a Friend', href: '/refer-a-friend' },
  { label: 'Contact Us', href: '/contact' },
]

export const navigation: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Campus', children: campusLinks },
  { label: 'Admission', children: admissionLinks },
  { label: 'Facilities', href: '/facilities', children: facilityLinks },
  { label: 'Activities', children: activityLinks },
  { label: 'Gallery', href: '/gallery', children: galleryLinks },
  { label: 'News & Events', href: '/news-events' },
  { label: 'Parent Zone', children: parentLinks },
]

export const classOptions = [
  'Bal Vatika 1',
  'Bal Vatika 2',
  'Bal Vatika 3',
  'Class I',
  'Class II',
  'Class III',
  'Class IV',
  'Class V',
  'Class VI',
  'Class VII',
  'Class VIII',
  'Class IX',
  'Class X',
]
