// Page copy for each facility. It describes what a facility is used for; numbers and equipment
// claims belong in lib/facilities.ts only when the school has confirmed them.
import { campusImages } from './content'
import { photos } from './photos'

export type Detail = { tagline: string; points: [title: string, text: string][] }

export const facilityDetails: Record<string, Detail> = {
  'smart-classrooms': {
    tagline: 'Lessons children can see, hear and take part in.',
    points: [
      ['Visual learning', 'Pictures, video and animation make difficult ideas easier to picture.'],
      ['Active participation', 'Lessons invite students to answer, discuss and try for themselves.'],
      ['Clear concepts', 'Seeing an idea in action helps it stay in memory.'],
      ['Curiosity', 'Digital resources open the door to the next question.'],
    ],
  },
  library: {
    tagline: 'A quiet place where reading becomes a habit.',
    points: [
      ['Reading for joy', 'Stories and fiction that build imagination and vocabulary.'],
      ['Reference work', 'Books to check facts and prepare for projects.'],
      ['Independent study', 'Children learn to search, choose and learn on their own.'],
      ['A growing collection', 'New titles keep being added to the shelves.'],
    ],
  },
  'chemistry-lab': {
    tagline: 'Where equations turn into colour, change and discovery.',
    points: [
      ['Guided experiments', 'Students carry out practicals under a teacher’s guidance.'],
      ['Observation', 'Noting what changes, and asking why it changed.'],
      ['Accuracy', 'Careful measuring and honest recording of results.'],
      ['Safety first', 'Safe handling is learnt along with every experiment.'],
    ],
  },
  'physics-lab': {
    tagline: 'Test the laws of nature with your own hands.',
    points: [
      ['Theory to practice', 'Classroom ideas are checked by experiment.'],
      ['Measurement', 'Taking readings carefully and understanding error.'],
      ['Reasoning', 'Using results to explain how and why.'],
      ['Everyday science', 'Linking motion, light and electricity to daily life.'],
    ],
  },
  'biology-lab': {
    tagline: 'A closer look at life, from cells to the human body.',
    points: [
      ['Microscope work', 'Seeing cells and microorganisms for oneself.'],
      ['Models and specimens', 'Understanding structure by looking closely.'],
      ['Scientific drawing', 'Recording observations clearly and neatly.'],
      ['Respect for life', 'Learning how living things depend on each other.'],
    ],
  },
  'composite-lab': {
    tagline: 'A first taste of Physics, Chemistry and Biology in one room.',
    points: [
      ['All three sciences', 'One space for practical work across science subjects.'],
      ['Learning by doing', 'Simple activities that bring textbook chapters alive.'],
      ['Teamwork', 'Working in groups, sharing tasks and findings.'],
      ['Good lab habits', 'Care, cleanliness and safety from the start.'],
    ],
  },
  'computer-lab': {
    tagline: 'Digital skills for a digital world.',
    points: [
      ['Hands-on practice', 'Computer lessons applied on the machine.'],
      ['Problem solving', 'Thinking step by step, the way programs work.'],
      ['Research', 'Finding and checking information responsibly.'],
      ['Online safety', 'Using technology with care and good sense.'],
    ],
  },
  'mathematics-lab': {
    tagline: 'Making numbers and shapes something you can touch.',
    points: [
      ['Models', 'Shapes and patterns that can be built and handled.'],
      ['Activities', 'Games and tasks that make practice enjoyable.'],
      ['Understanding', 'Seeing why a formula works, not only how to use it.'],
      ['Confidence', 'Trying, correcting and trying again without fear.'],
    ],
  },
  'activity-room': {
    tagline: 'Room to cut, paint, build and imagine.',
    points: [
      ['Creativity', 'Every child gets to make something of their own.'],
      ['Fine motor skills', 'Cutting, folding and colouring train small hands.'],
      ['Patience', 'Finishing a piece teaches children to take their time.'],
      ['Self-expression', 'Ideas and feelings find a shape and a colour.'],
    ],
  },
  'dance-room': {
    tagline: 'Rhythm, movement and the confidence to perform.',
    points: [
      ['Tapping Toes club', 'Dance is part of club life at school.'],
      ['Fitness', 'Movement builds balance, stamina and posture.'],
      ['Stage confidence', 'Practice prepares children to face an audience.'],
      ['Culture', 'Dance connects students with festivals and traditions.'],
    ],
  },
  'music-room': {
    tagline: 'Where young voices and instruments find their tune.',
    points: [
      ['Rhythm', 'Keeping time sharpens listening and coordination.'],
      ['Concentration', 'Practice builds focus and patience.'],
      ['Talent', 'Children discover what they enjoy and do well.'],
      ['Togetherness', 'Singing and playing as a group.'],
    ],
  },
  sports: {
    tagline: 'Play hard, stay healthy, learn to win and lose well.',
    points: [
      ['Outdoor games', 'Football, cricket, basketball, badminton and skating.'],
      ['Mind and body', 'Yoga and taekwondo for balance and discipline.'],
      ['Indoor games', 'Games that train planning and patience.'],
      ['Sportsmanship', 'Teamwork, fair play and respect for others.'],
    ],
  },
  elevator: {
    tagline: 'Easier movement between floors.',
    points: [
      ['Accessibility', 'Helps those who find stairs difficult.'],
      ['Comfort', 'Useful during injury or recovery.'],
      ['Inclusion', 'Everyone can reach where learning happens.'],
      ['Convenience', 'Makes moving heavy material simpler.'],
    ],
  },
  'ac-rooms': {
    tagline: 'Comfortable spaces to learn in, even in peak summer.',
    points: [
      ['Comfort', 'A cooler room on hot days.'],
      ['Focus', 'Children concentrate better when they are at ease.'],
      ['Well-being', 'Less tiredness from the summer heat.'],
      ['Pleasant learning', 'A calm setting for lessons and activities.'],
    ],
  },
  'ac-buses': {
    tagline: 'A comfortable and cared-for journey to school and back.',
    points: [
      ['Our own buses', 'Transport run by the school itself.'],
      ['Government norms', 'Buses run as per the prescribed rules.'],
      ['Nanny on board', 'Each bus is accompanied by a nanny.'],
      ['CCTV and GPS', 'Added safety for children on the road.'],
    ],
  },
  'medical-room': {
    tagline: 'Prompt care when a child is unwell.',
    points: [
      ['First attention', 'Minor and urgent problems are looked after.'],
      ['Specialist panel', 'Specialists are available for referrals.'],
      ['Ambulance on call', 'Available 24 hours for emergencies.'],
      ['Peace of mind', 'Parents know help is close at hand.'],
    ],
  },
  cctv: {
    tagline: 'Watchful eyes on campus and on the road.',
    points: [
      ['Whole campus', 'The school campus is under CCTV surveillance.'],
      ['Audio option', 'The campus system also has an audio option.'],
      ['School buses', 'Buses are equipped with CCTV.'],
      ['Safe environment', 'Supports discipline and the safety of learners.'],
    ],
  },
  gps: {
    tagline: 'School buses that can be located on their route.',
    points: [
      ['GPS-enabled', 'School buses carry GPS.'],
      ['Route awareness', 'Helps keep track of where a bus is.'],
      ['Timely response', 'Useful in case of delay or difficulty.'],
      ['Child safety', 'One more layer of care during travel.'],
    ],
  },
}

// Photographs for facilities that have no picture of their own in lib/facilities.ts.
export const facilityCovers: Record<string, string> = {
  sports: photos.badminton.src,
  'dance-room': photos.ramgatha.src,
  gps: campusImages.transport.src,
}
