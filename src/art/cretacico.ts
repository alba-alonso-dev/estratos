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

/** Una cícada (como una palmera baja) para el horizonte. */
function cicada(x: number, base: number, h: number, color: string): string {
  const leaves = [-150, -120, -90, -60, -30]
    .map((a) => {
      const r = (a * Math.PI) / 180
      return `<path d="M${x} ${base - h * 0.45} Q ${x + Math.cos(r) * h * 0.3} ${base - h * 0.45 + Math.sin(r) * h * 0.7} ${x + Math.cos(r) * h * 0.6} ${base - h * 0.45 + Math.sin(r) * h * 0.4}" stroke="${color}" stroke-width="${(h * 0.06).toFixed(1)}" fill="none" stroke-linecap="round"/>`
    })
    .join('')
  return (
    `<rect x="${x - h * 0.05}" y="${base - h * 0.45}" width="${h * 0.1}" height="${h * 0.45}" fill="${color}"/>` +
    leaves
  )
}

/** Cielo del final del Cretácico, para la página de arriba. */
export const cieloCretacico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="1080" cy="420" r="300" fill="url(#luz)"/>` +
    hills(660, 120, '#b98a6a', 4) +
    cicada(220, 700, 220, '#7a5a44') +
    cicada(360, 710, 160, '#7a5a44') +
    cicada(1240, 700, 200, '#7a5a44') +
    `<rect y="520" width="${PAGE.w}" height="${PAGE.h - 520}" fill="url(#puntos)"/>` +
    hills(760, 70, '#a07a5a', 8) +
    grain(),
  vgradDefs('cielo', [
    [0, '#5f8a9a'],
    [0.45, '#d9a88a'],
    [1, '#f0c89a'],
  ]) +
    glowDefs('luz', '#fff0d0', 0.6) +
    dotsDefs('puntos', '#5a3a2a', 15, 2.2, 0.22) +
    grainDefs(),
)

/** Un ammonites: espiral de anillos. */
function ammonites(cx: number, cy: number, r: number, color: string): string {
  let out = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${color}" stroke-width="${r * 0.12}"/>`
  for (let k = 1; k <= 3; k++) {
    out += `<circle cx="${cx + r * 0.08 * k}" cy="${cy}" r="${r * (1 - k * 0.24)}" fill="none" stroke="${color}" stroke-width="${r * 0.08}"/>`
  }
  for (let a = 0; a < 360; a += 30) {
    const t = (a * Math.PI) / 180
    out += `<line x1="${cx + Math.cos(t) * r * 0.8}" y1="${cy + Math.sin(t) * r * 0.8}" x2="${cx + Math.cos(t) * r}" y2="${cy + Math.sin(t) * r}" stroke="${color}" stroke-width="${r * 0.06}"/>`
  }
  return out
}

/** La creta en corte, con la línea de iridio arriba y ammonites. */
export const cretaCretacico = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#e8e1cf"/>` +
    bands(40, ['#ece6d5', '#e0d8c2', '#efe9da', '#d9d0b8'], 2) +
    // La línea de iridio: fina, gris y con brillos.
    `<rect y="22" width="${PAGE.w}" height="18" fill="#7f8094"/>` +
    `<rect y="27" width="${PAGE.w}" height="4" fill="#d8dcf0"/>` +
    Array.from(
      { length: 24 },
      (_, i) => `<circle cx="${30 + i * 58}" cy="31" r="3" fill="#ffffff"/>`,
    ).join('') +
    ammonites(280, 360, 46, '#b8ad92') +
    ammonites(980, 560, 34, '#b8ad92') +
    ammonites(640, 760, 28, '#b8ad92') +
    `<rect y="40" width="${PAGE.w}" height="${PAGE.h - 40}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#8a7a5a', 12, 1.8, 0.18) + grainDefs('grano', 0.2),
)

/** Saurópodo en dos láminas: cuerpo y vientre claro. */
export const sauropodo = {
  cuerpo: shape(
    200,
    110,
    '<path d="M184 8 C194 6 198 14 192 18 C186 22 180 20 176 22 C160 34 150 50 142 58 C150 62 156 70 156 80 L150 110 H140 L138 86 C130 88 118 88 110 88 L106 110 H96 L94 86 C80 84 70 78 62 72 C46 76 22 80 2 78 C20 72 40 66 56 56 C62 46 76 40 96 40 C112 40 124 44 132 50 C142 38 156 22 172 12 C176 10 180 8 184 8 Z"/>',
  ),
  vientre: shape(
    200,
    110,
    '<path d="M70 70 C 90 82 120 84 146 74 C 130 80 100 82 70 70 Z M72 66 C 96 78 124 80 148 70 L 146 76 C 120 86 92 84 72 72 Z"/>',
  ),
}

/** Tiranosaurio en dos láminas: cuerpo y franjas. */
export const trex = {
  cuerpo: shape(
    140,
    110,
    '<path d="M104 6 C120 4 134 10 136 20 C138 28 130 30 122 30 L124 36 C118 38 112 36 108 34 C104 42 100 50 96 56 L104 62 L100 66 L92 62 C90 70 88 76 84 80 L90 108 H80 L74 84 L66 84 L62 108 H52 L56 80 C40 74 22 66 2 66 C20 58 36 50 54 46 C66 42 76 40 84 32 C88 22 94 10 104 6 Z"/>',
  ),
  franjas: shape(
    140,
    110,
    '<path d="M60 46 L66 44 L62 60 L56 62 Z M74 42 L80 40 L76 58 L70 60 Z M88 30 L94 26 L90 46 L84 48 Z"/>',
  ),
}

/** Asteroide en dos láminas: roca y cráteres claros. */
export const asteroide = {
  roca: shape(
    60,
    56,
    '<path d="M30 2 C40 0 52 6 56 16 C60 26 58 38 50 46 C42 54 28 58 18 52 C8 46 0 36 2 24 C4 12 18 4 30 2 Z"/>',
  ),
  crateres: shape(
    60,
    56,
    '<circle cx="22" cy="20" r="6"/><circle cx="38" cy="34" r="4"/><circle cx="20" cy="40" r="3"/>',
  ),
}
