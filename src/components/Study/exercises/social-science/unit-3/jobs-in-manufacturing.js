import {
  TShirt, Ring, Cheese, ToyTrain,
} from '../../../drawings/Jobs';

// Social Science, unit 3, pages 46–47: the jobs in manufacturing. Some people transform raw
// materials into manufactured products, in workshops or in factories. How olive oil is made, and
// exercises 1 and 2 of page 47: the raw materials and their products, and the stages from the tree
// to the furniture at home.
const jobsInManufacturing = {
  slug: 'jobs-in-manufacturing',
  title: 'Jobs in manufacturing',
  heading: 'Workshop or factory?',
  type: 'sort',
  related: { exercise: 'diagrams', label: 'Look at the mind map of the jobs' },
  instructions: 'Some people transform raw materials into manufactured products. They work in workshops or factories. Drag each card to its place.',
  columns: [
    { id: 'workshop', title: 'Workshop', subtitle: 'Craftworkers' },
    { id: 'factory', title: 'Factory', subtitle: 'Factory workers' },
  ],
  cards: [
    { id: 'small', text: 'It is a *small* place.', columns: ['workshop'], es: 'Es un sitio pequeño.' },
    { id: 'hands', text: 'They craft with their *hands*.', columns: ['workshop'], es: 'Trabajan con las manos.' },
    { id: 'entire', text: 'One person makes the *entire* product.', columns: ['workshop'], es: 'Una persona hace el producto entero.' },
    { id: 'potter', text: 'A *potter* makes pots.', columns: ['workshop'], es: 'Un alfarero hace vasijas.' },
    { id: 'large', text: 'It is a *large* place.', columns: ['factory'], es: 'Es un sitio grande.' },
    { id: 'many', text: '*Many* people work there.', columns: ['factory'], es: 'Trabaja mucha gente.' },
    { id: 'task', text: 'Each worker does *one* specialised task.', columns: ['factory'], es: 'Cada obrero hace una sola tarea.' },
    { id: 'machines', text: 'There are large *machines*.', columns: ['factory'], es: 'Hay máquinas grandes.' },
  ],
  more: [
    {
      title: 'What is it made from?',
      type: 'join',
      instructions: 'As on page 47: match the raw materials with the new products. Tap a raw material, then join it to its product.',
      left: [
        { id: 'cotton', text: 'cotton' },
        { id: 'gold', text: 'gold' },
        { id: 'wood', text: 'wood' },
        { id: 'milk', text: 'milk' },
      ],
      right: [
        { id: 'ring', to: 'gold', text: 'A ring.', Drawing: Ring },
        { id: 't-shirt', to: 'cotton', text: 'A T-shirt.', Drawing: TShirt },
        { id: 'cheese', to: 'milk', text: 'A piece of cheese.', Drawing: Cheese },
        { id: 'toy', to: 'wood', text: 'A wooden toy train.', Drawing: ToyTrain },
      ],
    },
    {
      title: 'How is olive oil made?',
      type: 'build',
      instructions: 'As on page 46: tap the stages in order, from the olives to the shop.',
      puzzles: [
        {
          prompt: 'How is olive oil made?',
          hint: 'It starts in the factory, with the olives.',
          answer: ['The olives are washed', 'Machines extract the oil', 'The oil is put into bottles', 'It is ready for the shops'],
          separator: ' → ',
        },
      ],
    },
    {
      title: 'From the tree to your home',
      type: 'build',
      instructions: 'As on page 47: tap the stages in order, from the raw material to the final product.',
      puzzles: [
        {
          prompt: 'How does a piece of furniture get to your home?',
          hint: 'It starts in the forest.',
          answer: [
            'Cut down the trees',
            'Take the wood to the factory',
            'Make the furniture in the factory',
            'Take the furniture to the shop',
            'Buy it in the shop',
            'Put it in your home',
          ],
          separator: ' → ',
        },
      ],
    },
    {
      title: 'Jobs in manufacturing',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'People in manufacturing transform raw materials into…', choices: ['manufactured products', 'natural resources'], answer: 'manufactured products' },
        { prompt: 'Who makes the entire product with their hands?', choices: ['A craftworker', 'A factory worker'], answer: 'A craftworker' },
        { prompt: 'Where are there large machines?', choices: ['In a factory', 'In a workshop'], answer: 'In a factory' },
        { prompt: 'What is made from olives?', choices: ['Olive oil', 'Cheese', 'Wool'], answer: 'Olive oil' },
        { prompt: 'Cheese is made from…', choices: ['milk', 'cotton', 'gold'], answer: 'milk' },
        { prompt: 'A T-shirt is made from…', choices: ['cotton', 'granite', 'milk'], answer: 'cotton' },
      ],
    },
  ],
};

export default jobsInManufacturing;
