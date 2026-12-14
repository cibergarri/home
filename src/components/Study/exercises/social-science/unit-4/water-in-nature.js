// Social Science, unit 4, pages 60–61: where can we find water in nature? Salt water in seas and
// oceans; fresh water in rivers, lakes and under the ground, and snow and ice; drinking water.
const waterInNature = {
  slug: 'water-in-nature',
  title: 'Water in nature',
  heading: 'Salt water or fresh water?',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the water cycle' },
  instructions: 'As on page 61: where can we find water? Is it salt water or fresh water? Drag each card.',
  columns: [
    { id: 'salt', title: 'Salt water', subtitle: 'We cannot drink it' },
    { id: 'fresh', title: 'Fresh water', subtitle: 'It has little salt' },
  ],
  cards: [
    { id: 'sea', text: 'Sea', columns: ['salt'] },
    { id: 'ocean', text: 'Ocean', columns: ['salt'] },
    { id: 'river', text: 'River', columns: ['fresh'] },
    { id: 'lake', text: 'Lake', columns: ['fresh'] },
    { id: 'groundwater', text: 'Groundwater', columns: ['fresh'] },
    { id: 'snow', text: 'Snow on high mountains', columns: ['fresh'], es: 'nieve en las montañas altas' },
    { id: 'poles', text: 'Ice at the poles', columns: ['fresh'], es: 'hielo en los polos' },
  ],
  more: [
    {
      title: 'Kinds of water',
      type: 'match',
      instructions: 'As on page 60: tap a kind of water, then what it is.',
      columns: ['Water', 'What it is'],
      pairs: [
        { id: 'salt', en: 'Salt water', es: 'The water in seas and oceans. We cannot drink it.' },
        { id: 'fresh', en: 'Fresh water', es: 'Water with little salt, in rivers, lakes and groundwater.' },
        { id: 'drinking', en: 'Drinking water', es: 'Clean, fresh water. We can drink it.' },
      ],
    },
    {
      title: 'Think about it!',
      type: 'quiz',
      instructions: 'As on pages 60 and 61: read and choose.',
      questions: [
        { prompt: 'Most water on Earth is…', choices: ['salt water', 'fresh water'], answer: 'salt water' },
        { prompt: 'Can we drink salt water?', choices: ['No', 'Yes'], answer: 'No' },
        { prompt: 'What do terrestrial animals and plants need to live?', choices: ['Fresh water', 'Salt water'], answer: 'Fresh water' },
        { prompt: 'Can you drink water from a river or a lake?', choices: ['No, it may not be clean', 'Yes, always'], answer: 'No, it may not be clean' },
        { prompt: 'Where do many living things live?', choices: ['In seas and oceans', 'In the clouds'], answer: 'In seas and oceans' },
        { prompt: 'Water is a scarce resource, so we need to…', choices: ['save water', 'waste water'], answer: 'save water' },
        { prompt: 'Where is there water in the form of ice?', choices: ['At the poles', 'In the desert'], answer: 'At the poles' },
      ],
    },
  ],
};

export default waterInNature;
