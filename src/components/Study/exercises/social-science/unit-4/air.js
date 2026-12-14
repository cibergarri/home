// Social Science, unit 4, pages 64–65: what is the air like? Air is all around us; it is a mixture
// of gases, with oxygen; it has no fixed shape; wind is moving air. With the tick of page 64, the
// objects of page 65 and clean air.
const air = {
  slug: 'air',
  title: 'What is the air like?',
  heading: 'Is it true about air?',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the water cycle and the states of water' },
  instructions: 'As on page 64: which are the main characteristics of air? Drag each card.',
  columns: [
    { id: 'true', title: '✅ True' },
    { id: 'false', title: '❌ False' },
  ],
  cards: [
    { id: 'oxygen', text: 'Air contains *oxygen*.', columns: ['true'], es: 'El aire tiene oxígeno.' },
    { id: 'mixture', text: 'Air is a *mixture of gases*.', columns: ['true'], es: 'El aire es una mezcla de gases.' },
    { id: 'move', text: 'Air can *move*.', columns: ['true'], es: 'El aire se puede mover.' },
    { id: 'around', text: 'Air is *all around us*.', columns: ['true'], es: 'El aire está a nuestro alrededor.' },
    { id: 'wind', text: '*Wind* is moving air.', columns: ['true'], es: 'El viento es aire en movimiento.' },
    { id: 'see', text: 'We can *see* air.', columns: ['false'], es: 'Podemos ver el aire.' },
    { id: 'touch', text: 'We can *touch* air.', columns: ['false'], es: 'Podemos tocar el aire.' },
    { id: 'shape', text: 'Air has a *fixed shape*.', columns: ['false'], es: 'El aire tiene una forma fija.' },
  ],
  more: [
    {
      title: 'Air in things',
      type: 'sort',
      instructions: 'As on page 65: do these things contain air, or do they move with air?',
      columns: [
        { id: 'contain', title: 'They contain air' },
        { id: 'move', title: 'They move with air' },
      ],
      cards: [
        { id: 'floats', text: 'Arm floats', columns: ['contain'], es: 'manguitos' },
        { id: 'ball', text: 'Ball', columns: ['contain'], es: 'pelota' },
        { id: 'balloon', text: 'Balloon', columns: ['contain'], es: 'globo' },
        { id: 'windmill', text: 'Windmill', columns: ['move'], es: 'molino de viento' },
        { id: 'kite', text: 'Kite', columns: ['move'], es: 'cometa' },
        { id: 'sailing-boat', text: 'Sailing boat', columns: ['move'], es: 'barco de vela' },
      ],
    },
    {
      title: 'Air',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'What do living things need to live?', choices: ['Oxygen', 'Smoke'], answer: 'Oxygen' },
        { prompt: 'Air takes the form of…', choices: ['the object that contains it', 'a square'], answer: 'the object that contains it' },
        { prompt: 'What is wind?', choices: ['Moving air', 'Falling water'], answer: 'Moving air' },
        { prompt: 'Is dirty air good for our health?', choices: ['No', 'Yes'], answer: 'No' },
        { prompt: 'What can we do to keep the air clean?', choices: ['Go to school by bike', 'Go everywhere by car'], answer: 'Go to school by bike' },
      ],
    },
  ],
};

export default air;
