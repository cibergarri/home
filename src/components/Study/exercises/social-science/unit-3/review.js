import { Dentist, FarmerWithSheep, FactoryWorker } from '../../../drawings/Jobs';

// Social Science, unit 3, page 55: check your progress. What type of job is in each picture, raw
// materials or manufactured products, and the unit in true or false.
const TYPES = ['1. Jobs in nature', '2. Jobs in manufacturing', '3. Jobs in services'];
const scene = Drawing => ({ width: 320, height: 200, Drawing });

const review = {
  slug: 'review',
  title: 'Check your progress',
  heading: 'Observe the jobs',
  type: 'quiz',
  instructions: 'As on page 55: observe the jobs. What type of job is it?',
  keepOrder: true,
  questions: [
    { prompt: 'A dentist looks at a girl’s teeth.', scene: scene(Dentist), choices: TYPES, answer: '3. Jobs in services' },
    { prompt: 'A farmer with a tractor and sheep.', scene: scene(FarmerWithSheep), choices: TYPES, answer: '1. Jobs in nature' },
    { prompt: 'A worker makes bicycles in a factory.', scene: scene(FactoryWorker), choices: TYPES, answer: '2. Jobs in manufacturing' },
  ],
  more: [
    {
      title: 'Raw materials or manufactured products?',
      type: 'match',
      instructions: 'As on page 55: match the materials and products to the definition.',
      columns: ['Word', 'Definition'],
      pairs: [
        { id: 'raw', en: 'Raw materials', es: 'Natural resources.' },
        { id: 'manufactured', en: 'Manufactured products', es: 'Products made from raw materials.' },
      ],
    },
    {
      title: 'Raw material or product?',
      type: 'sort',
      instructions: 'Is it a raw material or a manufactured product? Drag each card.',
      columns: [
        { id: 'raw', title: 'Raw material', subtitle: 'From nature' },
        { id: 'product', title: 'Manufactured product', subtitle: 'Made from raw materials' },
      ],
      cards: [
        { id: 'wood', text: 'Wood', columns: ['raw'], es: 'madera' },
        { id: 'cotton', text: 'Cotton', columns: ['raw'], es: 'algodón' },
        { id: 'olives', text: 'Olives', columns: ['raw'], es: 'aceitunas' },
        { id: 'milk', text: 'Milk', columns: ['raw'], es: 'leche' },
        { id: 'gold', text: 'Gold', columns: ['raw'], es: 'oro' },
        { id: 'furniture', text: 'Furniture', columns: ['product'], es: 'muebles' },
        { id: 't-shirt', text: 'T-shirt', columns: ['product'], es: 'camiseta' },
        { id: 'olive-oil', text: 'Olive oil', columns: ['product'], es: 'aceite de oliva' },
        { id: 'cheese', text: 'Cheese', columns: ['product'], es: 'queso' },
        { id: 'ring', text: 'Ring', columns: ['product'], es: 'anillo' },
      ],
    },
    {
      title: 'True or false?',
      type: 'quiz',
      instructions: 'Read each sentence. Is it true or false?',
      keepOrder: true,
      questions: [
        { prompt: 'Miners extract rocks and minerals from the ground.', choices: ['True', 'False'], answer: 'True' },
        { prompt: 'A factory is a small place where one person makes the entire product.', choices: ['True', 'False'], answer: 'False' },
        { prompt: 'A vet works in services.', choices: ['True', 'False'], answer: 'True' },
        { prompt: 'We obtain wool from chickens.', choices: ['True', 'False'], answer: 'False' },
        { prompt: 'A shop assistant sells products.', choices: ['True', 'False'], answer: 'True' },
        { prompt: 'Supermarkets are very small shops.', choices: ['True', 'False'], answer: 'False' },
        { prompt: 'Some jobs need us to work in a team.', choices: ['True', 'False'], answer: 'True' },
      ],
    },
  ],
};

export default review;
