export const site = {
  name: 'Rama Krishna Public School',
  url: 'https://www.ramakrishnapublicschool.com',
  session: '2027–28',
  address: 'Sector 69, Tulip Road, Badshahpur, Gurugram, Haryana 122101',
  phones: ['+91 96434 40055', '+91 96544 40055'],
  email: 'rkps12021@gmail.com',
  officeHours: 'Monday to Friday, 9:00 am – 1:00 pm',
  affiliationNo: '5040',
  schoolCode: '29049',
  social: {
    facebook: 'https://www.facebook.com/RAMAKIDSZONE',
    instagram: 'https://www.instagram.com/ramakrishnapublicschool',
  },
  mapQuery: 'Rama Krishna Public School, Tulip Road, Sector 69, Gurugram',
} as const

export const telHref = (phone: string) => `tel:${phone.replace(/\s/g, '')}`

export type NavLink = { label: string; href: string }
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
export const activitiesReady: boolean = false

// Same switch for the Facilities page.
export const facilitiesReady: boolean = false

export const activityLinks: NavLink[] = [
  { label: 'Vocational Club', href: '/activities/vocational-club' },
  { label: 'Sports Club', href: '/activities/sports-club' },
  { label: 'Houses', href: '/activities/houses' },
  { label: 'Subject Enrichment Activity', href: '/activities/subject-enrichment' },
  { label: 'Events', href: '/activities/events' },
]

export const parentLinks: NavLink[] = [
  { label: 'Circulars & Notices', href: '/circulars-notices' },
  { label: 'PTMs', href: '/ptms' },
  { label: 'School Timings', href: '/school-timings' },
  { label: 'Holiday Calendar', href: '/holiday-calendar' },
  { label: 'Transport Information', href: '/transport-information' },
  { label: 'Uniform and Books', href: '/uniform-books' },
]

export const moreLinks: NavLink[] = [
  { label: 'Curriculum', href: '/curriculum' },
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
  { label: 'Facilities', href: '/facilities' },
  { label: 'Activities', children: activityLinks },
  { label: 'Gallery', href: '/gallery' },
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
