// Social Science, unit 3 (We work efficiently), pages 42–45: the jobs in nature. Some people work
// in nature and obtain food and natural resources, the raw materials: crop farming, livestock
// farming, fishing and mining. With exercises 1 and 2 of page 45, and the beekeeper.
const jobsInNature = {
  slug: 'jobs-in-nature',
  title: 'Jobs in nature',
  heading: 'Where does it come from?',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the mind map of the jobs' },
  instructions: 'Some people work in nature. They obtain food and raw materials. Drag each raw material to the job it comes from.',
  columns: [
    { id: 'crop', title: 'Crop farming', subtitle: 'Plants' },
    { id: 'livestock', title: 'Livestock farming', subtitle: 'Animals' },
    { id: 'fishing', title: 'Fishing', subtitle: 'The sea' },
    { id: 'mining', title: 'Mining', subtitle: 'The ground' },
  ],
  cards: [
    { id: 'corn', text: 'Corn', columns: ['crop'], es: 'maíz' },
    { id: 'lettuce', text: 'Lettuce', columns: ['crop'], es: 'lechuga' },
    { id: 'cotton', text: 'Cotton', columns: ['crop'], es: 'algodón' },
    { id: 'flowers', text: 'Flowers', columns: ['crop'], es: 'flores' },
    { id: 'eggs', text: 'Eggs', columns: ['livestock'], es: 'huevos' },
    { id: 'wool', text: 'Wool', columns: ['livestock'], es: 'lana' },
    { id: 'milk', text: 'Milk', columns: ['livestock'], es: 'leche' },
    { id: 'fish', text: 'Fish', columns: ['fishing'], es: 'pescado' },
    { id: 'shellfish', text: 'Shellfish', columns: ['fishing'], es: 'marisco' },
    { id: 'granite', text: 'Granite', columns: ['mining'], es: 'granito' },
    { id: 'coal', text: 'Coal', columns: ['mining'], es: 'carbón' },
  ],
  more: [
    {
      title: 'Where do we obtain it?',
      type: 'gaps',
      instructions: 'As on page 45: complete with the raw materials. Drag each word to its gap, or tap it and then tap the gap.',
      sentences: [
        'We obtain [wood] from trees.',
        'We obtain [milk] from cows.',
        'We obtain [eggs] from chickens.',
        'We obtain [wool] from sheep.',
      ],
    },
    {
      title: 'Who does it?',
      type: 'match',
      instructions: 'Tap a job in nature, then what those people do.',
      columns: ['Job', 'What they do'],
      pairs: [
        { id: 'crop', en: 'Crop farming', es: 'Farmers cultivate plants for food, for flowers and for materials like cotton.' },
        { id: 'livestock', en: 'Livestock farming', es: 'Farmers raise animals like pigs, cows, chickens and sheep.' },
        { id: 'fishing', en: 'Fishing', es: 'Fishermen catch fish and shellfish at sea.' },
        { id: 'mining', en: 'Mining', es: 'Miners extract rocks and minerals, like coal and granite, from the ground.' },
      ],
    },
    {
      title: 'Jobs in nature',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'Natural resources are called…', choices: ['raw materials', 'manufactured products'], answer: 'raw materials' },
        { prompt: 'Raw materials can be transformed into…', choices: ['other products', 'animals'], answer: 'other products' },
        { prompt: 'Where is deep sea fishing done?', choices: ['Far out at sea', 'Near the coast'], answer: 'Far out at sea' },
        { prompt: 'Where is inshore fishing done?', choices: ['Near the coast', 'Far out at sea'], answer: 'Near the coast' },
        { prompt: 'A beekeeper works with bees. What do we obtain from bees?', choices: ['Honey', 'Wool', 'Milk'], answer: 'Honey' },
        { prompt: 'Who extracts coal from the ground?', choices: ['A miner', 'A fisherman', 'A teacher'], answer: 'A miner' },
        { prompt: 'Which one is a job in nature?', choices: ['Farmer', 'Bus driver', 'Doctor'], answer: 'Farmer' },
      ],
    },
  ],
};

export default jobsInNature;
