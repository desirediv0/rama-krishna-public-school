import { type LucideIcon } from 'lucide-react'
import {
  AirVent,
  ArrowUpDown,
  Atom,
  BriefcaseMedical,
  Bus,
  Cctv,
  FlaskConical,
  Laptop,
  Library,
  MapPinned,
  Microscope,
  MonitorPlay,
  Music,
  Shapes,
  Sigma,
  Sparkles,
  TestTubes,
  Trophy,
} from '@/components/ui/color-icons'
import images from './data/images.json'

type Image = { src: string; width: number; height: number }
export type Facility = { slug: string; name: string; icon: LucideIcon; text: string; image?: Image }

const c = images.campus

export const facilities: Facility[] = [
  {
    slug: 'smart-classrooms',
    name: 'Smart Classrooms',
    icon: MonitorPlay,
    image: c['smart-class'],
    text: 'Our smart classrooms integrate technology into teaching and learning, making lessons interactive, engaging and easy to understand. Digital resources help students develop conceptual clarity, curiosity and active participation.',
  },
  {
    slug: 'library',
    name: 'Library',
    icon: Library,
    image: c.library,
    text: 'A collection of over 5,000 books — fact, fiction and reference — that is continuously growing. The library promotes reading habits, independent learning, imagination and knowledge development.',
  },
  {
    slug: 'chemistry-lab',
    name: 'Chemistry Lab',
    icon: FlaskConical,
    image: c['chemistry-lab'],
    text: 'A practical environment to explore chemicals, reactions and scientific principles. With essential apparatus, glassware and safety equipment, students perform guided experiments and learn accuracy, observation and laboratory safety.',
  },
  {
    slug: 'physics-lab',
    name: 'Physics Lab',
    icon: Atom,
    image: c['physics-lab'],
    text: 'Students explore motion, force, light, electricity, magnetism and energy. Practical experiments connect classroom theory with real life and strengthen logical reasoning and scientific inquiry.',
  },
  {
    slug: 'biology-lab',
    name: 'Biology Lab',
    icon: Microscope,
    image: c['biology-lab'],
    text: 'Equipped with scientific instruments, microscopes, biological models and specimens to study plants, animals, human anatomy, cells and microorganisms through observation and guided activities.',
  },
  {
    slug: 'composite-lab',
    name: 'Composite Lab',
    icon: TestTubes,
    text: 'A composite science laboratory of 600 sq ft.',
  },
  {
    slug: 'computer-lab',
    name: 'Computer Lab',
    icon: Laptop,
    text: 'A computer laboratory of 600 sq ft, with internet facility on campus. Computer Science is part of the school curriculum.',
  },
  {
    slug: 'mathematics-lab',
    name: 'Mathematics Lab',
    icon: Sigma,
    text: 'A dedicated Mathematics laboratory of 500 sq ft.',
  },
  {
    slug: 'activity-room',
    name: 'Activity Room',
    icon: Shapes,
    image: c['art-craft'],
    text: 'Art and craft activities encourage creativity, imagination and self-expression, while developing fine motor skills, patience and confidence.',
  },
  {
    slug: 'dance-room',
    name: 'Dance Room',
    icon: Sparkles,
    text: 'Dance is part of school life through the “Tapping Toes” club.',
  },
  {
    slug: 'music-room',
    name: 'Music Room',
    icon: Music,
    image: c['music-room'],
    text: 'Music activities help students discover their musical interests and talents, encouraging rhythm, concentration, creativity and appreciation of music.',
  },
  {
    slug: 'sports',
    name: 'Sports and Games',
    icon: Trophy,
    text: 'Basketball, football, taekwondo, skating, badminton, yoga and cricket, with indoor games and a playground of over 34,000 sq ft.',
  },
  {
    slug: 'elevator',
    name: 'Elevator',
    icon: ArrowUpDown,
    text: 'The school campus has an elevator, which makes moving between floors easier for those who find stairs difficult.',
  },
  {
    slug: 'ac-rooms',
    name: 'AC Rooms',
    icon: AirVent,
    text: 'Air-conditioned rooms give students a comfortable place to learn during the hot months.',
  },
  {
    slug: 'ac-buses',
    name: 'AC Buses',
    icon: Bus,
    image: c.transport,
    text: 'The school has its own buses which run as per government norms, each accompanied by a nanny.',
  },
  {
    slug: 'medical-room',
    name: 'Medical Room',
    icon: BriefcaseMedical,
    image: c.infirmary,
    text: 'A well-equipped Medical Centre attends to minor and urgent problems. The school has a panel of specialists for referrals, and an ambulance is on call 24 hours for emergencies.',
  },
  {
    slug: 'cctv',
    name: 'CCTV in Classrooms and Buses',
    icon: Cctv,
    image: c.security,
    text: 'The entire school campus is under a CCTV surveillance system with an audio option, and school buses are equipped with CCTV.',
  },
  {
    slug: 'gps',
    name: 'GPS Tracking',
    icon: MapPinned,
    text: 'For the security of learners, school buses are GPS-enabled.',
  },
]
