import { ReusableBag, PlasticBags } from '../../../drawings/Jobs';

// Social Science, unit 3, pages 50–51: where do we shop? Trade is the buying and selling of
// products. The types of shops, how we pay, and exercises 1 and 2 of page 51, and who is being a
// responsible consumer.
const scene = Drawing => ({ width: 320, height: 200, Drawing });
const TICK = ['✅ Responsible', '❌ Not responsible'];

const shops = {
  slug: 'shops',
  title: 'Where do we shop?',
  heading: 'What can we buy there?',
  type: 'gaps',
  related: { exercise: 'diagrams', label: 'Look at the mind map of the jobs' },
  instructions: 'As on page 51: write the things you can buy in these shops. Drag each word to its gap, or tap it and then tap the gap.',
  sentences: [
    'At the bakery, we can buy [bread].',
    'At the pharmacy, we can buy [medicines].',
    'At the butcher’s, we can buy [meat].',
    'At the grocery, we can buy [vegetables].',
  ],
  more: [
    {
      title: 'Who buys and who sells?',
      type: 'match',
      instructions: 'As on page 51: tap a person, then what they do.',
      columns: ['Person', 'What they do'],
      pairs: [
        { id: 'customer', en: 'Customer', es: 'The person who buys a product in a shop.' },
        { id: 'shop-assistant', en: 'Shop assistant', es: 'The person who sells a product in a shop.' },
      ],
    },
    {
      title: 'Types of shops',
      type: 'match',
      instructions: 'As on page 50: tap a type of shop, then what it is like.',
      columns: ['Shop', 'What it is like'],
      pairs: [
        { id: 'small', en: 'Small shop', es: 'It generally sells only one type of product, like bread or flowers.' },
        { id: 'market', en: 'Market', es: 'Different stalls that sell a variety of products.' },
        { id: 'supermarket', en: 'Supermarket', es: 'A large shop. It sells food and other products.' },
        { id: 'shopping-centre', en: 'Shopping centre', es: 'A very large building with lots of different shops.' },
      ],
    },
    {
      title: 'Is it a responsible consumer?',
      type: 'quiz',
      instructions: 'As on page 51: who is being a responsible consumer? Look at each picture.',
      keepOrder: true,
      questions: [
        { prompt: 'She buys only what she needs and takes a reusable bag.', scene: scene(ReusableBag), choices: TICK, answer: '✅ Responsible' },
        { prompt: 'He buys much more than he needs and takes plastic bags.', scene: scene(PlasticBags), choices: TICK, answer: '❌ Not responsible' },
      ],
    },
    {
      title: 'Trade',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'Trade is…', choices: ['the buying and selling of products', 'making products in a factory'], answer: 'the buying and selling of products' },
        { prompt: 'Who buys products?', choices: ['A consumer', 'A shop assistant'], answer: 'A consumer' },
        { prompt: 'How can we pay for products?', choices: ['With cash or with a bank card', 'With stones'], answer: 'With cash or with a bank card' },
        { prompt: 'When we buy products online, we call it…', choices: ['e-commerce', 'mining'], answer: 'e-commerce' },
        { prompt: 'Where can we buy bread?', choices: ['At the bakery', 'At the pharmacy'], answer: 'At the bakery' },
        { prompt: 'To be a responsible consumer…', choices: ['don’t buy more than you need', 'buy as much as you can'], answer: 'don’t buy more than you need' },
      ],
    },
  ],
};

export default shops;
