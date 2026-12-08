import { ExploreCampus, FacilitiesBento, Faculty } from '@/components/home/campus-sections'
import { HeroSlider } from '@/components/home/hero-slider'
import { LeadershipSection } from '@/components/home/leadership'
import { AboutCampus, HeadlineTicker, Highlights, Welcome, WhyChoose } from '@/components/home/intro-sections'
import {
  AdmissionBanner,
  GalleryBlocks,
  NewsSection,
  ParentZone,
  SchoolLife,
  VisitUs,
} from '@/components/home/life-sections'
import { campusImages } from '@/lib/content'
import { heroSlides } from '@/lib/gallery'

// The campus building opens the slider; the other 29 photos follow.
const slides = [
  { src: campusImages.campus.src, caption: 'Our campus in Sector 69, Gurugram' },
  ...heroSlides.slice(0, 29).map(({ src, caption }) => ({ src, caption })),
]

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={slides} inset={campusImages['art-craft'].src} />
      <HeadlineTicker />
      <Highlights />
      <Welcome />
      <AboutCampus />
      <LeadershipSection />
      <WhyChoose />
      <FacilitiesBento />
      <ExploreCampus />
      <Faculty />
      <SchoolLife />
      <GalleryBlocks />
      <NewsSection />
      <AdmissionBanner />
      <ParentZone />
      <VisitUs />
    </>
  )
}
