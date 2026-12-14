import { RULES } from '../drawings/LivingTogether';
import {
  SunnyIntervals, Rainy, Stormy, Snowy, Foggy, Windy, Rainbow,
} from '../drawings/Weather';

// What the Social Science words mean, in Spanish and in a few words, for Julia to look up, most with
// a real photo from Wikimedia Commons (see public/study-corner/photos/CREDITS.md) and some with a
// drawing (a component, drawn 300 × 200). Keyed by the English
// word, in lower case and in the singular unless it is only used in the plural.
export const GLOSSARY = {
  landscape: {
    es: 'paisaje',
    text: 'Todo lo que ves cuando miras un lugar.',
    photo: { src: '/study-corner/photos/landscape.jpg', credit: 'Basile Morin, CC BY-SA 4.0' },
  },
  'physical feature': {
    es: 'elemento natural',
    text: 'Lo que hace la naturaleza, sin ayuda de las personas.',
    photo: { src: '/study-corner/photos/physical-feature.jpg', credit: 'Isiwal, CC BY-SA 4.0' },
  },
  'human feature': {
    es: 'elemento humano',
    text: 'Lo que construyen las personas.',
    photo: { src: '/study-corner/photos/human-feature.jpg', credit: 'Basile Morin, CC BY-SA 4.0' },
  },
  mountain: {
    es: 'montaña',
    text: 'Tierra muy alta, con los lados empinados.',
    photo: { src: '/study-corner/photos/mountain.jpg', credit: 'kallerna, CC BY-SA 4.0' },
  },
  lake: {
    es: 'lago',
    text: 'Mucha agua quieta, con tierra alrededor.',
    photo: { src: '/study-corner/photos/lake.jpg', credit: 'Vyacheslav Argenberg, CC BY 4.0' },
  },
  river: {
    es: 'río',
    text: 'Agua que corre sin parar hasta el mar.',
    photo: { src: '/study-corner/photos/river.jpg', credit: 'Michal Klajban, CC BY-SA 4.0' },
  },
  tree: {
    es: 'árbol',
    text: 'Una planta alta, con tronco, ramas y hojas.',
    photo: { src: '/study-corner/photos/tree.jpg', credit: 'ZarlokX, CC BY-SA 4.0' },
  },
  houses: {
    es: 'casas',
    text: 'Edificios donde vive la gente.',
    photo: { src: '/study-corner/photos/houses.jpg', credit: 'Dietmar Rabich, CC BY-SA 4.0' },
  },
  bridge: {
    es: 'puente',
    text: 'Sirve para cruzar por encima de un río o una carretera.',
    photo: { src: '/study-corner/photos/bridge.jpg', credit: 'kallerna, CC BY-SA 4.0' },
  },
  village: {
    es: 'pueblo',
    text: 'Un lugar pequeño en el campo, con pocas casas.',
    photo: { src: '/study-corner/photos/village.jpg', credit: 'Diego Delso, CC BY-SA 3.0' },
  },
  'coastal landscape': {
    es: 'paisaje de costa',
    text: 'Un lugar junto al mar.',
    photo: { src: '/study-corner/photos/coastal-landscape.jpg', credit: 'Moahim, CC BY-SA 4.0' },
  },
  cape: {
    es: 'cabo',
    text: 'Una punta de tierra que se mete en el mar.',
    photo: { src: '/study-corner/photos/cape.jpg', credit: 'King of Hearts, CC BY-SA 4.0' },
  },
  beach: {
    es: 'playa',
    text: 'Arena o piedras junto al mar.',
    photo: { src: '/study-corner/photos/beach.jpg', credit: 'Marek Ślusarczyk, CC BY 3.0' },
  },
  bay: {
    es: 'bahía',
    text: 'Un trozo de mar que se mete en la tierra.',
    photo: { src: '/study-corner/photos/bay.jpg', credit: 'Jebulon, CC0' },
  },
  gulf: {
    es: 'golfo',
    text: 'Como una bahía, pero mucho más grande.',
    photo: { src: '/study-corner/photos/gulf.jpg', credit: 'Wolfgang Moroder, CC BY-SA 3.0' },
  },
  peninsula: {
    es: 'península',
    text: 'Tierra con agua por todos los lados menos por uno.',
    photo: { src: '/study-corner/photos/peninsula.jpg', credit: 'Деан Лазаревски, Aristeas, CC BY-SA 4.0' },
  },
  cliff: {
    es: 'acantilado',
    text: 'Una pared de roca muy alta junto al mar.',
    photo: { src: '/study-corner/photos/cliff.jpg', credit: 'Berthold Werner, CC BY-SA 4.0' },
  },
  island: {
    es: 'isla',
    text: 'Tierra con agua por todos los lados.',
    photo: { src: '/study-corner/photos/island.jpg', credit: 'Ximonic (Simo Räsänen), CC BY-SA 3.0' },
  },
  archipelago: {
    es: 'archipiélago',
    text: 'Un grupo de islas juntas.',
    photo: { src: '/study-corner/photos/archipelago.jpg', credit: 'Arild Vågen, CC BY-SA 3.0' },
  },
  'mountain landscape': {
    es: 'paisaje de montaña',
    text: 'Un lugar con montañas, valles y ríos.',
    photo: { src: '/study-corner/photos/mountain-landscape.jpg', credit: 'böhringer friedrich, CC BY-SA 2.5' },
  },
  'mountain range': {
    es: 'cordillera',
    text: 'Muchas montañas juntas, en fila.',
    photo: { src: '/study-corner/photos/mountain-range.jpg', credit: 'Michal Klajban, CC BY-SA 4.0' },
  },
  valley: {
    es: 'valle',
    text: 'La tierra baja entre dos montañas.',
    photo: { src: '/study-corner/photos/valley.jpg', credit: 'KennyOMG, CC BY-SA 3.0' },
  },
  'small village': {
    es: 'aldea',
    text: 'Un pueblo muy pequeño.',
    photo: { src: '/study-corner/photos/small-village.jpg', credit: 'Sumit Surai, CC BY-SA 4.0' },
  },
  'narrow road': {
    es: 'carretera estrecha',
    text: 'Una carretera poco ancha.',
    photo: { src: '/study-corner/photos/narrow-road.jpg', credit: 'Dietmar Rabich, CC BY-SA 4.0' },
  },
  tunnel: {
    es: 'túnel',
    text: 'Un camino por dentro de una montaña.',
    photo: { src: '/study-corner/photos/tunnel.jpg', credit: 'Lucasbosch, CC BY-SA 4.0' },
  },
  'parts of a mountain': { es: 'partes de una montaña', text: 'La cima, la ladera y el pie.' },
  peak: {
    es: 'cima',
    text: 'La parte más alta de la montaña.',
    photo: { src: '/study-corner/photos/peak.jpg', credit: 'Vyacheslav Argenberg, CC BY 4.0' },
  },
  slope: {
    es: 'ladera',
    text: 'El lado inclinado de la montaña.',
    photo: { src: '/study-corner/photos/slope.jpg', credit: 'Gideon Pisanty, CC BY 3.0' },
  },
  foot: {
    es: 'pie',
    text: 'La parte de abajo de la montaña.',
    photo: { src: '/study-corner/photos/foot.jpg', credit: 'böhringer friedrich, CC BY-SA 2.5' },
  },
  'flat landscape': {
    es: 'paisaje llano',
    text: 'Un lugar con la tierra plana, casi sin montañas.',
    photo: { src: '/study-corner/photos/flat-landscape.jpg', credit: 'H. Zell, CC BY-SA 3.0' },
  },
  hill: {
    es: 'colina',
    text: 'Una montaña pequeña y redondeada.',
    photo: { src: '/study-corner/photos/hill.jpg', credit: 'Michal Klajban, CC BY-SA 4.0' },
  },
  plateau: {
    es: 'meseta',
    text: 'Tierra plana, pero en lo alto.',
    photo: { src: '/study-corner/photos/plateau.jpg', credit: 'Ney Teixeira de Freitas Guimarães Filho, CC BY-SA 4.0' },
  },
  plain: {
    es: 'llanura',
    text: 'Tierra plana y baja.',
    photo: { src: '/study-corner/photos/plain.jpg', credit: 'Jacek Halicki, CC BY-SA 4.0' },
  },
  city: {
    es: 'ciudad',
    text: 'Un lugar muy grande, con muchísimas casas y gente.',
    photo: { src: '/study-corner/photos/city.jpg', credit: 'King of Hearts, CC BY-SA 3.0' },
  },
  town: {
    es: 'pueblo grande',
    text: 'Más grande que un pueblo y más pequeño que una ciudad.',
    photo: { src: '/study-corner/photos/town.jpg', credit: 'Jörg Braukmann, CC BY-SA 4.0' },
  },
  farmland: {
    es: 'tierras de cultivo',
    text: 'Campos donde se siembran plantas para comer.',
    photo: { src: '/study-corner/photos/farmland.jpg', credit: 'Daniel Schwen, CC BY-SA 2.5' },
  },
  motorway: {
    es: 'autopista',
    text: 'Una carretera muy ancha, para ir rápido en coche.',
    photo: { src: '/study-corner/photos/motorway.jpg', credit: 'Pudelek, CC BY-SA 4.0' },
  },
  'parts of a river': { es: 'partes de un río', text: 'Desde donde nace hasta donde llega al mar.' },
  source: {
    es: 'nacimiento',
    text: 'El sitio donde empieza el río.',
    photo: { src: '/study-corner/photos/source.jpg', credit: 'Neptuul, CC BY-SA 4.0' },
  },
  'upper course': {
    es: 'curso alto',
    text: 'El principio del río, en la montaña. Corre deprisa.',
    photo: { src: '/study-corner/photos/upper-course.jpg', credit: 'Dominicus Johannes Bergsma, CC BY-SA 4.0' },
  },
  'middle course': {
    es: 'curso medio',
    text: 'El río cruza la llanura, más despacio.',
    photo: { src: '/study-corner/photos/middle-course.jpg', credit: 'Walter Siegmund, CC BY-SA 3.0' },
  },
  'lower course': {
    es: 'curso bajo',
    text: 'El final del río, cerca del mar. Va muy despacio.',
    photo: { src: '/study-corner/photos/lower-course.jpg', credit: 'MB-one, CC BY-SA 4.0' },
  },
  tributary: {
    es: 'afluente',
    text: 'Un río pequeño que se junta con otro más grande.',
    photo: { src: '/study-corner/photos/tributary.jpg', credit: 'Syrio, CC BY-SA 4.0' },
  },
  mouth: {
    es: 'desembocadura',
    text: 'El sitio donde el río llega al mar.',
    photo: { src: '/study-corner/photos/mouth.jpg', credit: 'Bidgee, CC BY 3.0' },
  },
  neighbourhood: {
    es: 'barrio',
    text: 'Una parte de una ciudad o de un pueblo, con sus calles y sus vecinos.',
    photo: { src: '/study-corner/photos/neighbourhood.jpg', credit: 'Camerano Viejo, CC BY-SA 4.0' },
  },
  'pedestrian crossing': {
    es: 'paso de peatones',
    text: 'Las rayas blancas en la calle por donde cruzamos.',
    photo: { src: '/study-corner/photos/pedestrian-crossing.jpg', credit: 'Ximonic (Simo Räsänen), CC BY-SA 4.0' },
  },
  pavement: {
    es: 'acera',
    text: 'El camino al lado de la calle por donde andamos.',
    photo: { src: '/study-corner/photos/pavement.jpg', credit: 'Richard Sutcliffe, CC BY-SA 2.0' },
  },
  road: {
    es: 'calzada',
    text: 'Por donde van los coches, los autobuses y los camiones.',
    photo: { src: '/study-corner/photos/road.jpg', credit: 'Krzysztof Golik, CC BY-SA 4.0' },
  },
  'road sign': {
    es: 'señal de tráfico',
    text: 'Un dibujo en un poste que dice qué hay que hacer.',
    photo: { src: '/study-corner/photos/road-sign.jpg', credit: 'CEphoto, Uwe Aranas, CC BY-SA 3.0' },
  },
  'traffic lights': {
    es: 'semáforo',
    text: 'Luces roja, ámbar y verde que dicen cuándo parar y cuándo pasar.',
    photo: { src: '/study-corner/photos/traffic-lights.jpg', credit: 'LBM1948, CC BY-SA 4.0' },
  },
  'cycle lane': {
    es: 'carril bici',
    text: 'Una parte de la calle solo para las bicis.',
    photo: { src: '/study-corner/photos/cycle-lane.jpg', credit: 'Pacopac, CC BY-SA 4.0' },
  },
  hospital: {
    es: 'hospital',
    text: 'Donde los médicos curan a las personas enfermas.',
    photo: { src: '/study-corner/photos/hospital.jpg', credit: 'Xnatedawgx, CC BY-SA 4.0' },
  },
  museum: {
    es: 'museo',
    text: 'Un edificio donde se ven cosas antiguas e interesantes.',
    photo: { src: '/study-corner/photos/museum.jpg', credit: 'Oilisab, CC BY-SA 4.0' },
  },
  school: {
    es: 'colegio',
    text: 'Donde los niños van a aprender.',
    photo: { src: '/study-corner/photos/school.jpg', credit: 'Henri97, CC0' },
  },
  park: {
    es: 'parque',
    text: 'Un sitio verde con césped y árboles para jugar y pasear.',
    photo: { src: '/study-corner/photos/park.jpg', credit: 'Iago Pillado, CC BY-SA 2.5 es' },
  },
  supermarket: {
    es: 'supermercado',
    text: 'Una tienda grande donde compramos comida y otras cosas.',
    photo: { src: '/study-corner/photos/supermarket.jpg', credit: 'Wilfredor, CC BY-SA 4.0' },
  },
  square: {
    es: 'plaza',
    text: 'Un espacio abierto en el pueblo o la ciudad, con bancos y a veces una fuente.',
    photo: { src: '/study-corner/photos/square.jpg', credit: 'Martin Falbisoner, CC BY-SA 4.0' },
  },
  'town hall': {
    es: 'ayuntamiento',
    text: 'El edificio donde trabajan el alcalde y los concejales.',
    photo: { src: '/study-corner/photos/town-hall.jpg', credit: 'Zarateman, CC0' },
  },
  library: {
    es: 'biblioteca',
    text: 'Un sitio con muchos libros para leer y llevártelos prestados.',
    photo: { src: '/study-corner/photos/library.jpg', credit: 'Bibliotecapublicadeburgos, CC BY-SA 3.0' },
  },
  'parks and gardens': {
    es: 'parques y jardines',
    text: 'Sitios verdes del pueblo o la ciudad para jugar y pasear.',
    photo: { src: '/study-corner/photos/park.jpg', credit: 'Iago Pillado, CC BY-SA 2.5 es' },
  },
  police: {
    es: 'policía',
    text: 'Cuida de que todos estemos seguros.',
    photo: { src: '/study-corner/photos/police.jpg', credit: 'Torres05, CC BY-SA 4.0' },
  },
  'police and traffic': {
    es: 'policía y tráfico',
    text: 'La policía local cuida de que estemos seguros y ordena el tráfico.',
    photo: { src: '/study-corner/photos/police.jpg', credit: 'Torres05, CC BY-SA 4.0' },
  },
  'public transport': {
    es: 'transporte público',
    text: 'Autobuses y otros transportes que todos podemos usar.',
    photo: { src: '/study-corner/photos/public-transport.jpg', credit: 'Eltitomac, CC0' },
  },
  'rubbish collection': {
    es: 'recogida de basuras',
    text: 'Los camiones que vacían los contenedores y se llevan la basura.',
    photo: { src: '/study-corner/photos/rubbish-collection.jpg', credit: 'Zarateman, CC0' },
  },
  'cultural events': {
    es: 'actividades culturales',
    text: 'Conciertos, teatro y fiestas para todos.',
    photo: { src: '/study-corner/photos/cultural-events.jpg', credit: 'Jesús Serna, CC BY-SA 2.5' },
  },
  municipality: {
    es: 'municipio',
    text: 'Uno o varios pueblos y el campo de alrededor. Burgos es nuestro municipio.',
    photo: { src: '/study-corner/photos/municipality.jpg', credit: 'LBM1948, CC BY-SA 4.0' },
  },
  'local council': {
    es: 'ayuntamiento',
    text: 'Las personas que gobiernan el municipio: el alcalde o la alcaldesa y los concejales.',
    photo: { src: '/study-corner/photos/local-council.jpg', credit: 'Diario de Madrid, CC BY 4.0' },
  },
  mayor: {
    es: 'alcalde o alcaldesa',
    text: 'La persona que dirige el ayuntamiento. En Burgos es la alcaldesa, Cristina Ayala.',
    photo: { src: '/study-corner/photos/mayor.jpg', credit: 'Marinabailen, CC BY-SA 4.0' },
  },
  councillor: {
    es: 'concejal o concejala',
    text: 'Las personas que ayudan al alcalde.',
    photo: { src: '/study-corner/photos/councillor.jpg', credit: 'Diario de Madrid, CC BY 4.0' },
  },
  'local services': {
    es: 'servicios municipales',
    text: 'Lo que el ayuntamiento organiza para todos: bibliotecas, parques, autobuses, las bicis de Bicibur…',
    photo: { src: '/study-corner/photos/local-services.jpg', credit: 'Jardoz, CC BY-SA 3.0' },
  },
  // Rules for living together: a drawing instead of a photo (see ../drawings/LivingTogether).
  'use the bins and keep the streets clean': {
    es: 'usar las papeleras y mantener limpias las calles',
    text: 'Tiramos los papeles a la papelera.',
    drawing: RULES.bins,
  },
  'separate your rubbish into different containers': {
    es: 'separar la basura en distintos contenedores',
    text: 'Amarillo: plásticos y latas. Azul: papel y cartón. Verde: vidrio.',
    drawing: RULES.separate,
  },
  'walk your dog on a lead': {
    es: 'pasear al perro con correa',
    text: 'El perro va atado con la correa.',
    drawing: RULES.lead,
  },
  'clean up after your dog': {
    es: 'recoger lo que ensucia tu perro',
    text: 'Recogemos la caca del perro con una bolsa.',
    drawing: RULES.cleanUp,
  },
  'look after the things we share': {
    es: 'cuidar las cosas que compartimos',
    text: 'Los columpios, los bancos y las fuentes son de todos.',
    drawing: RULES.lookAfter,
  },
  'offer your seat to people who need it': {
    es: 'ceder tu asiento a quien lo necesita',
    text: 'Dejamos el asiento a una persona mayor.',
    drawing: RULES.seat,
  },
  'drop litter on the street': {
    es: 'tirar basura a la calle',
    text: 'Tirar papeles y latas al suelo.',
    drawing: RULES.litter,
  },
  'paint on the walls': {
    es: 'pintar en las paredes',
    text: 'Hacer pintadas en las paredes.',
    drawing: RULES.walls,
  },
  'shout and disturb other people at night': {
    es: 'gritar y molestar a los demás por la noche',
    text: 'Hacer ruido cuando los vecinos duermen.',
    drawing: RULES.shout,
  },
  'break the swings in the park': {
    es: 'romper los columpios del parque',
    text: 'Estropear los columpios que usamos todos.',
    drawing: RULES.break,
  },
  'cardinal points': { es: 'puntos cardinales', text: 'Norte, sur, este y oeste. Nos ayudan a orientarnos.' },
  north: { es: 'norte', text: 'Hacia arriba en el mapa.' },
  south: { es: 'sur', text: 'Hacia abajo en el mapa.' },
  east: { es: 'este', text: 'A la derecha en el mapa. Por ahí sale el sol.' },
  west: { es: 'oeste', text: 'A la izquierda en el mapa. Por ahí se pone el sol.' },
  // Unit 3: jobs, and the shops.
  'raw material': {
    es: 'materia prima',
    text: 'Lo que sacamos de la naturaleza para hacer otras cosas: la madera, la lana, el algodón…',
    photo: { src: '/study-corner/photos/raw-material.jpg', credit: 'Alan Hughes, CC BY-SA 2.0' },
  },
  'jobs in nature': {
    es: 'trabajos en la naturaleza',
    text: 'Los que sacan alimentos y materias primas de la naturaleza.',
    photo: { src: '/study-corner/photos/jobs-in-nature.jpg', credit: 'Challiyan, CC BY 3.0' },
  },
  'crop farming': {
    es: 'agricultura',
    text: 'Cultivar plantas para comer, flores, algodón…',
    photo: { src: '/study-corner/photos/crop-farming.jpg', credit: 'Nick Pitsas (CSIRO), CC BY 3.0' },
  },
  'livestock farming': {
    es: 'ganadería',
    text: 'Criar animales, como vacas, cerdos, gallinas y ovejas.',
    photo: { src: '/study-corner/photos/livestock-farming.jpg', credit: 'A-wiki-guest-user, CC BY-SA 4.0' },
  },
  fishing: {
    es: 'pesca',
    text: 'Sacar peces y marisco del mar o de los ríos.',
    photo: { src: '/study-corner/photos/fishing.jpg', credit: 'Wilfredor, CC0' },
  },
  mining: {
    es: 'minería',
    text: 'Sacar rocas y minerales de la tierra, como el carbón y el granito.',
    photo: { src: '/study-corner/photos/mining.jpg', credit: 'AnonymousEditor95, CC BY 4.0' },
  },
  farmer: {
    es: 'agricultor · ganadero',
    text: 'Cultiva plantas o cría animales.',
    photo: { src: '/study-corner/photos/farmer.jpg', credit: 'Jakub Hałun, CC BY-SA 4.0' },
  },
  fisherman: {
    es: 'pescador',
    text: 'Trabaja pescando en el mar.',
    photo: { src: '/study-corner/photos/fisherman.jpg', credit: 'Jakub Hałun, CC BY-SA 4.0' },
  },
  miner: {
    es: 'minero',
    text: 'Saca rocas y minerales de la tierra.',
    photo: { src: '/study-corner/photos/miner.jpg', credit: 'Biswarup Ganguly, CC BY 3.0' },
  },
  'jobs in manufacturing': {
    es: 'trabajos en la industria',
    text: 'Los que transforman las materias primas en productos nuevos.',
    photo: { src: '/study-corner/photos/jobs-in-manufacturing.jpg', credit: 'Steve Jurvetson, CC BY 2.0' },
  },
  'manufactured product': {
    es: 'producto elaborado',
    text: 'Algo hecho a partir de materias primas: una camiseta, un queso…',
    photo: { src: '/study-corner/photos/manufactured-product.jpg', credit: 'SIAU 387 Wsoamllpai, CC BY-SA 4.0' },
  },
  workshop: {
    es: 'taller',
    text: 'Un sitio pequeño donde se hacen cosas a mano.',
    photo: { src: '/study-corner/photos/workshop.jpg', credit: 'Christoph Braun, CC0' },
  },
  factory: {
    es: 'fábrica',
    text: 'Un sitio grande, con máquinas, donde trabaja mucha gente.',
    photo: { src: '/study-corner/photos/factory.jpg', credit: 'Christian A. Schröder, CC BY-SA 4.0' },
  },
  craftworker: {
    es: 'artesano · artesana',
    text: 'Hace las cosas con sus manos, enteras, de principio a fin.',
    photo: { src: '/study-corner/photos/craftworker.jpg', credit: 'TsadickMelehoff, CC BY-SA 4.0' },
  },
  'factory worker': {
    es: 'obrero · obrera',
    text: 'Trabaja en una fábrica y hace una sola tarea.',
    photo: { src: '/study-corner/photos/factory-worker.jpg', credit: 'Amarjit Chandan, CC BY 4.0' },
  },
  potter: {
    es: 'alfarero · alfarera',
    text: 'Hace vasijas y platos de barro.',
    photo: { src: '/study-corner/photos/potter.jpg', credit: 'Adelbayoumi, CC BY-SA 4.0' },
  },
  'jobs in services': {
    es: 'trabajos en los servicios',
    text: 'Los que ayudan o atienden a otras personas.',
    photo: { src: '/study-corner/photos/jobs-in-services.jpg', credit: 'Tomwsulcer, CC0' },
  },
  health: {
    es: 'salud, sanidad',
    text: 'Los que nos cuidan cuando estamos enfermos: médicos, enfermeros…',
    photo: { src: '/study-corner/photos/hospital.jpg', credit: 'Xnatedawgx, CC BY-SA 4.0' },
  },
  education: {
    es: 'educación',
    text: 'Los que enseñan: maestros y profesores.',
    photo: { src: '/study-corner/photos/school.jpg', credit: 'Henri97, CC0' },
  },
  transport: {
    es: 'transporte',
    text: 'Los que llevan a personas y cosas de un sitio a otro.',
    photo: { src: '/study-corner/photos/public-transport.jpg', credit: 'Eltitomac, CC0' },
  },
  tourism: {
    es: 'turismo',
    text: 'Los que atienden a las personas que viajan para conocer sitios.',
    photo: { src: '/study-corner/photos/tourism.jpg', credit: 'Juanedc, CC BY 2.0' },
  },
  doctor: {
    es: 'médico · médica',
    text: 'Nos cura cuando estamos enfermos.',
    photo: { src: '/study-corner/photos/doctor.jpg', credit: 'Shixart1985, CC BY 2.0' },
  },
  dentist: {
    es: 'dentista',
    text: 'Cuida nuestros dientes.',
    photo: { src: '/study-corner/photos/dentist.jpg', credit: 'UCLA School of Dentistry, CC BY 3.0' },
  },
  vet: {
    es: 'veterinario · veterinaria',
    text: 'Cura a los animales.',
    photo: { src: '/study-corner/photos/vet.jpg', credit: 'Nenad Stojkovic, CC BY 2.0' },
  },
  firefighter: {
    es: 'bombero · bombera',
    text: 'Apaga incendios y rescata a personas.',
    photo: { src: '/study-corner/photos/firefighter.jpg', credit: 'Roland Dobbins, CC BY 2.0' },
  },
  teacher: {
    es: 'maestro · maestra',
    text: 'Enseña a los alumnos en el colegio.',
    photo: { src: '/study-corner/photos/teacher.jpg', credit: 'Tamandani-Lungu, CC BY-SA 4.0' },
  },
  'bus driver': {
    es: 'conductor de autobús',
    text: 'Conduce el autobús.',
    photo: { src: '/study-corner/photos/bus-driver.jpg', credit: 'Rasheedhrasheed, CC BY-SA 4.0' },
  },
  'taxi driver': {
    es: 'taxista',
    text: 'Conduce un taxi.',
    photo: { src: '/study-corner/photos/taxi-driver.jpg', credit: 'Kenyh, CC BY-SA 3.0' },
  },
  'police officer': {
    es: 'policía',
    text: 'Cuida de que todos cumplamos las normas.',
    photo: { src: '/study-corner/photos/police.jpg', credit: 'Torres05, CC BY-SA 4.0' },
  },
  'tourist guide': {
    es: 'guía turístico',
    text: 'Explica los monumentos de una ciudad a los turistas.',
    photo: { src: '/study-corner/photos/tourist-guide.jpg', credit: 'Anthony O\'Neil, CC BY-SA 2.0' },
  },
  'forest ranger': {
    es: 'agente forestal',
    text: 'Cuida el bosque, sus animales y sus plantas.',
    photo: { src: '/study-corner/photos/forest-ranger.jpg', credit: 'Library of Congress Life, CC0' },
  },
  trade: {
    es: 'comercio',
    text: 'Comprar y vender productos.',
    photo: { src: '/study-corner/photos/trade.jpg', credit: 'Timothy A. Gonsalves, CC BY-SA 4.0' },
  },
  'shop assistant': {
    es: 'dependiente · dependienta',
    text: 'La persona que vende en una tienda.',
    photo: { src: '/study-corner/photos/shop-assistant.jpg', credit: 'Tessa Bury, CC BY 4.0' },
  },
  consumer: {
    es: 'consumidor · consumidora',
    text: 'La persona que compra productos.',
    photo: { src: '/study-corner/photos/consumer.jpg', credit: 'RG72, CC BY-SA 4.0' },
  },
  customer: {
    es: 'cliente · clienta',
    text: 'La persona que compra en una tienda.',
    photo: { src: '/study-corner/photos/customer.jpg', credit: 'Zerohund, CC BY 2.5' },
  },
  'e-commerce': {
    es: 'comercio electrónico',
    text: 'Comprar por internet.',
    photo: { src: '/study-corner/photos/e-commerce.jpg', credit: 'Shixart1985, CC BY 2.0' },
  },
  market: {
    es: 'mercado',
    text: 'Muchos puestos juntos que venden cosas distintas.',
    photo: { src: '/study-corner/photos/market.jpg', credit: 'Diego Delso, CC BY-SA 3.0' },
  },
  'shopping centre': {
    es: 'centro comercial',
    text: 'Un edificio muy grande con muchas tiendas.',
    photo: { src: '/study-corner/photos/shopping-centre.jpg', credit: 'Anneli Salo, CC BY-SA 4.0' },
  },
  // Unit 4: water, air and the weather.
  solid: {
    es: 'sólido',
    text: 'Tiene una forma fija, como el hielo.',
    photo: { src: '/study-corner/photos/solid.jpg', credit: 'Darren Hester, CC BY-SA 2.5' },
  },
  liquid: {
    es: 'líquido',
    text: 'No tiene forma fija: toma la forma de lo que lo contiene, como el agua.',
    photo: { src: '/study-corner/photos/liquid.jpg', credit: 'Shixart1985, CC BY 2.0' },
  },
  gaseous: {
    es: 'gaseoso',
    text: 'Como el vapor de agua: no lo vemos bien y se escapa por el aire.',
    photo: { src: '/study-corner/photos/gaseous.jpg', credit: 'PedanticNarrativeController, CC0' },
  },
  ice: {
    es: 'hielo',
    text: 'Agua sólida. El agua se convierte en hielo con el frío.',
    photo: { src: '/study-corner/photos/ice.jpg', credit: 'Matthew.kowal, CC BY-SA 4.0' },
  },
  'water vapour': {
    es: 'vapor de agua',
    text: 'Agua en estado gaseoso. El agua se convierte en vapor con el calor.',
    photo: { src: '/study-corner/photos/water-vapour.jpg', credit: 'Brocken Inaglory, CC BY-SA 3.0' },
  },
  sea: {
    es: 'mar',
    text: 'Mucha agua salada. Muchos seres vivos viven en él.',
    photo: { src: '/study-corner/photos/sea.jpg', credit: 'Jakub Hałun, CC BY 4.0' },
  },
  ocean: {
    es: 'océano',
    text: 'Un mar enorme, de agua salada.',
    photo: { src: '/study-corner/photos/ocean.jpg', credit: 'Michael Gaylard, CC BY 2.0' },
  },
  'salt water': {
    es: 'agua salada',
    text: 'El agua de los mares y océanos. No se puede beber.',
    photo: { src: '/study-corner/photos/salt-water.jpg', credit: 'Bellina 09, CC BY-SA 4.0' },
  },
  'fresh water': {
    es: 'agua dulce',
    text: 'Agua con poca sal, la de los ríos, los lagos y bajo la tierra.',
    photo: { src: '/study-corner/photos/lake.jpg', credit: 'Vyacheslav Argenberg, CC BY 4.0' },
  },
  'drinking water': {
    es: 'agua potable',
    text: 'Agua dulce y limpia, que podemos beber.',
    photo: { src: '/study-corner/photos/drinking-water.jpg', credit: 'Shixart1985, CC BY 2.0' },
  },
  groundwater: {
    es: 'agua subterránea',
    text: 'El agua que hay debajo de la tierra.',
    photo: { src: '/study-corner/photos/groundwater.jpg', credit: 'Bernard Gagnon, CC0' },
  },
  pole: {
    es: 'polo',
    text: 'Los lugares más fríos de la Tierra, cubiertos de hielo.',
    photo: { src: '/study-corner/photos/pole.jpg', credit: 'Jason Auch, CC BY 2.0' },
  },
  'water cycle': {
    es: 'ciclo del agua',
    text: 'El agua cambia de estado y se mueve: se evapora, forma nubes, llueve y vuelve al mar.',
    photo: { src: '/study-corner/photos/water-cycle.jpg', credit: 'Maoileann, CC BY-SA 4.0' },
  },
  atmosphere: {
    es: 'atmósfera',
    text: 'La capa de gases que rodea la Tierra.',
    photo: { src: '/study-corner/photos/atmosphere.jpg', credit: 'Alexander Gerst, CC BY-SA 2.0' },
  },
  wind: { es: 'viento', text: 'Aire en movimiento.', drawing: Windy },
  weather: { es: 'el tiempo', text: 'Cómo está la atmósfera en un sitio y un momento: si hace sol, llueve…', drawing: SunnyIntervals },
  precipitation: {
    es: 'precipitación',
    text: 'El agua que cae de las nubes: lluvia, granizo o nieve.',
    photo: { src: '/study-corner/photos/precipitation.jpg', credit: 'Shixart1985, CC BY 2.0' },
  },
  rain: { es: 'lluvia', text: 'Gotas de agua que caen de las nubes.', drawing: Rainy },
  hail: {
    es: 'granizo',
    text: 'Bolitas de hielo que caen de las nubes.',
    photo: { src: '/study-corner/photos/hail.jpg', credit: 'Karel Štípek, CC0' },
  },
  snow: { es: 'nieve', text: 'Copos de hielo blancos que caen de las nubes.', drawing: Snowy },
  fog: { es: 'niebla', text: 'Una nube muy baja que no deja ver bien.', drawing: Foggy },
  storm: { es: 'tormenta', text: 'Lluvia con truenos y relámpagos.', drawing: Stormy },
  breeze: { es: 'brisa', text: 'Un viento suave.', drawing: Windy },
  hurricane: {
    es: 'huracán',
    text: 'Un viento muy, muy fuerte.',
    photo: { src: '/study-corner/photos/hurricane.jpg', credit: 'NASA Goddard Space Flight Center, CC BY 2.0' },
  },
  rainbow: { es: 'arcoíris', text: 'Sale cuando hay sol y lluvia a la vez.', drawing: Rainbow },
  thermometer: {
    es: 'termómetro',
    text: 'Mide la temperatura del aire.',
    photo: { src: '/study-corner/photos/thermometer.jpg', credit: 'Levin Holtkamp, CC BY-SA 4.0' },
  },
  'rain gauge': {
    es: 'pluviómetro',
    text: 'Mide cuánta lluvia cae.',
    photo: { src: '/study-corner/photos/rain-gauge.jpg', credit: 'katorisi, CC BY 2.5' },
  },
  'weather vane': {
    es: 'veleta',
    text: 'Señala de dónde sopla el viento.',
    photo: { src: '/study-corner/photos/weather-vane.jpg', credit: 'Bill Nicholls, CC BY-SA 2.0' },
  },
  pollution: {
    es: 'contaminación',
    text: 'Lo que ensucia el aire, el agua y la tierra.',
    photo: { src: '/study-corner/photos/pollution.jpg', credit: 'Vasily Iakovlev, CC BY 4.0' },
  },
  recycle: {
    es: 'reciclar',
    text: 'Separar la basura para hacer cosas nuevas con ella.',
    photo: { src: '/study-corner/photos/recycle.jpg', credit: 'Acediscovery, CC BY 4.0' },
  },
};

// What a word means, looked up as "Physical features (natural)", "Mountain landscapes" or "A river"
// are: in lower case, without what is in brackets, and in the singular if need be ("Libraries" is
// "library").
export const meaningOf = (term) => {
  const key = term.toLowerCase().replace(/\(.*\)/, '').replace(/^an? /, '').trim();
  return GLOSSARY[key] ?? GLOSSARY[key.replace(/ies$/, 'y')] ?? GLOSSARY[key.replace(/s$/, '')];
};
