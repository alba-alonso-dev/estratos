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

/** Una licofita (Lepidodendron) a lo lejos: tronco recto y copa en horquilla. */
function licofitaLejos(x: number, base: number, h: number, color: string): string {
  const top = base - h
  const w = h * 0.045
  return (
    `<rect x="${x - w / 2}" y="${top + h * 0.12}" width="${w}" height="${h * 0.88}" fill="${color}"/>` +
    `<path d="M${x} ${top + h * 0.14} Q ${x - h * 0.12} ${top + h * 0.05} ${x - h * 0.16} ${top} M${x} ${top + h * 0.14} Q ${x + h * 0.12} ${top + h * 0.05} ${x + h * 0.16} ${top} M${x - h * 0.08} ${top + h * 0.07} Q ${x - h * 0.06} ${top} ${x - h * 0.02} ${top - h * 0.04} M${x + h * 0.08} ${top + h * 0.07} Q ${x + h * 0.04} ${top} ${x + h * 0.02} ${top - h * 0.04}" stroke="${color}" stroke-width="${w * 0.8}" fill="none" stroke-linecap="round"/>`
  )
}

/** Pantano del Carbonífero entre la niebla, para la página de arriba. */
export const cieloCarbonifero = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    [100, 260, 520, 700, 980, 1160, 1320]
      .map((x, i) => licofitaLejos(x, 760, 420 + (i % 3) * 60, '#6f8a6a'))
      .join('') +
    `<rect y="300" width="${PAGE.w}" height="${PAGE.h - 300}" fill="url(#niebla)"/>` +
    [180, 420, 860, 1240]
      .map((x, i) => licofitaLejos(x, 820, 520 + (i % 2) * 80, '#3f5a3a'))
      .join('') +
    `<rect y="560" width="${PAGE.w}" height="${PAGE.h - 560}" fill="url(#puntos)"/>` +
    `<rect y="800" width="${PAGE.w}" height="100" fill="#4a6a5a"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#b9c8a8'],
    [0.6, '#d9dcc0'],
    [1, '#c9cfa8'],
  ]) +
    vgradDefs('niebla', [
      [0, '#e8ead8'],
      [1, '#e8ead800'],
    ]) +
    dotsDefs('puntos', '#2a3a28', 15, 2.2, 0.22) +
    grainDefs(),
)

/** Turba y vetas de carbón con huellas de helechos y corteza de licofita. */
export const carbonCarbonifero = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#3a3a2c"/>` +
    bands(110, ['#4a4a36', '#2b2826', '#3f3d30', '#1f1d1b', '#4a4636', '#24221f'], 8) +
    `<rect width="${PAGE.w}" height="110" fill="#5d7a4a"/>` +
    // Brillo del carbón en las vetas oscuras.
    `<g stroke="#6a6a70" stroke-width="3" opacity="0.5">` +
    Array.from(
      { length: 16 },
      (_, i) =>
        `<line x1="${(i * 173) % PAGE.w}" y1="${260 + ((i * 97) % 560)}" x2="${((i * 173) % PAGE.w) + 60}" y2="${262 + ((i * 97) % 560)}"/>`,
    ).join('') +
    `</g>` +
    // Huellas fósiles de helecho.
    `<g fill="none" stroke="#7a7a5a" stroke-width="3" opacity="0.7">` +
    [
      [260, 420],
      [900, 640],
      [1180, 320],
    ]
      .map(
        ([x, y]) =>
          `<path d="M${x} ${y! + 80} L${x} ${y}"/>` +
          Array.from(
            { length: 6 },
            (_, k) =>
              `<path d="M${x} ${y! + 10 + k * 12} l -${22 - k * 3} -10 M${x} ${y! + 10 + k * 12} l ${22 - k * 3} -10"/>`,
          ).join(''),
      )
      .join('') +
    `</g>` +
    // Corteza de licofita: rombos.
    `<g fill="none" stroke="#5a5a4a" stroke-width="2" opacity="0.6">` +
    Array.from({ length: 24 }, (_, i) => {
      const x = 560 + (i % 6) * 26
      const y = 420 + Math.floor(i / 6) * 34 + (i % 2) * 17
      return `<path d="M${x} ${y} l13 -17 l13 17 l-13 17 z"/>`
    }).join('') +
    `</g>` +
    `<rect y="110" width="${PAGE.w}" height="${PAGE.h - 110}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#0a0a08', 12, 1.8, 0.22) + grainDefs('grano', 0.3),
)

/** Licofita para la lengüeta del Carbonífero: tronco con rombos y copa en horquilla. */
export const licofita = shape(
  60,
  160,
  '<path d="M26 160 V46 C18 42 10 34 8 24 C6 16 12 12 16 18 C18 26 22 32 27 36 V24 C24 16 24 8 30 4 C36 8 36 16 33 24 V36 C38 32 42 26 44 18 C48 12 54 16 52 24 C50 34 42 42 34 46 V160 Z"/>',
)

/** Libélula gigante en dos láminas: alas claras y cuerpo. */
export const libelula = {
  alas: shape(
    120,
    50,
    '<path d="M56 18 C40 6 14 4 4 12 C10 22 36 24 56 22 Z M64 18 C80 6 106 4 116 12 C110 22 84 24 64 22 Z M56 26 C40 30 18 36 10 44 C24 46 44 38 56 30 Z M64 26 C80 30 102 36 110 44 C96 46 76 38 64 30 Z"/>',
  ),
  cuerpo: shape(
    120,
    50,
    '<path d="M58 6 C62 6 64 10 62 14 L62 46 C62 49 58 49 58 46 L58 14 C56 10 56 6 58 6 Z"/>',
  ),
}

/** Orilla del Devónico, con los primeros bosques al fondo. */
export const orillaDevonico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="1000" cy="420" r="240" fill="url(#sol)"/>` +
    hills(640, 70, '#9aa87a', 2) +
    [140, 330, 600, 880, 1240]
      .map(
        (x, i) =>
          `<rect x="${x - 6}" y="${560 - i * 6}" width="12" height="${100 + i * 6}" fill="#5a6a4a"/><ellipse cx="${x}" cy="${540 - i * 6}" rx="${46 + (i % 2) * 14}" ry="70" fill="#5a6a4a"/>`,
      )
      .join('') +
    `<rect y="520" width="${PAGE.w}" height="${PAGE.h - 520}" fill="url(#puntos)"/>` +
    `<rect y="690" width="${PAGE.w}" height="70" fill="#c9b98a"/>` +
    `<rect y="760" width="${PAGE.w}" height="140" fill="#5f9aa8"/>` +
    `<path d="M0 770 Q 70 760 140 770 T 280 770 T 420 770 T 560 770 T 700 770 T 840 770 T 980 770 T 1120 770 T 1260 770 T 1400 770" stroke="#d9ece8" stroke-width="5" fill="none"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#a9c4c4'],
    [0.6, '#d4e0d2'],
    [1, '#e2e6d0'],
  ]) +
    glowDefs('sol', '#fffbe8', 0.7) +
    dotsDefs('puntos', '#2a3a2a', 15, 2.2, 0.2) +
    grainDefs(),
)

/** El fondo del mar devónico: peces acorazados, lirios de mar y arena. */
export const marDevonico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#agua)"/>` +
    // Lirios de mar (crinoideos).
    `<g stroke="#8aa8a0" stroke-width="5" fill="none" opacity="0.7">` +
    [200, 520, 1100, 1300]
      .map(
        (x, i) =>
          `<path d="M${x} 900 C ${x + 10} 780 ${x - 10} 700 ${x + 6} ${620 - i * 20}"/><path d="M${x + 6} ${620 - i * 20} c -30 -20 -30 -50 -10 -60 M${x + 6} ${620 - i * 20} c 30 -20 30 -50 10 -60 M${x + 6} ${620 - i * 20} c 0 -30 0 -50 0 -70"/>`,
      )
      .join('') +
    `</g>` +
    // Peces acorazados a lo lejos.
    `<g fill="#2f4a52" opacity="0.6">` +
    [
      [360, 300, 1],
      [880, 220, 0.8],
      [1080, 420, 0.7],
    ]
      .map(
        ([x, y, k]) =>
          `<path transform="translate(${x} ${y}) scale(${k})" d="M0 0 C 30 -18 70 -18 90 -4 L 110 -16 L 106 4 L 110 22 L 90 8 C 70 20 30 20 0 0 Z"/>`,
      )
      .join('') +
    `</g>` +
    bands(780, ['#c9b98a', '#b8a87a', '#d2c294'], 3) +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  vgradDefs('agua', [
    [0, '#3f7f8c'],
    [1, '#24505a'],
  ]) +
    dotsDefs('puntos', '#0a1a1e', 12, 1.8, 0.22) +
    grainDefs('grano', 0.22),
)

/** Archaeopteris, de los primeros árboles: tronco y tres pisos de ramas. */
export const archaeopteris = {
  tronco: shape(80, 150, '<path d="M36 150 V40 H44 V150 Z"/>'),
  ramas: shape(
    80,
    150,
    '<path d="M40 6 C54 8 62 18 60 28 C70 32 74 44 66 52 C76 58 78 72 68 80 C78 86 78 100 66 106 L14 106 C2 100 2 86 12 80 C2 72 4 58 14 52 C6 44 10 32 20 28 C18 18 26 8 40 6 Z"/>',
  ),
  luz: shape(
    80,
    150,
    '<path d="M40 14 C50 16 54 22 52 30 C46 34 38 32 34 26 C34 20 36 16 40 14 Z M44 56 C54 56 60 62 58 70 C50 72 44 68 42 62 Z"/>',
  ),
}

/** Tiburón primitivo visto desde arriba: cuerpo y vientre claro. */
export const tiburon = {
  cuerpo: shape(
    160,
    60,
    '<path d="M4 30 C20 20 44 16 70 16 L84 2 L90 16 C110 18 130 22 146 26 L158 12 L154 30 L158 48 L146 34 C130 38 110 42 90 44 L80 56 L76 44 C50 44 24 40 4 30 Z"/>',
  ),
  lomo: shape(160, 60, '<path d="M20 28 C40 22 80 22 120 28 C80 32 40 32 20 28 Z"/>'),
}
