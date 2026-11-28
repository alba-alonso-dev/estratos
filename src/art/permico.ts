import { bands, dotsDefs, glowDefs, grain, grainDefs, PAGE, shape, svgUrl, vgradDefs } from './svg'

/** Cadena de volcanes lejanos con su resplandor de lava. */
function volcanes(base: number, color: string): string {
  const conos = [
    [120, 240],
    [420, 300],
    [760, 220],
    [1060, 280],
    [1320, 200],
  ]
  return conos
    .map(
      ([x, h]) =>
        `<circle cx="${x}" cy="${base - h!}" r="${h! * 0.5}" fill="url(#lava)"/>` +
        `<path d="M${x! - h! * 0.9} ${base} L${x! - h! * 0.12} ${base - h!} H${x! + h! * 0.12} L${x! + h! * 0.9} ${base} Z" fill="${color}"/>`,
    )
    .join('')
}

/** Cielo rojo de ceniza sobre los volcanes de Siberia. */
export const cieloPermico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<g fill="#5a3a30" opacity="0.55"><ellipse cx="400" cy="260" rx="320" ry="80"/>` +
    `<ellipse cx="1000" cy="200" rx="280" ry="70"/><ellipse cx="700" cy="360" rx="260" ry="50"/></g>` +
    volcanes(700, '#3a2420') +
    `<rect y="440" width="${PAGE.w}" height="${PAGE.h - 440}" fill="url(#puntos)"/>` +
    `<rect y="700" width="${PAGE.w}" height="200" fill="#2a1a18"/>` +
    `<path d="M0 700 Q 200 680 400 700 T 800 700 T 1200 700 T 1600 700 V 720 H 0 Z" fill="#c0502a" opacity="0.6"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#5a3430'],
    [0.5, '#a8543a'],
    [1, '#e0864a'],
  ]) +
    glowDefs('lava', '#ffb060', 0.7) +
    dotsDefs('puntos', '#1a0a08', 15, 2.2, 0.25) +
    grainDefs(),
)

/** La costa: basalto en bandas arriba y el fondo del mar debajo. */
export const costaPermico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#4a3a32"/>` +
    bands(0, ['#3a2a26', '#4a3430', '#2e2220', '#55403a'], 9) +
    `<rect y="150" width="${PAGE.w}" height="${PAGE.h - 150}" fill="#5b4a3a"/>` +
    bands(150, ['#5b4a3a', '#66544a', '#504034'], 4) +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#140a08', 12, 1.8, 0.25) + grainDefs('grano', 0.25),
)

/** Un volcán para los paneles de las uves: cono, coladas y cráter encendido. */
export const volcan = {
  cono: shape(140, 110, '<path d="M0 110 L56 14 H84 L140 110 Z"/>'),
  coladas: shape(
    140,
    110,
    '<path d="M62 14 C 60 40 50 60 44 110 H50 C 56 70 64 44 68 14 Z M76 14 C 80 46 92 70 100 110 H106 C 96 68 86 40 80 14 Z"/>',
  ),
  crater: shape(140, 110, '<path d="M56 14 C 62 6 78 6 84 14 Z"/>'),
}

/** Una concha vacía en dos láminas: valva y costillas. */
export const concha = {
  valva: shape(60, 50, '<path d="M30 48 L4 22 C4 10 16 2 30 2 C44 2 56 10 56 22 Z"/>'),
  costillas: shape(
    60,
    50,
    '<path d="M29 46 L27 6 H33 L31 46 Z M28 46 L12 12 L17 9 L30 46 Z M32 46 L43 9 L48 12 L30 46 Z"/>',
  ),
}
