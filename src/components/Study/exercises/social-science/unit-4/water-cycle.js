// Social Science, unit 4, pages 62–63: the water cycle. In nature, water continually changes state
// and moves around. With exercises 1 and 2 of page 63.
const waterCycle = {
  slug: 'water-cycle',
  title: 'The water cycle',
  heading: 'The four stages',
  type: 'build',
  related: { exercise: 'diagrams', label: 'Look at the water cycle' },
  instructions: 'As on page 62: tap the stages of the water cycle in order.',
  puzzles: [
    {
      prompt: 'What happens to the water?',
      hint: 'It all starts with the Sun.',
      answer: [
        'The Sun heats the water and it evaporates',
        'Water vapour condenses into clouds',
        'Drops fall as rain, hail or snow',
        'Rain falls into rivers and returns to the sea',
      ],
      separator: ' → ',
    },
  ],
  more: [
    {
      title: 'Explain the water cycle',
      type: 'quiz',
      instructions: 'As on page 63: choose the right words.',
      keepOrder: true,
      questions: [
        { prompt: 'The Sun heats seawater and it becomes…', choices: ['water vapour', 'clouds'], answer: 'water vapour' },
        { prompt: 'It cools. Water vapour condenses into tiny water droplets that form the…', choices: ['clouds', 'rivers'], answer: 'clouds' },
        { prompt: 'Water falls in the form of rain, hail or…', choices: ['snow', 'water vapour'], answer: 'snow' },
        { prompt: 'Water from rain falls into…', choices: ['rivers', 'clouds'], answer: 'rivers' },
        { prompt: 'And it goes back to the…', choices: ['sea', 'rivers'], answer: 'sea' },
      ],
    },
    {
      title: 'Liquid or gaseous?',
      type: 'match',
      instructions: 'As on page 63: tap the start of a sentence, then its end.',
      columns: ['When water…', 'it is…'],
      pairs: [
        { id: 'evaporates', en: 'When water evaporates and becomes water vapour,', es: 'it is in a gaseous state.' },
        { id: 'condenses', en: 'When water condenses and forms tiny water droplets,', es: 'it is in a liquid state.' },
      ],
    },
    {
      title: 'Complete the water cycle',
      type: 'gaps',
      instructions: 'Drag each word to its gap, or tap it and then tap the gap.',
      sentences: [
        'The Sun heats the water and it [evaporates].',
        'Water vapour gets cold and [condenses] into tiny droplets.',
        'The droplets form [clouds].',
        'Large drops fall as [rain], hail or snow.',
      ],
    },
  ],
};

export default waterCycle;
