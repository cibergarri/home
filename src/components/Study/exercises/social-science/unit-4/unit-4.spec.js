import { render, screen } from '@testing-library/react';

import { meaningOf } from '../../glossary';
import QuizGame from '../../../QuizGame';
import unit4 from '.';
import forecast from './forecast';

// Every Social Science unit 4 exercise, checked: each answer is one of its choices, each card has a
// column that exists, and the words of air and water have their Spanish.
const parts = unit4.flatMap(exercise => [exercise, ...(exercise.more ?? [])]);
const ofType = type => parts.filter(part => (part.type ?? 'label') === type);

describe('Social Science, unit 4', () => {
  it('has the right answer among the choices of every question, and no question twice', () => {
    ofType('quiz').forEach(({ questions }) => {
      questions.forEach(({ prompt, choices, answer }) => expect(`${prompt} → ${choices.includes(answer)}`).toBe(`${prompt} → true`));
      const prompts = questions.map(({ prompt }) => prompt);
      expect(new Set(prompts).size).toBe(prompts.length);
    });
  });

  it('sorts into columns that are there, and leaves no column empty', () => {
    ofType('sort').forEach(({ columns, cards }) => {
      const ids = columns.map(({ id }) => id);
      cards.forEach(card => card.columns.forEach(column => expect(ids).toContain(column)));
      ids.forEach(id => expect(cards.some(card => card.columns.includes(id))).toBe(true));
    });
  });

  it('has a gap in every sentence, and the stages in order', () => {
    ofType('gaps').forEach(({ sentences }) => sentences.forEach(sentence => expect(sentence).toMatch(/\[[^\]]+\]/)));
    expect(ofType('build').map(({ puzzles }) => puzzles[0].answer[0])).toEqual(['The Sun heats the water and it evaporates']);
  });

  it('explains the words of water, air and the weather in Spanish', () => {
    ['Solid', 'Liquid', 'Gaseous', 'Water vapour', 'Salt water', 'Fresh water', 'Drinking water', 'Groundwater', 'Water cycle',
      'Wind', 'Precipitation', 'Storm', 'Breeze', 'Hurricane', 'Rainbow', 'Thermometer', 'Rain gauge', 'Weather vane']
      .forEach(word => expect(`${word} → ${Boolean(meaningOf(word))}`).toBe(`${word} → true`));
  });

  it('shows the weather forecast above the questions', () => {
    window.speechSynthesis = { speak: jest.fn(), cancel: jest.fn(), getVoices: () => [] };
    render(<QuizGame exercise={forecast} />);
    expect(screen.getByRole('heading', { name: /The weather forecast/ })).toBeInTheDocument();
    expect(screen.getByText(/It will snow at the top/)).toBeInTheDocument();
    expect(screen.getByText('What will the weather be like in the north?')).toBeInTheDocument();
  });
});
