import type { Dictionary } from 'pliego'

/** Textos de Estratos en inglés (los mismos datos que en español; fuentes en FUENTES.md). */
export const en: Dictionary = {
  _: {
    title: 'Strata',
    subtitle: 'A book you read downwards',
    text: 'You are standing on 4,540 million years. Open the book upwards: every leaf is a deeper, older layer of rock.',
    canvas: 'A cardboard book hinged at the top; its edge is a geological cross-section',
    loading: 'Digging…',
    prev: 'Up one layer',
    next: 'Down one layer',
    nav: 'Layers of the book',
    movables: 'Moving parts',
    gauge: 'Geological cross-section: jump to a layer',
    surface: 'Surface',
    endingTitle: 'You are writing the next layer',
    endingText:
      'If the edge of this book were to scale, our layer would not show: all of human history fits in the thickness of a sheet of paper.',
    endingQuestions: [
      'What do you buy and what do you throw away?',
      'Who do you vote for?',
      'Who do you team up with to change something?',
    ],
    climb: '↑ Back to the surface',
  },
  superficie: {
    name: 'Surface',
    title: 'Surface',
    text: 'You are standing on the grass. Below are roots, pipes and, further down, the whole history of the Earth stacked in layers: the deepest one is 4,540 million years old.',
  },
  antropoceno: {
    name: 'Anthropocene',
    title: 'The layer we are writing',
    text: 'Since the mid-twentieth century we have been leaving plastic, concrete, plutonium from nuclear tests and chicken bones in the ground; the chicken is now the most common bird on the planet. In 2024 geologists decided not to make the Anthropocene an official epoch; the debate is still open. What do we want them to find of us?',
    tab: 'Dig: bring out the fossils of our time',
  },
  cuaternario: {
    name: 'Quaternary',
    title: 'Newcomers',
    text: 'For the last 2.58 million years the ice has come and gone. There were mammoths until about 4,000 years ago. Our species has been here for about 300,000: all of human history fits in this very thin layer.',
    flap: 'Go into the cave',
  },
  paleogeno: {
    name: 'Paleogene–Neogene',
    title: 'The last great warming',
    text: '56 million years ago so much carbon was released that the Earth warmed by 5 to 8 °C. Palms grew in the Arctic, and relatives of crocodiles lived there. That carbon came out over thousands of years; we are releasing it about ten times faster.',
    wheel: 'Raise the temperature',
  },
  'k-pg': {
    name: 'Cretaceous',
    title: 'The asteroid',
    text: '66 million years ago an asteroid about 10 km wide struck what is now Mexico. It left a thin line of iridium all over the planet and wiped out three in four species, among them the dinosaurs that were not birds. They could not choose. We can.',
    tab: 'Drop the asteroid',
  },
  jurasico: {
    name: 'Triassic–Jurassic',
    title: 'Nothing stays put',
    text: 'Dinosaurs appeared about 230 million years ago, when all the continents were one: Pangaea. About 200 million years ago it began to break apart. The continents are still moving, a few centimetres a year.',
    tab: 'Pull the continents apart',
  },
  permico: {
    name: 'Permian',
    title: 'The Great Dying',
    text: '252 million years ago the volcanoes of Siberia poured out CO₂ for thousands of years. The planet warmed, the sea turned acidic and about eight in ten marine species disappeared. Life took millions of years to recover.',
    tab: 'Let time pass: thousands of years of volcanoes',
  },
  carbonifero: {
    name: 'Carboniferous',
    title: 'The coal we burn',
    text: 'Over 300 million years ago there were swamp forests of giant trees and dragonflies 70 cm across. When they died they were buried and, over time, became much of the coal we burn today. It took millions of years to store; we are burning it in about two hundred.',
    tab: 'Press the forest down for millions of years',
  },
  devonico: {
    name: 'Ordovician–Devonian',
    title: 'Sharks before trees',
    text: 'Plants came out of the water about 470 million years ago. The first trees appeared about 385 million years ago, and by then the first relatives of sharks had already been swimming for tens of millions of years.',
  },
  cambrico: {
    name: 'Cambrian',
    title: 'The explosion of life',
    text: 'About 539 million years ago the body plans of almost all animals appeared at once: eyes, legs, shells. It was such a strange experiment that Hallucigenia was first reconstructed upside down.',
    flap: 'Turn Hallucigenia over',
  },
  arcaico: {
    name: 'Archean–Proterozoic',
    title: 'The Great Oxidation',
    text: 'For over a billion years bacteria grew in layers, building stromatolites, and made oxygen. About 2,400 million years ago it filled everything: the iron in the sea rusted and the climate changed. Living things have changed the planet before.',
    tab: 'Fill the air with oxygen',
  },
  hadeico: {
    name: 'Hadean',
    title: 'Stardust',
    text: '4,540 million years ago a disc of dust and gas around the young Sun slowly came together into an Earth of molten rock. The iron in your blood and the calcium in your bones were forged earlier, inside stars.',
    wheel: 'Spin the dust disc',
  },
}
