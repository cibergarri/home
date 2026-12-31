import { cleanup, screen } from '@testing-library/react';

import { renderWithProviders } from '@/test-utils';
import { Exercise, CardList } from '@/components/Study';
import StudyCornerPage from '@/app/study-corner/page';
import SubjectPage from '@/app/study-corner/[subject]/page';
import UnitPage from '@/app/study-corner/[subject]/[unit]/page';
import { generateStaticParams } from '@/app/study-corner/[subject]/[unit]/[exercise]/page';
import { findSubject, findUnit } from './subjects';
import { HIDDEN_UNITS } from './hidden';

const params = value => Promise.resolve(value);
const hrefs = () => screen.getAllByRole('link').map(link => link.getAttribute('href'));

describe("Julia's study pages", () => {
  it('lists the subjects', () => {
    renderWithProviders(<StudyCornerPage />);
    expect(screen.getByText('Social Science')).toBeInTheDocument();
    expect(screen.getByText('English')).toBeInTheDocument();
    expect(screen.getByText('Mates')).toBeInTheDocument();
    expect(hrefs()).toEqual(['/study-corner/social-science', '/study-corner/mates', '/study-corner/lengua', '/study-corner/naturales', '/study-corner/english']);
  });

  it('says so when there is nothing to list yet', () => {
    renderWithProviders(<CardList cards={[]} empty="No units here yet." />);
    expect(screen.getByText('No units here yet.')).toBeInTheDocument();
    expect(screen.queryByRole('link')).not.toBeInTheDocument();
  });

  it('lists the exercises of English unit 1', async () => {
    renderWithProviders(await UnitPage({ params: params({ subject: 'english', unit: 'unit-1' }) }));
    expect(hrefs()).toEqual([
      '/study-corner/english',
      ...['days-of-the-week', 'places-at-school', 'wheres', 'positions', 'rules-and-games', 'story-phrases', 'numbers', 'review']
        .map(slug => `/study-corner/english/unit-1/${slug}`),
    ]);
  });

  it('lists the units of a subject', async () => {
    renderWithProviders(await SubjectPage({ params: params({ subject: 'social-science' }) }));
    expect(screen.getByRole('heading', { name: 'Social Science' })).toBeInTheDocument();
    expect(screen.getByText('Unit 1')).toBeInTheDocument();
    expect(screen.getByText('Unit 2')).toBeInTheDocument();
    expect(screen.getAllByText('7 exercises')).toHaveLength(3); // units 1, 2 and 3
    expect(hrefs()).toContain('/study-corner/social-science/unit-1');
    expect(hrefs()).toContain('/study-corner/social-science/unit-2');
    expect(hrefs()).toContain('/study-corner/social-science/unit-3');
    expect(hrefs()).not.toContain('/study-corner/social-science/unit-4'); // hidden for now
  });

  it('lists the exercises of a unit, with a way back to the subject', async () => {
    renderWithProviders(await UnitPage({ params: params({ subject: 'social-science', unit: 'unit-1' }) }));
    expect(screen.getByRole('heading', { name: 'Unit 1' })).toBeInTheDocument();
    expect(hrefs()).toEqual([
      '/study-corner/social-science',
      '/study-corner/social-science/unit-1/landscape',
      '/study-corner/social-science/unit-1/coastal-landscape',
      '/study-corner/social-science/unit-1/mountain-landscapes',
      '/study-corner/social-science/unit-1/flat-landscape',
      '/study-corner/social-science/unit-1/rivers',
      '/study-corner/social-science/unit-1/find-directions',
      '/study-corner/social-science/unit-1/physical-and-human-features',
    ]);
  });

  it('generates a page for every exercise', () => {
    expect(generateStaticParams()).toEqual([
      { subject: 'social-science', unit: 'unit-1', exercise: 'landscape' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'coastal-landscape' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'mountain-landscapes' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'flat-landscape' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'rivers' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'find-directions' },
      { subject: 'social-science', unit: 'unit-1', exercise: 'physical-and-human-features' },
      ...['villages-and-cities', 'living-together', 'road-safety', 'local-council', 'street-map', 'review', 'diagrams']
        .map(exercise => ({ subject: 'social-science', unit: 'unit-2', exercise })),
      ...['jobs-in-nature', 'jobs-in-manufacturing', 'jobs-in-services', 'shops', 'great-jobs', 'review', 'diagrams']
        .map(exercise => ({ subject: 'social-science', unit: 'unit-3', exercise })),
      ...['water', 'water-in-nature', 'water-cycle', 'air', 'weather', 'forecast', 'take-action', 'review', 'diagrams']
        .map(exercise => ({ subject: 'social-science', unit: 'unit-4', exercise })),
      ...[
        ['bienvenida', ['empezamos', 'numeros', 'repaso']],
        ['tema-1', ['numeros-de-dos-cifras', 'comparar', 'aproximar', 'sumar', 'restar', 'problemas', 'tabla-cien', 'tablas', 'con-las-manos', 'repaso']],
        ['tema-2', ['centena', 'hasta-199', 'tres-cifras', 'sumar', 'restar', 'dieces', 'euros', 'barras', 'tabla-100-199', 'mensaje-secreto', 'con-las-manos', 'repaso']],
        ['tema-3', ['hasta-999', 'sumar', 'restar', 'restar-decenas', 'medir', 'lineas-poligonos', 'problemas', 'desafio', 'con-las-manos', 'repaso']],
        ['tema-4', ['recta', 'prueba-resta', 'desagrupar', 'recta-calculo', 'calendario', 'reloj', 'barras', 'desafio', 'con-las-manos', 'repaso']],
        ['tema-5', ['anterior-posterior', 'ordinales', 'sumar-reagrupando', 'restar-desagrupando', 'sumar-restar-9', 'litros', 'kilos', 'tablas-de-datos', 'problemas-de-litros', 'con-las-manos', 'repaso']],
        ['tema-6', ['aproximar', 'conmutativa', 'restar-desagrupando', 'restar-saltando', 'reloj-digital', 'circulo', 'graficos-de-barras', 'problemas-dos-pasos', 'con-las-manos', 'repaso']],
        ['tema-7', ['aproximar', 'asociativa', 'restar', 'restar-saltando', 'centimos', 'cuerpos', 'seguro-posible', 'barras-dinero', 'con-las-manos', 'repaso']],
        ['tema-8', ['pares-impares', 'sumandos-repetidos', 'multiplicacion', 'doble-mitad', 'longitud', 'izquierda-derecha', 'planos', 'problemas', 'con-las-manos', 'repaso']],
        ['tema-9', ['tres-cifras', 'sumar-restar', 'tabla-2', 'tablas-5-10', 'minutos-segundos', 'simetria', 'graficos', 'problemas-cambio', 'con-las-manos', 'repaso']],
      ].flatMap(([unit, exercises]) => exercises.map(exercise => ({ subject: 'mates', unit, exercise }))),
      ...[
        ['bienvenida', ['teo-regresa', 'empezamos']],
        ['tema-1', ['trolls', 'genero-numero', 'mayusculas', 'abecedario', 'receta', 'pareados', 'juegos']],
        ['tema-2', ['ciervo', 'adjetivos', 'silabas', 'sinonimos', 'nutrias', 'cancion']],
        ['tema-3', ['frutillas', 'demostrativos', 'ca-que', 'diminutivos', 'cartel', 'poesia', 'repaso']],
        ['tema-4', ['reloj', 'pronombres', 'za-ce', 'polisemicas', 'noticia', 'mitos', 'juegos', 'repaso']],
        ['tema-5', ['pantanos', 'verbos', 'gue-gui', 'familias', 'entrevista', 'teatro', 'aire', 'repaso']],
        ['tema-6', ['rueda-rocas', 'sujeto', 'ge-gi-je-ji', 'campos', 'tiempo', 'trabalenguas', 'resumen', 'repaso']],
        ['tema-7', ['niebla', 'oraciones', 'mp-mb-nv', 'frases-hechas', 'instrucciones', 'comic', 'esquema', 'repaso']],
        ['tema-8', ['festival', 'lenguas', 'r-fuerte', 'derivadas', 'dialogo', 'monstruo', 'bruja-mon', 'repaso']],
        ['tema-9', ['hechizo', 'oral-escrita', 'bl-br', 'compuestas', 'patines', 'adivinanzas', 'juegos', 'repaso']],
      ].flatMap(([unit, exercises]) => exercises.map(exercise => ({ subject: 'lengua', unit, exercise }))),
      { subject: 'naturales', unit: 'tema-1', exercise: 'etapas' },
      { subject: 'naturales', unit: 'tema-1', exercise: 'funciones' },
      { subject: 'naturales', unit: 'tema-1', exercise: 'movemos' },
      { subject: 'naturales', unit: 'tema-1', exercise: 'respirar' },
      { subject: 'naturales', unit: 'tema-1', exercise: 'alimentamos' },
      { subject: 'naturales', unit: 'tema-1', exercise: 'repaso' },
      ...['salud', 'habitos', 'alimentacion', 'accidentes', 'ejercicio-emociones', 'menu-saludable', 'repaso']
        .map(exercise => ({ subject: 'naturales', unit: 'tema-2', exercise })),
      ...['clasificamos', 'mamiferos-aves', 'peces-reptiles-anfibios', 'invertebrados', 'habitats', 'clave', 'cuidamos', 'repaso']
        .map(exercise => ({ subject: 'naturales', unit: 'tema-3', exercise })),
      ...[
        ['welcome', ['family', 'greetings', 'whos-that', 'story', 'review']],
        ['unit-1', ['days-of-the-week', 'places-at-school', 'wheres', 'positions', 'rules-and-games', 'story-phrases', 'numbers', 'review']],
        ['unit-2', ['rooms', 'theres-there-are', 'story', 'where-do-you-live', 'furniture', 'is-it-in', 'materials', 'review', 'diagrams']],
        ['unit-3', ['clothes', 'what-are-you-wearing', 'the-scarecrow', 'put-on-your-sweater', 'new-and-old', 'seasons', 'school-uniforms', 'review']],
        ['unit-4', ['hair', 'hes-got', 'a-new-star', 'im-brave', 'has-she-got', 'portraits', 'dressing-up', 'review']],
        ['unit-5', ['camp-activities', 'i-want-to', 'fun-at-camp', 'whose-turn', 'do-you-want-to', 'lets-move', 'countryside', 'unit-review']],
        ['unit-6', ['summer-places', 'in-summer', 'a-safari-adventure', 'wheres-the-funfair', 'by-car', 'moving-around', 'summer-activities', 'unit-review', 'review']],
        ['festivals', ['halloween', 'christmas', 'holi']],
        ['class-notes', ['verb-to-be', 'write-the-numbers']],
      ].flatMap(([unit, exercises]) => exercises.map(exercise => ({ subject: 'english', unit, exercise }))),
    ]);
  });

  it('links an exercise to its mind map, straight to its part of the Diagrams page', () => {
    renderWithProviders(<Exercise subject="social-science" unit="unit-2" exercise="villages-and-cities" />);
    expect(screen.getByRole('link', { name: /mind map: village or city/ })).toHaveAttribute('href', '/study-corner/social-science/unit-2/diagrams');
    cleanup();
    renderWithProviders(<Exercise subject="social-science" unit="unit-2" exercise="local-council" />);
    expect(screen.getByRole('link', { name: /mind map of the local council/ }))
      .toHaveAttribute('href', '/study-corner/social-science/unit-2/diagrams#the-local-council');
    cleanup();
    renderWithProviders(<Exercise subject="social-science" unit="unit-2" exercise="diagrams" />);
    expect(screen.getByRole('heading', { name: 'The local council' }).closest('section')).toHaveAttribute('id', 'the-local-council');
  });

  it('shows the further pictures of an exercise below the first, and counts all their words', async () => {
    renderWithProviders(<Exercise subject="social-science" unit="unit-1" exercise="mountain-landscapes" />);
    expect(screen.getByRole('heading', { name: 'Parts of a mountain' })).toBeInTheDocument();
    ['Mountain range', 'Peak', 'Slope', 'Foot'].forEach((word) => {
      expect(screen.getByRole('button', { name: word })).toBeInTheDocument();
    });
    expect(screen.getAllByRole('button', { name: 'Valley' })).toHaveLength(2);

    renderWithProviders(await UnitPage({ params: params({ subject: 'social-science', unit: 'unit-1' }) }));
    expect(screen.getByText('10 words')).toBeInTheDocument(); // Valley is in both parts
  });

  it('speaks Spanish on the pages of Mates', async () => {
    renderWithProviders(await SubjectPage({ params: params({ subject: 'mates' }) }));
    expect(screen.getByText('🔢 Asignatura')).toBeInTheDocument();
    expect(screen.getByText('Tema 1. ¡Qué bien estoy!')).toBeInTheDocument();
    expect(screen.getAllByText('10 ejercicios')).not.toHaveLength(0);
    renderWithProviders(await UnitPage({ params: params({ subject: 'mates', unit: 'tema-1' }) }));
    expect(screen.getAllByText('3 partes')).not.toHaveLength(0);
  });

  it('leaves the units in hidden.js out of the list, though their pages are there', async () => {
    Object.entries(HIDDEN_UNITS).forEach(([subject, units]) => {
      units.forEach(unit => expect(`${subject}/${findUnit(findSubject(subject), unit)?.hidden}`).toBe(`${subject}/true`));
    });
    expect(generateStaticParams()).toContainEqual({ subject: 'english', unit: 'unit-4', exercise: 'hair' });
    renderWithProviders(await SubjectPage({ params: params({ subject: 'english' }) }));
    expect(hrefs()).toContain('/study-corner/english/unit-3');
    expect(hrefs()).not.toContain('/study-corner/english/unit-4');
  });

  it('lists Mates and Lengua up to tema 4', async () => {
    renderWithProviders(await SubjectPage({ params: params({ subject: 'mates' }) }));
    expect(hrefs()).toContain('/study-corner/mates/tema-4');
    expect(hrefs()).not.toContain('/study-corner/mates/tema-5');
    cleanup();
    renderWithProviders(await SubjectPage({ params: params({ subject: 'lengua' }) }));
    expect(hrefs()).toContain('/study-corner/lengua/tema-4');
    expect(hrefs()).not.toContain('/study-corner/lengua/tema-5');
  });

  it('lists the hidden units too after ?all, and remembers it until ?all=0', async () => {
    window.history.replaceState(null, '', '/study-corner/english?all');
    renderWithProviders(await SubjectPage({ params: params({ subject: 'english' }) }));
    expect(await screen.findByRole('link', { name: /Unit 6/ })).toHaveAttribute('href', '/study-corner/english/unit-6');
    cleanup();

    window.history.replaceState(null, '', '/study-corner/social-science');
    renderWithProviders(await SubjectPage({ params: params({ subject: 'social-science' }) }));
    expect(await screen.findByRole('link', { name: /Unit 4/ })).toBeInTheDocument();
    cleanup();

    window.history.replaceState(null, '', '/study-corner/social-science?all=0');
    renderWithProviders(await SubjectPage({ params: params({ subject: 'social-science' }) }));
    expect(hrefs()).not.toContain('/study-corner/social-science/unit-4');
    window.history.replaceState(null, '', '/');
  });
});
