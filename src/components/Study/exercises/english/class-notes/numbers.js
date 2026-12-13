// English, class notes: writing the numbers from 1 to 20 in words, the whole word at once and
// checked at the end, by hand or with the keyboard. No clues: no first letter, nothing to hear.
const WORDS = [
  'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve',
  'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen', 'twenty',
];

const writeNumbers = {
  slug: 'write-the-numbers',
  title: 'Write the numbers',
  heading: 'Write the numbers: 1 to 20',
  type: 'word',
  write: true,
  clues: false,
  instructions: 'Write the whole number in English, with the letters apart, and tap ✓. Or type it with the keyboard.',
  questions: WORDS.map((word, i) => ({ prompt: String(i + 1), answers: [word] })),
};

export default writeNumbers;
