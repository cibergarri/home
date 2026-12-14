import {
  Sunny, SunnyIntervals, Rainy, Stormy, Snowy, Foggy,
} from '../../../drawings/Weather';

// Social Science, unit 4, pages 66–68: what is the weather like? The atmosphere, the atmospheric
// phenomena and the instruments that measure the weather. With exercise 1 of page 67 (what is the
// weather like?) and the weather symbols of the GEO lab.
const scene = Drawing => ({ width: 300, height: 200, Drawing });
const KEY = ['☀️ Sunny', '🌤️ Sunny intervals', '🌧️ Rainy', '⛈️ Stormy', '🌨️ Snowy', '🌫️ Foggy'];

const weather = {
  slug: 'weather',
  title: 'What is the weather like?',
  heading: 'Read the key',
  type: 'quiz',
  instructions: 'As on page 67: what is the weather like in each picture?',
  keepOrder: true,
  questions: [
    { prompt: 'What is the weather like here?', scene: scene(Sunny), choices: KEY, answer: '☀️ Sunny' },
    { prompt: 'And here?', scene: scene(Foggy), choices: KEY, answer: '🌫️ Foggy' },
    { prompt: 'What about this one?', scene: scene(Snowy), choices: KEY, answer: '🌨️ Snowy' },
    { prompt: 'What is it like with the umbrella?', scene: scene(Rainy), choices: KEY, answer: '🌧️ Rainy' },
    { prompt: 'There is a cloud in front of the Sun.', scene: scene(SunnyIntervals), choices: KEY, answer: '🌤️ Sunny intervals' },
    { prompt: 'There is lightning!', scene: scene(Stormy), choices: KEY, answer: '⛈️ Stormy' },
  ],
  more: [
    {
      title: 'Atmospheric phenomena',
      type: 'match',
      instructions: 'As on page 66: tap a word, then what it is.',
      columns: ['Phenomenon', 'What it is'],
      pairs: [
        { id: 'precipitation', en: 'Precipitation', es: 'Water that falls from the clouds: rain, hail or snow.' },
        { id: 'storm', en: 'Storm', es: 'There is thunder and lightning.' },
        { id: 'breeze', en: 'Breeze', es: 'A gentle wind.' },
        { id: 'hurricane', en: 'Hurricane', es: 'A very strong wind.' },
        { id: 'rainbow', en: 'Rainbow', es: 'It appears when there is Sun and rain at the same time.' },
      ],
    },
    {
      title: 'Weather instruments',
      type: 'match',
      instructions: 'As on page 66: tap an instrument, then what it does.',
      columns: ['Instrument', 'What it does'],
      pairs: [
        { id: 'thermometer', en: 'Thermometer', es: 'It measures air temperature.' },
        { id: 'rain-gauge', en: 'Rain gauge', es: 'It measures the amount of rain.' },
        { id: 'weather-vane', en: 'Weather vane', es: 'It shows the direction of the wind.' },
      ],
    },
    {
      title: 'The weather',
      type: 'quiz',
      instructions: 'Read and choose.',
      questions: [
        { prompt: 'The atmosphere is…', choices: ['a layer of gases that surrounds the Earth', 'a very big cloud'], answer: 'a layer of gases that surrounds the Earth' },
        { prompt: 'Weather is the state of the atmosphere…', choices: ['at a specific time and place', 'all year everywhere'], answer: 'at a specific time and place' },
        { prompt: 'Which one is precipitation?', choices: ['Hail', 'Wind', 'A rainbow'], answer: 'Hail' },
        { prompt: 'How do we measure the amount of rain?', choices: ['With a rain gauge', 'With a thermometer'], answer: 'With a rain gauge' },
        { prompt: 'What shows the direction of the wind?', choices: ['A weather vane', 'A rain gauge'], answer: 'A weather vane' },
        { prompt: 'When does a rainbow appear?', choices: ['When there is Sun and rain at the same time', 'At night'], answer: 'When there is Sun and rain at the same time' },
      ],
    },
  ],
};

export default weather;
