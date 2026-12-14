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

export default function HomePage() {
  return (
    <>
      <HeroSlider slides={heroSlides} inset={campusImages['art-craft'].src} />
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
