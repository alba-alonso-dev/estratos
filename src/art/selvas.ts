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

/** Silueta de palmera para imprimir a lo lejos (tronco curvo y penacho). */
function palmeraLejos(x: number, base: number, h: number, color: string): string {
  const top = base - h
  return (
    `<path d="M${x} ${base} C ${x + h * 0.08} ${base - h * 0.5} ${x - h * 0.05} ${top + h * 0.2} ${x + h * 0.05} ${top}" ` +
    `stroke="${color}" stroke-width="${(h * 0.05).toFixed(1)}" fill="none" stroke-linecap="round"/>` +
    [-60, -25, 10, 45, 80, 120]
      .map((a) => {
        const r = (a * Math.PI) / 180
        const ex = x + h * 0.05 + Math.cos(r) * h * 0.35
        const ey = top + Math.sin(r) * h * 0.18 + h * 0.08
        return `<path d="M${x + h * 0.05} ${top} Q ${(x + ex) / 2} ${top - h * 0.12} ${ex} ${ey}" stroke="${color}" stroke-width="${(h * 0.045).toFixed(1)}" fill="none" stroke-linecap="round"/>`
      })
      .join('')
  )
}

/** Cielo del Ártico tropical, hace 56 millones de años. */
export const cieloPaleogeno = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="420" cy="520" r="360" fill="url(#sol)"/>` +
    `<circle cx="420" cy="520" r="95" fill="#ffe0a0"/>` +
    hills(640, 80, '#c9b46a', 2) +
    palmeraLejos(980, 650, 260, '#8a8a4a') +
    palmeraLejos(1150, 660, 200, '#8a8a4a') +
    palmeraLejos(160, 670, 220, '#8a8a4a') +
    `<rect y="520" width="${PAGE.w}" height="${PAGE.h - 520}" fill="url(#puntos)"/>` +
    hills(740, 60, '#7d8f44', 6) +
    `<rect y="800" width="${PAGE.w}" height="100" fill="#5f8a8a" opacity="0.8"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#f2c46e'],
    [0.6, '#f6d590'],
    [1, '#eec27a'],
  ]) +
    glowDefs('sol', '#fff2c0', 0.8) +
    dotsDefs('puntos', '#6a5a20', 15, 2.2, 0.22) +
    grainDefs(),
)

/** Pantano en corte: un canal de agua entre barro y hojarasca. */
export const pantanoPaleogeno = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#6a6a34"/>` +
    bands(0, ['#7c8a40', '#6a7434', '#8a8a4a', '#5f6a30'], 7) +
    `<path d="M0 420 C 240 380 420 470 700 430 C 980 390 1140 470 ${PAGE.w} 430 V 560 C 1140 600 980 520 700 560 C 420 600 240 510 0 550 Z" fill="#4f8a8a"/>` +
    `<path d="M0 450 C 240 410 420 500 700 460 C 980 420 1140 500 ${PAGE.w} 460" stroke="#9fd0c8" stroke-width="6" fill="none" opacity="0.7"/>` +
    // Nenúfares.
    `<g fill="#6f9a44"><ellipse cx="300" cy="490" rx="40" ry="16"/><ellipse cx="820" cy="500" rx="34" ry="13"/>` +
    `<ellipse cx="1120" cy="470" rx="28" ry="11"/></g>` +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#2a2a10', 12, 1.8, 0.22) + grainDefs('grano', 0.25),
)

/** Palmera en tres láminas: tronco, penacho y luz. */
export const palmera = {
  tronco: shape(
    100,
    150,
    '<path d="M46 150 C 48 110 44 80 50 52 L56 52 C 52 80 56 110 56 150 Z"/>',
  ),
  penacho: shape(
    100,
    150,
    '<path d="M53 52 C 40 40 20 42 4 54 C 20 34 40 32 52 44 C 44 28 30 18 14 18 C 34 8 50 18 55 38 C 58 18 70 6 90 6 C 76 14 66 26 60 42 C 72 32 88 34 98 46 C 82 42 68 44 58 52 Z"/>',
  ),
  luz: shape(100, 150, '<path d="M55 38 C 58 18 70 6 90 6 C 76 14 66 26 60 42 Z"/>'),
}

/** Follaje de selva para los paneles de las tiendas. */
export const follaje = {
  fondo: shape(
    160,
    90,
    '<path d="M0 90 C 6 60 20 40 36 46 C 40 20 64 10 80 30 C 92 8 120 10 126 36 C 140 26 158 40 160 60 L160 90 Z"/>',
  ),
  hojas: shape(
    160,
    90,
    '<path d="M20 90 C 24 70 34 60 46 62 C 40 74 38 82 40 90 Z M70 90 C 70 66 84 52 100 56 C 90 68 86 80 88 90 Z M120 90 C 124 72 136 66 150 70 C 140 78 136 84 138 90 Z"/>',
  ),
}

/** Cocodrilo visto desde arriba, en dos láminas: cuerpo y lomo. */
export const cocodrilo = {
  cuerpo: shape(
    160,
    40,
    '<path d="M2 20 C20 14 40 12 60 12 L70 6 L78 12 L96 10 L104 4 L112 10 C130 12 146 16 158 22 C146 26 130 28 112 28 L104 36 L96 30 L78 30 L70 36 L60 28 C40 28 20 26 2 20 Z"/>',
  ),
  lomo: shape(
    160,
    40,
    '<path d="M60 18 H70 V22 H60 Z M78 17 H88 V23 H78 Z M96 17 H106 V23 H96 Z M114 18 H124 V22 H114 Z"/>',
  ),
}

/** Helecho para el bosque del Jurásico. */
export const helecho = shape(
  80,
  120,
  '<path d="M38 120 L40 20 L30 30 L36 40 L22 46 L36 54 L18 62 L36 70 L16 80 L37 86 L40 120 Z M42 120 L44 86 L64 80 L44 70 L62 62 L44 54 L58 46 L44 40 L50 30 L40 20 Z"/>',
)
