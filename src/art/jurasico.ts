import {
  bands,
  dotsDefs,
  glowDefs,
  grain,
  grainDefs,
  hills,
  PAGE,
  shape,
  svgUrl,
  vgradDefs,
} from './svg'

/** Una conífera alta (araucaria) para el horizonte. */
function conifera(x: number, base: number, h: number, color: string): string {
  let d = `M${x - 4} ${base} V${base - h * 0.3} H${x + 4} V${base} Z`
  for (let k = 0; k < 5; k++) {
    const y = base - h * (0.3 + k * 0.14)
    const w = h * (0.22 - k * 0.035)
    d += ` M${x} ${y - h * 0.16} L${x + w} ${y} L${x - w} ${y} Z`
  }
  return `<path d="${d}" fill="${color}"/>`
}

/** Cielo del Jurásico: calor, un volcán humeante y araucarias. */
export const cieloJurasico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="300" cy="480" r="260" fill="url(#sol)"/>` +
    `<g fill="#b89a8a" opacity="0.6"><ellipse cx="1080" cy="300" rx="160" ry="50"/><ellipse cx="1180" cy="240" rx="110" ry="36"/></g>` +
    `<path d="M880 700 L1030 400 L1090 440 L1150 380 L1300 700 Z" fill="#a8705a"/>` +
    `<path d="M1030 400 L1090 440 L1150 380 L1130 470 L1060 460 Z" fill="#7a4a3a"/>` +
    hills(660, 90, '#c48a6a', 3) +
    conifera(180, 690, 300, '#6a5a3a') +
    conifera(300, 700, 220, '#6a5a3a') +
    conifera(760, 690, 260, '#6a5a3a') +
    `<rect y="520" width="${PAGE.w}" height="${PAGE.h - 520}" fill="url(#puntos)"/>` +
    hills(770, 60, '#9a6a4a', 7) +
    grain(),
  vgradDefs('cielo', [
    [0, '#e8b48a'],
    [0.6, '#f2c9a0'],
    [1, '#e8a47a'],
  ]) +
    glowDefs('sol', '#fff0c8', 0.7) +
    dotsDefs('puntos', '#5a2a1a', 15, 2.2, 0.22) +
    grainDefs(),
)

/** Areniscas rojas con estratificación cruzada (dunas antiguas) y helechos al borde. */
export const areniscasJurasico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#a8503a"/>` +
    bands(120, ['#b0603f', '#9a4a32', '#b86a48', '#a04e36'], 5) +
    // Láminas cruzadas: líneas inclinadas dentro de las bandas.
    `<g stroke="#7a3624" stroke-width="3" opacity="0.5">` +
    Array.from({ length: 30 }, (_, i) => {
      const x = (i * 97) % PAGE.w
      const y = 180 + ((i * 131) % 600)
      return `<line x1="${x}" y1="${y}" x2="${x + 90}" y2="${y + 40}"/>`
    }).join('') +
    `</g>` +
    `<rect width="${PAGE.w}" height="120" fill="#6f8a3c"/>` +
    `<path d="M0 120 Q 80 140 160 120 T 320 120 T 480 120 T 640 120 T 800 120 T 960 120 T 1120 120 T 1280 120 T 1440 120 V 100 H 0 Z" fill="#6f8a3c"/>` +
    `<rect y="120" width="${PAGE.w}" height="${PAGE.h - 120}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#3a140a', 12, 1.8, 0.2) + grainDefs('grano', 0.25),
)

/** Un continente en dos láminas: tierra y costa clara. */
export function continente(path: string): { tierra: string; costa: string } {
  return {
    costa: shape(100, 100, `<path d="${path}"/>`),
    tierra: shape(
      100,
      100,
      `<path d="${path}" transform="translate(50 50) scale(0.82) translate(-50 -50)"/>`,
    ),
  }
}

export const continentes = [
  continente(
    'M14 20 C34 6 64 10 84 18 C98 26 96 44 86 54 C78 64 82 80 66 88 C50 94 36 82 28 72 C14 60 2 48 6 32 C7 26 10 22 14 20 Z',
  ),
  continente(
    'M30 6 C50 2 74 12 80 30 C86 48 76 62 66 74 C56 86 50 98 36 96 C22 94 20 78 16 64 C10 46 8 26 16 14 C20 10 24 8 30 6 Z',
  ),
  continente(
    'M10 30 C22 12 52 8 72 16 C88 22 94 38 86 52 C78 66 58 76 40 72 C22 68 6 56 6 42 C6 36 8 32 10 30 Z',
  ),
]
