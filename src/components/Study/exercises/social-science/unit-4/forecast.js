// Social Science, unit 4, page 69: Language makers, Future predictions. Reading the weather
// forecast.
const forecast = {
  slug: 'forecast',
  title: 'The weather forecast',
  heading: 'Read the weather forecast',
  type: 'quiz',
  instructions: 'As on page 69: read the weather forecast, then answer the questions.',
  reading: {
    title: 'The weather forecast',
    paragraphs: [
      'Welcome to the weather forecast! Let’s see what the weather will be like tomorrow.',
      'In the north of Spain it will be rainy and cold. It will snow at the top of high mountains.',
      'In the centre, there will be some clouds and sunny intervals. Temperatures will be warm.',
      'In the south, the islas Baleares and the islas Canarias, it will be sunny and hot. Have a nice day!',
    ],
  },
  questions: [
    { prompt: 'What will the weather be like in the north?', choices: ['Rainy and cold', 'Sunny and hot'], answer: 'Rainy and cold' },
    { prompt: 'Where will it snow?', choices: ['At the top of high mountains', 'On the beach'], answer: 'At the top of high mountains' },
    { prompt: 'What will the weather be like in the centre?', choices: ['Some clouds and sunny intervals', 'Snowy'], answer: 'Some clouds and sunny intervals' },
    { prompt: 'Temperatures in the centre will be…', choices: ['warm', 'very cold'], answer: 'warm' },
    { prompt: 'Where will it be sunny and hot?', choices: ['In the south and the islands', 'In the north'], answer: 'In the south and the islands' },
    { prompt: 'Is the forecast about yesterday or tomorrow?', choices: ['Tomorrow', 'Yesterday'], answer: 'Tomorrow' },
  ],
};

export default forecast;
