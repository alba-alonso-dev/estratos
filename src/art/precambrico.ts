import { bands, dotsDefs, glowDefs, grain, grainDefs, PAGE, shape, svgUrl, vgradDefs } from './svg'

/** Rayos de sol que entran en el agua desde arriba. */
function rayos(color: string): string {
  return [120, 380, 700, 980, 1240]
    .map(
      (x, i) =>
        `<polygon points="${x},0 ${x + 90},0 ${x + 220 + i * 10},${PAGE.h} ${x + 60},${PAGE.h}" fill="${color}" opacity="${0.12 + (i % 2) * 0.06}"/>`,
    )
    .join('')
}

/** El mar cámbrico: agua clara arriba, arrecife de esponjas al fondo. */
export const marCambrico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#agua)"/>` +
    rayos('#e8f4e8') +
    // Arrecife lejano: esponjas en tubo y frondas.
    `<g fill="#4f7470">` +
    [80, 230, 410, 620, 860, 1020, 1210, 1330]
      .map(
        (x, i) =>
          `<rect x="${x}" y="${620 - (i % 3) * 50}" width="${26 + (i % 2) * 12}" height="${300}" rx="12"/>`,
      )
      .join('') +
    `</g>` +
    `<rect y="520" width="${PAGE.w}" height="${PAGE.h - 520}" fill="url(#puntos)"/>` +
    `<rect y="780" width="${PAGE.w}" height="120" fill="#6a7a5e"/>` +
    grain(),
  vgradDefs('agua', [
    [0, '#9cc4b8'],
    [0.6, '#5f9088'],
    [1, '#3f6a64'],
  ]) +
    dotsDefs('puntos', '#0a2a24', 15, 2.2, 0.22) +
    grainDefs(),
)

/** Lecho de lutita (como el de Burgess): bandas finas, madrigueras y trilobites fósiles. */
export const lechoCambrico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#7b8569"/>` +
    bands(0, ['#7b8569', '#6d775c', '#858f72', '#727c60', '#8a9476'], 11) +
    `<g fill="none" stroke="#5a6448" stroke-width="5" opacity="0.6">` +
    `<path d="M120 300 C 200 280 260 340 340 320 C 400 300 440 360 520 340"/>` +
    `<path d="M820 620 C 900 600 960 660 1040 640"/><path d="M1080 200 C 1140 230 1180 210 1240 240"/>` +
    `</g>` +
    `<g fill="none" stroke="#5a6448" stroke-width="3" opacity="0.7">` +
    [
      [300, 600],
      [1000, 380],
      [640, 160],
    ]
      .map(
        ([x, y]) =>
          `<ellipse cx="${x}" cy="${y}" rx="34" ry="46"/><line x1="${x! - 30}" y1="${y! - 10}" x2="${x! + 30}" y2="${y! - 10}"/><line x1="${x! - 32}" y1="${y! + 6}" x2="${x! + 32}" y2="${y! + 6}"/><line x1="${x! - 28}" y1="${y! + 22}" x2="${x! + 28}" y2="${y! + 22}"/>`,
      )
      .join('') +
    `</g>` +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#1a2010', 12, 1.8, 0.2) + grainDefs('grano', 0.25),
)

/** Arrecife cámbrico para los paneles de las tiendas: esponjas en tubo y frondas. */
export const arrecife = {
  fondo: shape(
    160,
    90,
    '<path d="M6 90 V40 C6 30 22 30 22 40 V90 Z M34 90 V22 C34 12 52 12 52 22 V90 Z M66 90 V50 C66 42 80 42 80 50 V90 Z M96 90 V30 C96 20 114 20 114 30 V90 Z M128 90 V46 C128 36 146 36 146 46 V90 Z M0 90 H160 V80 H0 Z"/>',
  ),
  hojas: shape(
    160,
    90,
    '<path d="M24 90 C 20 70 28 56 40 50 C 34 66 32 78 34 90 Z M84 90 C 82 72 90 60 98 58 C 94 70 92 80 94 90 Z M150 90 C 148 74 154 66 160 64 L160 90 Z M9 42 C 9 36 19 36 19 42 Z M37 24 C 37 17 49 17 49 24 Z M99 32 C 99 25 111 25 111 32 Z"/>',
  ),
}

/** Anomalocaris en tres láminas: cuerpo, aletas claras y ojos. */
export const anomalocaris = {
  cuerpo: shape(
    170,
    70,
    '<path d="M20 30 C10 20 4 26 6 34 C10 30 14 30 18 34 C8 38 6 46 14 48 C16 42 20 40 24 40 C34 50 60 54 90 52 C110 58 130 60 150 52 L166 60 L160 44 L168 30 L150 38 C130 30 110 30 90 32 C70 22 44 20 20 30 Z"/>',
  ),
  aletas: shape(
    170,
    70,
    '<path d="M50 30 l10 -10 l10 10 Z M74 30 l10 -10 l10 10 Z M98 32 l10 -10 l10 10 Z M122 34 l10 -10 l10 10 Z M54 50 l10 10 l10 -10 Z M78 52 l10 10 l10 -10 Z M102 54 l10 10 l10 -10 Z"/>',
  ),
  ojos: shape(170, 70, '<circle cx="32" cy="30" r="4"/><circle cx="32" cy="44" r="4"/>'),
}

/** Esponja en tubo: cuerpo y boca oscura. */
export const esponja = {
  cuerpo: shape(40, 90, '<path d="M8 90 C6 60 4 30 10 6 C16 0 24 0 30 6 C36 30 34 60 32 90 Z"/>'),
  boca: shape(40, 90, '<ellipse cx="20" cy="7" rx="7" ry="3"/>'),
  luz: shape(40, 90, '<path d="M12 80 C 11 60 11 36 14 14 L17 14 C 15 36 15 60 16 80 Z"/>'),
}

/** Trilobites en dos láminas: caparazón y segmentos. */
export const trilobites = {
  caparazon: shape(
    50,
    70,
    '<path d="M25 2 C38 2 46 10 46 18 C46 22 42 24 40 26 L44 34 L38 36 L42 44 L36 46 L38 54 L30 56 L28 68 L22 68 L20 56 L12 54 L14 46 L8 44 L12 36 L6 34 L10 26 C8 24 4 22 4 18 C4 10 12 2 25 2 Z"/>',
  ),
  segmentos: shape(
    50,
    70,
    '<path d="M20 26 H30 V60 H20 Z M10 30 H40 V32 H10 Z M11 38 H39 V40 H11 Z M13 46 H37 V48 H13 Z"/>',
  ),
}

/** Hallucigenia en dos láminas: cuerpo y espinas claras. */
export const hallucigenia = {
  cuerpo: shape(
    160,
    70,
    '<path d="M10 36 C10 30 18 28 26 30 L140 30 C150 30 154 36 150 40 C146 44 140 42 132 42 L130 58 L127 58 L126 42 L112 42 L110 58 L107 58 L106 42 L92 42 L90 58 L87 58 L86 42 L72 42 L70 58 L67 58 L66 42 L52 42 L50 58 L47 58 L46 42 L32 42 L30 58 L27 58 L26 42 C18 44 10 42 10 36 Z"/>',
  ),
  espinas: shape(
    160,
    70,
    '<path d="M34 30 L38 6 L42 30 Z M58 30 L62 6 L66 30 Z M82 30 L86 6 L90 30 Z M106 30 L110 6 L114 30 Z"/>',
  ),
}

/** El mar arcaico, verde de hierro, con la costa y estromatolitos lejanos. */
export const marArcaico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="1060" cy="380" r="260" fill="url(#sol)"/>` +
    `<circle cx="1060" cy="380" r="70" fill="#ffe2a8"/>` +
    // Volcanes y tierra sin vida.
    `<path d="M0 640 L180 520 L300 600 L460 460 L640 640 Z" fill="#8a5a3a"/>` +
    `<path d="M760 640 L920 540 L1080 640 Z" fill="#7a4a32"/>` +
    `<rect y="620" width="${PAGE.w}" height="280" fill="#6a8a6a"/>` +
    `<g fill="#5a6a4a">` +
    [140, 300, 520, 760, 1000, 1220]
      .map(
        (x, i) =>
          `<ellipse cx="${x}" cy="${660 + (i % 2) * 20}" rx="${40 + (i % 3) * 10}" ry="22"/>`,
      )
      .join('') +
    `</g>` +
    `<rect y="460" width="${PAGE.w}" height="${PAGE.h - 460}" fill="url(#puntos)"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#d9884a'],
    [0.6, '#eaa860'],
    [1, '#e8b878'],
  ]) +
    glowDefs('sol', '#ffe8b0', 0.75) +
    dotsDefs('puntos', '#3a1a0a', 15, 2.2, 0.22) +
    grainDefs(),
)

/** La orilla arcaica en corte: roca con bandas de hierro bajo el agua. */
export const rocaArcaica = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#5a4a40"/>` +
    bands(0, ['#5a4a40', '#6a5248', '#4e4038'], 12) +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#140a08', 12, 1.8, 0.22) + grainDefs('grano', 0.25),
)

/** Cielo del Hadeico: estrellas, una nebulosa y la Luna joven. */
export const cieloHadeico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#140e1c"/>` +
    `<ellipse cx="420" cy="320" rx="520" ry="200" fill="url(#nebulosa)"/>` +
    `<ellipse cx="1040" cy="520" rx="380" ry="160" fill="url(#nebulosa2)"/>` +
    Array.from({ length: 140 }, (_, i) => {
      const x = (i * 263) % PAGE.w
      const y = (i * 151) % PAGE.h
      const r = 1 + ((i * 7) % 4) * 0.8
      return `<circle cx="${x}" cy="${y}" r="${r}" fill="#f4ead5" opacity="${0.4 + ((i * 3) % 6) / 10}"/>`
    }).join('') +
    `<circle cx="1180" cy="560" r="80" fill="#c9b8a8"/>` +
    `<circle cx="1152" cy="542" r="80" fill="#140e1c" opacity="0.55"/>` +
    grain(),
  glowDefs('nebulosa', '#b0507a', 0.45) +
    glowDefs('nebulosa2', '#e0802a', 0.35) +
    grainDefs('grano', 0.12),
)

/** Magma: roca oscura con grietas de lava encendida. */
export const magmaHadeico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#2a1612"/>` +
    `<g fill="none" stroke-linecap="round">` +
    `<path d="M0 160 C200 200 340 120 520 180 C700 240 860 150 1100 200 C1240 230 1320 190 1400 210" stroke="#e0602a" stroke-width="14"/>` +
    `<path d="M0 520 C180 480 360 560 560 510 C760 460 940 560 1180 500 C1280 476 1360 500 1400 490" stroke="#e0602a" stroke-width="12"/>` +
    `<path d="M300 300 C340 360 300 420 340 470 M1000 640 C960 700 1010 760 980 820 M620 620 C 680 700 640 760 700 860" stroke="#c0401a" stroke-width="8"/>` +
    `<path d="M0 160 C200 200 340 120 520 180 C700 240 860 150 1100 200 C1240 230 1320 190 1400 210" stroke="#ffd080" stroke-width="4"/>` +
    `<path d="M0 520 C180 480 360 560 560 510 C760 460 940 560 1180 500 C1280 476 1360 500 1400 490" stroke="#ffd080" stroke-width="3"/>` +
    `</g>` +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#calor)"/>` +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  glowDefs('calor', '#ff6a2a', 0.18) +
    dotsDefs('puntos', '#000000', 12, 1.8, 0.25) +
    grainDefs('grano', 0.25),
)
