import type { Dictionary } from 'pliego'

/**
 * Textos de Estratos en español. Cada capa: título, texto (2–4 frases,
 * en segunda persona, sin sermonear) y el nombre de su franja. Las fuentes
 * de cada dato están en FUENTES.md.
 */
export const es: Dictionary = {
  _: {
    title: 'Estratos',
    subtitle: 'Un libro que se lee hacia abajo',
    text: 'Estás de pie sobre 4.540 millones de años. Abre el libro hacia arriba: cada hoja es una capa de roca más honda y más antigua.',
    canvas: 'Un libro de cartulina con la bisagra arriba; su canto es un corte geológico',
    loading: 'Excavando…',
    prev: 'Subir una capa',
    next: 'Bajar una capa',
    nav: 'Capas del libro',
    movables: 'Piezas que se mueven',
    gauge: 'Corte geológico: salta a una capa',
    surface: 'Superficie',
    endingTitle: 'La próxima capa la escribes tú',
    endingText:
      'Si el canto de este libro fuera a escala, nuestra capa no se vería: toda la historia humana cabe en el grosor de un papel.',
    endingQuestions: [
      '¿Qué compras y qué tiras?',
      '¿A quién votas?',
      '¿Con quién te juntas para cambiar algo?',
    ],
    climb: '↑ Subir a la superficie',
  },
  superficie: {
    name: 'Superficie',
    title: 'Superficie',
    text: 'Estás de pie sobre la hierba. Debajo hay raíces, tuberías y, más abajo, toda la historia de la Tierra apilada en capas: la más honda tiene 4.540 millones de años.',
  },
  antropoceno: {
    name: 'Antropoceno',
    title: 'La capa que estamos escribiendo',
    text: 'Desde mediados del siglo XX dejamos en el suelo plástico, hormigón, el plutonio de las pruebas nucleares y huesos de pollo, el ave más abundante del planeta. En 2024 los geólogos decidieron no hacer del Antropoceno una época oficial; el debate sigue abierto. ¿Qué queremos que encuentren de nosotros?',
    tab: 'Excavar: sacar los fósiles de nuestra época',
  },
  cuaternario: {
    name: 'Cuaternario',
    title: 'Recién llegados',
    text: 'Desde hace 2,58 millones de años los hielos avanzan y retroceden. Hubo mamuts hasta hace unos 4.000 años. Nuestra especie lleva aquí unos 300.000: toda la historia humana cabe en esta capa finísima.',
    flap: 'Entrar en la cueva',
  },
  paleogeno: {
    name: 'Paleógeno–Neógeno',
    title: 'El último gran calentamiento',
    text: 'Hace 56 millones de años se liberó tanto carbono que la Tierra se calentó entre 5 y 8 °C. En el Ártico crecían palmeras y vivían parientes de los cocodrilos. Aquel carbono salió durante miles de años; nosotros lo estamos soltando unas diez veces más deprisa.',
    wheel: 'Subir la temperatura',
  },
  'k-pg': {
    name: 'Cretácico',
    title: 'El asteroide',
    text: 'Hace 66 millones de años un asteroide de unos 10 km cayó en lo que hoy es México. Dejó en todo el planeta una línea fina de iridio y acabó con tres de cada cuatro especies, entre ellas los dinosaurios que no eran aves. Ellos no pudieron elegir. Nosotros sí.',
    tab: 'Dejar caer el asteroide',
  },
  jurasico: {
    name: 'Triásico–Jurásico',
    title: 'Nada es fijo',
    text: 'Los dinosaurios aparecieron hace unos 230 millones de años, cuando todos los continentes formaban uno solo: Pangea. Hace unos 200 millones empezó a romperse. Los continentes aún se mueven, unos centímetros al año.',
    tab: 'Separar los continentes',
  },
  permico: {
    name: 'Pérmico',
    title: 'La Gran Mortandad',
    text: 'Hace 252 millones de años los volcanes de Siberia echaron CO₂ durante miles de años. El planeta se calentó, el mar se volvió ácido y desaparecieron unas ocho de cada diez especies marinas. La vida tardó millones de años en recuperarse.',
    tab: 'Pasar el tiempo: miles de años de volcanes',
  },
  carbonifero: {
    name: 'Carbonífero',
    title: 'El carbón que quemamos',
    text: 'Hace más de 300 millones de años había bosques pantanosos de árboles gigantes y libélulas de 70 cm. Al morir quedaron enterrados y, con el tiempo, se convirtieron en buena parte del carbón que quemamos hoy. Tardaron millones de años en guardarse; los quemamos en unos doscientos.',
    tab: 'Aplastar el bosque durante millones de años',
  },
  devonico: {
    name: 'Ordovícico–Devónico',
    title: 'Tiburones antes que árboles',
    text: 'Las plantas salieron del agua hace unos 470 millones de años. Los primeros árboles aparecieron hace unos 385 millones, y para entonces los primeros parientes de los tiburones ya llevaban decenas de millones de años nadando.',
  },
  cambrico: {
    name: 'Cámbrico',
    title: 'La explosión de la vida',
    text: 'Hace unos 539 millones de años aparecieron de golpe los planes de cuerpo de casi todos los animales: ojos, patas, caparazones. Era un experimento tan raro que a Hallucigenia la reconstruyeron primero del revés.',
    flap: 'Dar la vuelta a Hallucigenia',
  },
  arcaico: {
    name: 'Arcaico–Proterozoico',
    title: 'La Gran Oxidación',
    text: 'Durante más de mil millones de años unas bacterias crecieron en capas, formando estromatolitos, y fabricaron oxígeno. Hace unos 2.400 millones de años lo llenaron todo: el hierro del mar se oxidó y el clima cambió. Los seres vivos ya cambiaron el planeta una vez.',
    tab: 'Llenar el aire de oxígeno',
  },
  hadeico: {
    name: 'Hadeico',
    title: 'Polvo de estrellas',
    text: 'Hace 4.540 millones de años, un disco de polvo y gas alrededor del Sol joven se fue juntando hasta formar una Tierra de roca fundida. El hierro de tu sangre y el calcio de tus huesos se forjaron antes, dentro de estrellas.',
    wheel: 'Girar el disco de polvo',
  },
}
