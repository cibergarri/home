// Social Science, unit 3, page 53: Language makers, Great jobs. Reading about forest rangers.
const greatJobs = {
  slug: 'great-jobs',
  title: 'Great jobs: forest rangers',
  heading: 'Read about forest rangers',
  type: 'quiz',
  instructions: 'As on page 53: read about forest rangers, then answer the questions.',
  reading: {
    title: 'Forest rangers',
    paragraphs: [
      'Forest rangers protect wildlife. They know the names of all the animals and plants.',
      'They plant new trees and they help to prevent forest fires. They also help tourists to enjoy nature and check that everybody obeys the rules in the forest.',
      'A forest ranger is many jobs in one!',
    ],
  },
  questions: [
    { prompt: 'What do forest rangers protect?', choices: ['Wildlife', 'Factories', 'Shops'], answer: 'Wildlife' },
    { prompt: 'What do they know?', choices: ['The names of all the animals and plants', 'The names of all the shops'], answer: 'The names of all the animals and plants' },
    { prompt: 'What do they plant?', choices: ['New trees', 'Lettuces'], answer: 'New trees' },
    { prompt: 'What do they help to prevent?', choices: ['Forest fires', 'Rain'], answer: 'Forest fires' },
    { prompt: 'Who do they help to enjoy nature?', choices: ['Tourists', 'Cows'], answer: 'Tourists' },
    { prompt: 'They check that everybody obeys…', choices: ['the rules in the forest', 'the teacher'], answer: 'the rules in the forest' },
    { prompt: 'A forest ranger is…', choices: ['many jobs in one', 'a job in a factory'], answer: 'many jobs in one' },
  ],
};

export default greatJobs;
