// Social Science, unit 3, pages 48–49: the jobs in services. Some people provide a service to
// other people: health, education, transport and tourism. With exercises 1 and 2 of page 49, and
// can everyone do the same jobs?
const jobsInServices = {
  slug: 'jobs-in-services',
  title: 'Jobs in services',
  heading: 'Nature, manufacturing or services?',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the mind map of the jobs' },
  instructions: 'As on page 49: what type of job is it? Drag each job to its group.',
  columns: [
    { id: 'nature', title: 'Jobs in nature' },
    { id: 'manufacturing', title: 'Jobs in manufacturing' },
    { id: 'services', title: 'Jobs in services' },
  ],
  cards: [
    { id: 'farmer', text: 'Farmer', columns: ['nature'] },
    { id: 'fisherman', text: 'Fisherman', columns: ['nature'] },
    { id: 'miner', text: 'Miner', columns: ['nature'] },
    { id: 'craftworker', text: 'Craftworker', columns: ['manufacturing'] },
    { id: 'factory-worker', text: 'Factory worker', columns: ['manufacturing'] },
    { id: 'potter', text: 'Potter', columns: ['manufacturing'] },
    { id: 'teacher', text: 'Teacher', columns: ['services'] },
    { id: 'vet', text: 'Vet', columns: ['services'] },
    { id: 'doctor', text: 'Doctor', columns: ['services'] },
    { id: 'firefighter', text: 'Firefighter', columns: ['services'] },
    { id: 'bus-driver', text: 'Bus driver', columns: ['services'] },
  ],
  more: [
    {
      title: 'Types of services',
      type: 'match',
      instructions: 'As on page 48: tap a service, then the person who works in it.',
      columns: ['Service', 'Who works in it'],
      pairs: [
        { id: 'health', en: 'Health', es: 'A doctor works in a hospital.' },
        { id: 'education', en: 'Education', es: 'A teacher works in a school or a university.' },
        { id: 'transport', en: 'Transport', es: 'A bus driver drives a bus.' },
        { id: 'tourism', en: 'Tourism', es: 'A tourist guide describes monuments in a city.' },
      ],
    },
    {
      title: 'Who does it?',
      type: 'quiz',
      instructions: 'As on page 49: choose the job in services.',
      keepOrder: true,
      questions: [
        { prompt: 'A … drives a taxi.', choices: ['vet', 'taxi driver'], answer: 'taxi driver' },
        { prompt: 'A … teaches students.', choices: ['teacher', 'police officer'], answer: 'teacher' },
        { prompt: 'A … looks after animals when they are ill.', choices: ['vet', 'bus driver'], answer: 'vet' },
        { prompt: 'A … looks after our teeth.', choices: ['dentist', 'tourist guide'], answer: 'dentist' },
        { prompt: 'A … puts out fires.', choices: ['firefighter', 'teacher'], answer: 'firefighter' },
        { prompt: 'A … describes monuments in a city.', choices: ['tourist guide', 'doctor'], answer: 'tourist guide' },
      ],
    },
    {
      title: 'Think about it!',
      type: 'quiz',
      instructions: 'As on page 49: think and choose.',
      questions: [
        { prompt: 'Can women and men do the same jobs?', choices: ['Yes, everyone can do the same jobs', 'No, some jobs are only for men'], answer: 'Yes, everyone can do the same jobs' },
        { prompt: 'Can a woman be a firefighter?', choices: ['Yes', 'No'], answer: 'Yes' },
        { prompt: 'Can a man be a nurse?', choices: ['Yes', 'No'], answer: 'Yes' },
        { prompt: 'Are all jobs important?', choices: ['Yes, they are all important', 'No, only some'], answer: 'Yes, they are all important' },
      ],
    },
  ],
};

export default jobsInServices;
