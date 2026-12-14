// Social Science, unit 4 (We need air and water), pages 56–59: what is water like? Water is a
// liquid with no smell, colour or taste, and it exists in three states: solid, liquid and gaseous.
// With exercises 1 and 2 of page 59 and the ice cubes in the Sun.
const water = {
  slug: 'water',
  title: 'What is water like?',
  heading: 'The states of water',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the water cycle and the states of water' },
  instructions: 'Water exists in three states: solid, liquid and gaseous. Drag each card to its state.',
  columns: [
    { id: 'solid', title: 'Solid', subtitle: 'Ice' },
    { id: 'liquid', title: 'Liquid', subtitle: 'Water' },
    { id: 'gaseous', title: 'Gaseous', subtitle: 'Water vapour' },
  ],
  cards: [
    { id: 'ice-cubes', text: 'Ice cubes', columns: ['solid'], es: 'cubitos de hielo' },
    { id: 'snow', text: 'Snow on a mountain', columns: ['solid'], es: 'nieve en una montaña' },
    { id: 'frozen-lake', text: 'A frozen lake', columns: ['solid'], es: 'un lago helado' },
    { id: 'glass', text: 'A glass of water', columns: ['liquid'], es: 'un vaso de agua' },
    { id: 'river', text: 'A river', columns: ['liquid'], es: 'un río' },
    { id: 'rain', text: 'Rain', columns: ['liquid'], es: 'lluvia' },
    { id: 'steam', text: 'Steam from a hot pot', columns: ['gaseous'], es: 'vapor de una olla caliente' },
    { id: 'vapour', text: 'Water vapour', columns: ['gaseous'], es: 'vapor de agua' },
  ],
  more: [
    {
      title: 'How does water change state?',
      type: 'gaps',
      instructions: 'As on page 59: complete. Drag each word to its gap, or tap it and then tap the gap.',
      sentences: [
        'Liquid water [freezes] with cold temperatures. It changes into [ice].',
        'Ice [melts] with hot temperatures. It changes into [liquid water].',
        'Liquid water [evaporates] with hot temperatures. It changes into [water vapour].',
      ],
    },
    {
      title: 'Water',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'What does water smell like?', choices: ['It has no smell', 'It smells of flowers'], answer: 'It has no smell' },
        { prompt: 'What colour is water?', choices: ['It has no colour', 'It is blue'], answer: 'It has no colour' },
        { prompt: 'Does liquid water have a fixed shape?', choices: ['No', 'Yes'], answer: 'No' },
        { prompt: 'When water cools down, it changes into…', choices: ['ice', 'water vapour'], answer: 'ice' },
        { prompt: 'When water is heated, it changes into…', choices: ['water vapour', 'ice'], answer: 'water vapour' },
        { prompt: 'Ice is water in a … state.', choices: ['solid', 'liquid', 'gaseous'], answer: 'solid' },
        { prompt: 'We leave a glass with ice cubes in the Sun for a few hours. The ice cubes…', choices: ['melt into liquid water', 'get bigger'], answer: 'melt into liquid water' },
        { prompt: 'We leave the glass in the Sun for a few days. The water…', choices: ['evaporates', 'freezes'], answer: 'evaporates' },
      ],
    },
  ],
};

export default water;
