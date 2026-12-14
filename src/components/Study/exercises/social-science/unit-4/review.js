// Social Science, unit 4, pages 71–73: check your progress, and the Review 3 and 4 board game
// (questions about jobs from unit 3 and air and water from unit 4).
const review = {
  slug: 'review',
  title: 'Check your progress',
  heading: 'The states of water',
  type: 'quiz',
  instructions: 'As on page 71: what state of water is it?',
  keepOrder: true,
  questions: [
    { prompt: 'Ice', choices: ['Solid', 'Liquid', 'Gaseous'], answer: 'Solid' },
    { prompt: 'Water in a river', choices: ['Solid', 'Liquid', 'Gaseous'], answer: 'Liquid' },
    { prompt: 'Water vapour', choices: ['Solid', 'Liquid', 'Gaseous'], answer: 'Gaseous' },
  ],
  more: [
    {
      title: 'Where can we find fresh water?',
      type: 'sort',
      instructions: 'As on page 71: is it fresh water or not?',
      columns: [
        { id: 'fresh', title: 'Fresh water' },
        { id: 'salt', title: 'Salt water' },
      ],
      cards: [
        { id: 'river', text: 'River', columns: ['fresh'] },
        { id: 'groundwater', text: 'Groundwater', columns: ['fresh'] },
        { id: 'lake', text: 'Lake', columns: ['fresh'] },
        { id: 'ocean', text: 'Ocean', columns: ['salt'] },
        { id: 'sea', text: 'Sea', columns: ['salt'] },
      ],
    },
    {
      title: 'Review 3 and 4: play time!',
      type: 'quiz',
      instructions: 'The questions of the board game. Answer them all to reach the finish!',
      questions: [
        { prompt: 'Does air have a fixed shape?', choices: ['No', 'Yes'], answer: 'No' },
        { prompt: 'Name the four parts of the water cycle.', choices: ['Evaporation, condensation, precipitation, back to the sea', 'Solid, liquid, gaseous, ice'], answer: 'Evaporation, condensation, precipitation, back to the sea' },
        { prompt: 'Name a job in manufacturing.', choices: ['Factory worker', 'Teacher', 'Fisherman'], answer: 'Factory worker' },
        { prompt: 'Name three raw materials we obtain from nature.', choices: ['Wood, wool and milk', 'Cheese, T-shirts and rings'], answer: 'Wood, wool and milk' },
        { prompt: 'Why do we need fresh water?', choices: ['To drink and to live', 'To make it salty'], answer: 'To drink and to live' },
        { prompt: 'Is wool a raw material or a manufactured product?', choices: ['A raw material', 'A manufactured product'], answer: 'A raw material' },
        { prompt: 'Where do craftworkers work?', choices: ['In workshops', 'In factories'], answer: 'In workshops' },
        { prompt: 'What is e-commerce?', choices: ['Buying products online', 'Selling fish at a market'], answer: 'Buying products online' },
        { prompt: 'Name a job in services.', choices: ['Doctor', 'Miner', 'Potter'], answer: 'Doctor' },
        { prompt: 'Where can we find salt water?', choices: ['In seas and oceans', 'In rivers and lakes'], answer: 'In seas and oceans' },
        { prompt: 'How do we measure the amount of rain?', choices: ['With a rain gauge', 'With a weather vane'], answer: 'With a rain gauge' },
        { prompt: 'What is trade?', choices: ['The buying and selling of products', 'Growing plants'], answer: 'The buying and selling of products' },
        { prompt: 'Name the three states of water.', choices: ['Solid, liquid and gaseous', 'Hot, warm and cold'], answer: 'Solid, liquid and gaseous' },
        { prompt: 'There is thunder and lightning. What do we call this atmospheric phenomenon?', choices: ['A storm', 'A rainbow', 'A breeze'], answer: 'A storm' },
        { prompt: 'Name a job in nature.', choices: ['Farmer', 'Shop assistant', 'Bus driver'], answer: 'Farmer' },
      ],
    },
  ],
};

export default review;
