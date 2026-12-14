import { render, screen } from '@testing-library/react';

import { meaningOf } from '../../glossary';
import QuizGame from '../../../QuizGame';
import unit3 from '.';
import greatJobs from './great-jobs';

// Every Social Science unit 3 exercise, checked: each answer is one of its choices, each card has a
// column that exists, each join and match is whole, and the jobs have their Spanish.
const parts = unit3.flatMap(exercise => [exercise, ...(exercise.more ?? [])]);
const ofType = type => parts.filter(part => (part.type ?? 'label') === type);

describe('Social Science, unit 3', () => {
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

  it('joins every picture to a word that is there, and leaves no word alone', () => {
    ofType('join').forEach(({ left, right }) => {
      const ids = left.map(({ id }) => id);
      right.forEach(({ to }) => expect(ids).toContain(to));
      ids.forEach(id => expect(right.some(({ to }) => to === id)).toBe(true));
    });
  });

  it('has a gap in every sentence, and the stages in order', () => {
    ofType('gaps').forEach(({ sentences }) => sentences.forEach(sentence => expect(sentence).toMatch(/\[[^\]]+\]/)));
    expect(ofType('build').map(({ puzzles }) => puzzles[0].answer[0])).toEqual(['The olives are washed', 'Cut down the trees']);
  });

  it('explains the jobs and the shops in Spanish', () => {
    ['Crop farming', 'Livestock farming', 'Fishing', 'Mining', 'Craftworker', 'Factory worker', 'Teacher', 'Vet',
      'Shop assistant', 'Customer', 'Market', 'Shopping centre', 'Raw materials', 'Manufactured products', 'Jobs in services']
      .forEach(word => expect(`${word} → ${Boolean(meaningOf(word))}`).toBe(`${word} → true`));
  });

  it('shows the text about forest rangers above the questions', () => {
    window.speechSynthesis = { speak: jest.fn(), cancel: jest.fn(), getVoices: () => [] };
    render(<QuizGame exercise={greatJobs} />);
    expect(screen.getByRole('heading', { name: /Forest rangers/ })).toBeInTheDocument();
    expect(screen.getByText(/They plant new trees/)).toBeInTheDocument();
    expect(screen.getByText('What do forest rangers protect?')).toBeInTheDocument();
  });
});
