// Named photographs used across inner pages. All are the school's own.
import { campusImages } from './content'

const shot = (src: string, alt: string) => ({ src, alt })
const gallery = (path: string, alt: string) => shot(`/images/gallery/${path}.webp`, alt)

export const photos = {
  building: shot(campusImages.campus.src, 'The school building'),
  smartClass: shot(campusImages['smart-class'].src, 'A lesson in a smart classroom'),
  library: shot(campusImages.library.src, 'Students reading in the library'),
  physics: shot(campusImages['physics-lab'].src, 'Practical work in the physics lab'),
  biology: shot(campusImages['biology-lab'].src, 'Students using microscopes in the biology lab'),
  chemistry: shot(campusImages['chemistry-lab'].src, 'An experiment in the chemistry lab'),
  art: shot(campusImages['art-craft'].src, 'Children at an art and craft activity'),
  music: shot(campusImages['music-room'].src, 'The music room'),
  medical: shot(campusImages.infirmary.src, 'The medical room'),
  bus: shot(campusImages.transport.src, 'A school bus at the main gate'),
  cctv: shot(campusImages.security.src, 'CCTV monitoring screen'),
  ground: gallery('150-years-completion-of-vande-matram/3', 'Assembly on the school ground'),
  courtyard: gallery('children-s-day/15', 'Students in the central courtyard'),
  badminton: gallery('term-1-ptm/1', 'Badminton in the courtyard'),
  ptm: gallery('term-1-ptm/9', 'Parents meeting a teacher'),
  graduation: gallery('graduation-ceremony/14', 'Graduation ceremony'),
  janmashtami: gallery('janmashtami/10', 'Janmashtami celebration'),
  rampwalk: gallery('trash-to-trend-rampwalk/7', 'Trash to Trend rampwalk'),
  ramgatha: gallery('ramgatha/9', 'Ramgatha stage performance'),
  choir: gallery('investiture-and-award-ceremony/4', 'Students singing at a ceremony'),
  excursion: gallery('excursions/14', 'Students on an excursion'),
  stage: shot('/images/slider/slide-2.webp', 'A school ceremony on stage'),
  plants: shot('/images/slider/slide-1.webp', 'Students observing plants'),
  exhibition: shot('/images/slider/slide-9.webp', 'Students presenting at an exhibition'),
}
