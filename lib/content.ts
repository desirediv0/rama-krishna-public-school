// All text below comes from the school's existing website (content API, pages and
// public disclosure). Only spelling and formatting have been corrected.
import images from './data/images.json'

export const campusImages = images.campus
export const logo = images.logo

export const aboutCampus = [
  'Rama Krishna Public School is located at Sector 69, Gurugram in the NCR region, very close to the beautiful Aravalli Hills. It is one of the most prestigious schools in this area.',
  'It is a beautiful and open campus which offers majestic views and a vibrant learning environment to its students and teachers. RKPS is a co-educational English-medium school which, with its plethora of infrastructural facilities and its dynamic staff, is providing quality education.',
]

/** Home page welcome section, as supplied by the school. */
export const welcome = {
  eyebrow: 'Welcome to Rama Krishna Public School',
  title: 'A Campus Where Learning Meets Excellence',
  paragraphs: [
    'Nestled in the serene surroundings of the Aravalli Hills, Rama Krishna Public School offers an inspiring and peaceful environment where education meets nature and modern infrastructure. Following the CBSE curriculum, the school is committed to providing quality education that promotes academic excellence, creativity, critical thinking and holistic development.',
    'Our spacious, well-planned and student-friendly campus is equipped with modern facilities, including a fully air-conditioned campus, CCTV surveillance for enhanced safety and security, and elevator access to all floors for convenience and accessibility. Well-equipped science laboratories encourage practical learning, experimentation and scientific exploration, while the modern computer laboratory develops digital literacy and technological skills. Our well-stocked library provides a rich learning resource that nurtures reading habits, imagination and independent thinking.',
    'With a perfect blend of modern amenities, a secure atmosphere and a nature-inspired setting, Rama Krishna Public School strives to nurture confident, responsible and future-ready learners.',
  ],
}

export const vision =
  'Rama Krishna Public School aims to be an institution of excellence where sound ethical values, character, wisdom, leadership, service and academic achievement are encouraged in a safe and nurturing environment.'

export const mission = [
  'Rama Krishna Public School prepares students to understand, contribute to, and succeed in a rapidly changing society, thus making the world a better and more just place.',
  'RKPS provides an environment that lays emphasis on intellectual and emotional growth, in which every student discovers and realizes his or her full potential and highest academic standards are achieved; where emphasis is laid on integrity, ethics, moral courage, hard work, responsibility and self-discipline.',
]

export const houses = {
  text: 'For each student at Rama Krishna Public School, distinct houses bring forth a set of attributes and values that the child associates with and nurtures within. These attributes inculcate the spirit of inquiry, independence of thought and self-learning. The House system is established to foster an environment of ‘esprit de corps’ and encourage learners to work in unison and co-operation and to have healthy competition.',
  names: ['Ganga', 'Yamuna', 'Saraswati', 'Godavari'],
}

export const clubs = {
  vocational:
    'Co-curricular activities are an integral part of the School’s holistic educational programme. These activities often become career choices. In a changing world it is pertinent that students learn new skills, make new friends and explore different interests. To further develop the social skills of our valued learners we conduct weekly Club activities. Clubs facilitate students to collaborate, communicate and work together with students from different backgrounds in a diverse environment.',
  list: [
    'Personality Grooming',
    'Tapping Toes',
    'Sweet Melodies',
    'Art & Craft',
    'Aryabhatta',
    'Science',
    'Theatre & Literary Club',
  ],
  sportsText:
    'Sports are a crucial part of a student’s growth and development. They help in the development of mental health and physical fitness. At Rama Krishna Public School, we give equal emphasis to sports and encourage students to participate in regular sports activities at school.',
  sports: ['Basketball', 'Football', 'Taekwondo', 'Skating', 'Badminton', 'Yoga', 'Cricket'],
}

export const coCurricular =
  'At RKPS, we are constantly evolving and adding new and exciting learning opportunities that are beyond the curriculum and classrooms. The significant objective for the school is to provide various platforms to children that ensure their holistic development and nurture their innate curiosity and intrinsic uniqueness. In consonance with this objective, as part of the regular routine through the academic year, children are involved in a well-defined and comprehensive co-curricular programme that develops leadership skills, self-reliance, self-confidence, self-discipline and a strong value system.'

export const curriculum = {
  intro:
    'In the pre-primary years (Bal Vatika 1 to Bal Vatika 3), a teacher-led approach introduces the child to basic concepts and ideas. From the primary years, the child gradually takes centre stage in the learning process with a certain degree of readiness to be accountable for his or her learning curve. In the middle years, the curriculum fosters an approach where the child is ready to lead and structure their own learning with confidence and ease. At Secondary and Senior Secondary level, students are trained for higher education. It aims to develop their intellectual, social and emotional skills, while also fostering critical thinking, creativity and independence.',
  subjects: [
    'English',
    'Hindi',
    'Social Studies',
    'Mathematics',
    'EVS',
    'Physics',
    'Chemistry',
    'Biology',
    'History',
    'Geography',
    'Computer Science',
  ],
  points: [
    'The school follows the CBSE curriculum.',
    'Yoga, meditation and a third language such as Sanskrit (for Grades VI–VIII) are an integral part of the school curriculum.',
    'Students are exposed to innovative pedagogy using e-learning, videos, smart boards and other latest technologies.',
    'The medium of instruction is English and the school provides education to both boys and girls.',
  ],
  stages: [
    { name: 'Pre-Primary School', range: 'Bal Vatika 1 – 3' },
    { name: 'Primary School', range: 'Classes I – V' },
    { name: 'Middle School', range: 'Classes VI – VIII' },
  ],
}

export type Person = {
  name: string
  role: string
  image: { src: string; width: number; height: number }
  quote: string
  message: string[]
}

export const chairperson: Person = {
  name: 'Ms. Reena Yadav',
  role: 'Chairperson',
  image: images.campus['chairperson-reena-yadav'],
  quote: 'Every great achievement begins with a thought, a question, or the courage to take the first step.',
  message: [
    'Education is one of the most meaningful investments we can make in the future of our children and our society. At Rama Krishna Public School, we believe that every child is born with unique abilities, dreams, and possibilities. Our responsibility is to provide an environment where these possibilities are nurtured, talents are discovered, and aspirations are transformed into achievements.',
    'Our vision is to build a school where learning inspires innovation, values shape character, and every child is empowered to create a better tomorrow. We believe that education should extend beyond textbooks and classrooms, encouraging students to explore, question, imagine, and develop the confidence to turn their ideas into reality.',
    'We are committed to creating a progressive and inclusive learning environment that embraces innovation, modern educational practices, and meaningful experiences. Alongside academic excellence, we place equal importance on compassion, integrity, discipline, respect, and responsibility. We aspire to nurture individuals who are not only successful in their chosen fields but also thoughtful citizens who contribute positively to the world around them.',
    'As Chairperson, I believe that the true strength of an educational institution lies in its ability to inspire young minds and prepare them for the opportunities and challenges of tomorrow. This vision can be achieved through the collective dedication of our educators, the trust of our parents, and the enthusiasm of our students.',
    'To our dear students, always believe in your dreams and the power of your ideas. Be curious, embrace challenges, learn from every experience, and never stop striving to become the best version of yourself. Remember, every great achievement begins with a thought, a question, or the courage to take the first step.',
    'Let us work together to create a future where education is meaningful, innovation is encouraged, and every child has the opportunity to shine.',
    'With best wishes for a bright and inspiring future',
  ],
}

export const director: Person = {
  name: 'Parveen Yadav',
  role: 'Director',
  image: images.campus['director-parveen-yadav'],
  quote: 'True education is a right blend of intelligence and character.',
  message: [
    'Educational institutions all around the world, along with the aspirations of students and parents, have undergone critical transformations with time. At Rama Krishna Public School we aspire to provide top quality education to all, with a well-balanced and relevant curriculum.',
    'At Rama Krishna Public School we believe that true education is a right blend of intelligence and character. We educate our students to maximize their innate potential along with positive social behaviour, thus developing them as global citizens. We value regular contact with parents and guardians, and regard the home-school partnership as an essential part of the education process. We are always looking for new ways to involve parents in the life of the school, and we are always open to refreshing views and suggestions which can add more value to the students of our school.',
    'Schools these days are not only meant to attain information and knowledge; rather, they are platforms for collaboration of thoughts and ideas. At Rama Krishna Public School, we believe that the true strength in our classroom lies in collaboration of learners, not in the knowledge of one expert.',
    'Aristotle once said that “Educating the mind without educating the heart is not education”. Even as we impart education to match the advancement in technology and processes, we guide our children towards right principles, ethics and moral values. We offer our students a stress-free learning environment which encourages creativity and critical thinking. Our unique teaching and learning process, with a proper blend of theory and practice, crosses the boundaries of nations towards global excellence.',
  ],
}

export const principal: Person = {
  name: 'Ms. Shaveta Puri',
  role: 'Principal',
  image: images.campus['principal-shaveta-puri'],
  quote:
    'Every child is a unique spark of potential, and education is the power that transforms that spark into brilliance.',
  message: [
    'At Rama Krishna Public School, we envision education as a journey of discovery, innovation and limitless possibilities. Our mission is not simply to prepare students for examinations, but to empower them to think independently, question fearlessly, create innovatively and face the future with confidence and courage.',
    'In a world that is constantly evolving, we believe that innovation begins with curiosity, learning grows through exploration, and excellence is achieved through perseverance. We encourage our students to move beyond conventional thinking, embrace new ideas, learn from their mistakes and transform their imagination into meaningful achievements.',
    'Through innovative teaching practices, technology-integrated classrooms, experiential learning and a wide range of academic and co-curricular opportunities, we strive to nurture young minds who are creative, compassionate, adaptable and equipped with the skills to make a positive difference in the world.',
    'Our dedicated educators serve as mentors and facilitators, inspiring students to discover their strengths, develop critical thinking, collaborate with others and pursue their aspirations with determination. We are equally committed to instilling strong moral values, respect for diversity, environmental responsibility and a spirit of service.',
    'Dear Students, remember that your dreams are the starting point of your success. Be curious, be courageous, welcome challenges and never stop learning. The future belongs to those who dare to imagine, innovate and take meaningful action.',
    'Dear Parents, your trust and partnership are invaluable to us. Together, let us create an environment where every child feels encouraged to express themselves, explore new horizons and grow into a confident and responsible global citizen.',
    'Let us continue to inspire young minds to think beyond boundaries, innovate with purpose and lead with compassion. Wishing all our students a future filled with curiosity, creativity, confidence and remarkable achievements.',
  ],
}

export const founders = [
  { name: 'Late Smt. Ramkala Davi (Rama)', image: images.campus['founder-ramkala-davi'] },
  { name: 'Late Shri Balbir Singh', image: images.campus['founder-balbir-singh'] },
]

export const admissionNotice = 'No admission charges and no annual charges — pay only composite fees.'

export const admissionStages = [
  {
    block: 'Kilkari Wing',
    classes: 'Pre-Primary: three classes',
    points: ['Bal Vatika 1 — 3+ years', 'Bal Vatika 2 — 4+ years', 'Bal Vatika 3 — 5+ years'],
  },
  {
    block: 'Srijan',
    classes: 'Classes I – V',
    points: [
      'Students may be admitted to the school through the year depending on the seats arising in any given class.',
      'Subject to seats, applicants are called for an assessment and a meeting.',
      'Students undergo an age-appropriate assessment in English, Hindi and Mathematics to test their basic knowledge.',
    ],
  },
  {
    block: 'Middle Years',
    classes: 'Classes VI – VIII',
    points: [
      'Students are admitted to the school through the year depending on the seats arising in any given class.',
      'Students undergo an age-appropriate aptitude test in English, Hindi, Mathematics and Science to test their basic knowledge.',
    ],
  },
]

export const admissionAfter = [
  'An official intimation is sent by the school once the student is shortlisted.',
  'Parents are given a date and time and are invited for an informal interaction.',
  'Once the admission is confirmed, parents receive a communication mentioning the documentation and formalities required.',
]

export const specialEducator = {
  name: 'Ravinder',
  qualification: 'B.Sc. in Psychology, D.El.Ed. in Special Education',
}

export const staffStrength = [
  { label: 'PGTs', value: 9 },
  { label: 'TGTs', value: 5 },
  { label: 'PRTs', value: 7 },
  { label: 'NTTs', value: 4 },
]
