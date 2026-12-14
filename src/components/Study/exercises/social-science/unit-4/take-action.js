// Social Science, unit 4, page 70: Take action, keep air and water clean. Human activities can
// pollute water and air. What pollutes, what keeps them clean, and the rule to reduce pollution.
const takeAction = {
  slug: 'take-action',
  title: 'Keep air and water clean',
  heading: 'Clean or polluting?',
  type: 'sort',
  instructions: 'As on page 70: human activities can pollute water and air. Does it keep them clean, or does it pollute?',
  columns: [
    { id: 'clean', title: '✅ Keeps them clean' },
    { id: 'pollute', title: '❌ Pollutes' },
  ],
  cards: [
    { id: 'trees', text: 'Plant new trees.', columns: ['clean'], es: 'Plantar árboles nuevos.' },
    { id: 'walk', text: 'Walk or cycle to school.', columns: ['clean'], es: 'Ir al colegio andando o en bici.' },
    { id: 'toilet', text: 'Don’t use the toilet as a bin.', columns: ['clean'], es: 'No usar el váter como papelera.' },
    { id: 'recycle', text: 'Recycle plastic and paper.', columns: ['clean'], es: 'Reciclar el plástico y el papel.' },
    { id: 'bottle', text: 'Throw a plastic bottle down the toilet.', columns: ['pollute'], es: 'Tirar una botella de plástico al váter.' },
    { id: 'traffic', text: 'Lots of cars with smoke in a traffic jam.', columns: ['pollute'], es: 'Muchos coches echando humo en un atasco.' },
    { id: 'rubbish', text: 'Throw plastic and rubbish in a river.', columns: ['pollute'], es: 'Tirar plástico y basura a un río.' },
  ],
  more: [
    {
      title: 'A rule to reduce pollution',
      type: 'gaps',
      instructions: 'As on page 70: complete the rule. Drag each word to its gap, or tap it and then tap the gap.',
      sentences: ['Keep landscapes [clean] and [recycle].'],
    },
    {
      title: 'We need to reduce pollution',
      type: 'quiz',
      instructions: 'What can we do to keep the air and water clean?',
      questions: [
        { prompt: 'Can human activities pollute water and air?', choices: ['Yes', 'No'], answer: 'Yes' },
        { prompt: 'Which one keeps the air clean?', choices: ['Walking to school', 'Going by car everywhere'], answer: 'Walking to school' },
        { prompt: 'Where does a plastic bottle go?', choices: ['In the recycling bin', 'Down the toilet'], answer: 'In the recycling bin' },
        { prompt: 'Which one helps the air?', choices: ['Planting new trees', 'Burning rubbish'], answer: 'Planting new trees' },
      ],
    },
  ],
};

export default takeAction;
