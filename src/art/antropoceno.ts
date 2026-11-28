import { bands, dotsDefs, glowDefs, grain, grainDefs, PAGE, shape, svgUrl, vgradDefs } from './svg'

/** Perfil de ciudad: rectángulos de alturas al azar (siempre los mismos). */
function skyline(base: number, color: string, seed: number, maxH: number, step = 60): string {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  let d = `M0 ${PAGE.h} L0 ${base}`
  for (let x = 0; x < PAGE.w; x += step) {
    const h = maxH * (0.3 + rnd() * 0.7)
    const w = step * (0.7 + rnd() * 0.5)
    d += ` L${x} ${base - h} L${x + w} ${base - h} L${x + w} ${base}`
  }
  return `<path d="${d} L${PAGE.w} ${base} L${PAGE.w} ${PAGE.h} Z" fill="${color}"/>`
}

/** Cielo con humo y una ciudad a lo lejos, para la página de arriba. */
export const cieloAntropoceno = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="380" cy="560" r="280" fill="url(#sol)"/>` +
    `<circle cx="380" cy="560" r="55" fill="#f1b07a"/>` +
    // Humo de chimeneas.
    `<g fill="#a39a92" opacity="0.55"><ellipse cx="980" cy="330" rx="220" ry="60"/>` +
    `<ellipse cx="1120" cy="280" rx="160" ry="44"/><ellipse cx="620" cy="300" rx="180" ry="40"/></g>` +
    `<g fill="#5d5752"><rect x="1000" y="380" width="26" height="300"/><rect x="1080" y="420" width="22" height="260"/>` +
    `<rect x="640" y="400" width="24" height="280"/></g>` +
    skyline(700, '#8c8580', 2, 220, 70) +
    `<rect y="460" width="${PAGE.w}" height="${PAGE.h - 460}" fill="url(#puntos)"/>` +
    skyline(780, '#625c57', 5, 160, 55) +
    grain(),
  vgradDefs('cielo', [
    [0, '#b7aab0'],
    [0.5, '#d9b69a'],
    [1, '#e3a77c'],
  ]) +
    glowDefs('sol', '#f7c99a', 0.7) +
    dotsDefs('puntos', '#3b3530', 14, 2.2, 0.25) +
    grainDefs(),
)

/** Trozos de plástico de colores incrustados en la roca. */
function plastico(seed: number, count: number, top: number): string {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  const colores = ['#d94f3d', '#3a7bd5', '#f2b45a', '#5bb37a', '#e86aa6', '#f4efe4']
  let out = ''
  for (let i = 0; i < count; i++) {
    const x = rnd() * PAGE.w
    const y = top + rnd() * (PAGE.h - top)
    const r = 5 + rnd() * 12
    const c = colores[Math.floor(rnd() * colores.length)]
    out +=
      rnd() > 0.5
        ? `<circle cx="${x.toFixed(0)}" cy="${y.toFixed(0)}" r="${r.toFixed(1)}" fill="${c}"/>`
        : `<rect x="${x.toFixed(0)}" y="${y.toFixed(0)}" width="${(r * 2.4).toFixed(1)}" height="${(r * 0.9).toFixed(1)}" rx="3" fill="${c}" transform="rotate(${(rnd() * 180).toFixed(0)} ${x.toFixed(0)} ${y.toFixed(0)})"/>`
  }
  return out
}

/** El suelo del Antropoceno en corte: hormigón, asfalto y plástico fundido. */
export const sueloAntropoceno = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#8a8580"/>` +
    bands(0, ['#8a8580', '#7a756f', '#2f2c2a', '#9a948d', '#6e6964', '#a39d96'], 6) +
    // Varillas de hierro del hormigón.
    `<g stroke="#5a3a2a" stroke-width="5" opacity="0.6"><line x1="0" y1="220" x2="${PAGE.w}" y2="235"/>` +
    `<line x1="0" y1="560" x2="${PAGE.w}" y2="548"/></g>` +
    plastico(11, 70, 40) +
    // Un hueso de pollo y una chapa, como fósiles guía.
    `<path d="M300 690 c8 -6 18 -2 18 6 h70 c0 -8 10 -12 18 -6 c8 6 4 14 -2 16 c6 2 10 10 2 16 c-8 6 -18 2 -18 -6 h-70 c0 8 -10 12 -18 6 c-8 -6 -4 -14 2 -16 c-6 -2 -10 -10 -2 -16 z" fill="#efe6d2" opacity="0.85"/>` +
    `<circle cx="1040" cy="380" r="22" fill="#c0392b"/><circle cx="1040" cy="380" r="14" fill="#e06a5a"/>` +
    `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#1d1a18', 12, 1.8, 0.22) + grainDefs('grano', 0.3),
)

/** Un edificio con ventanas encendidas, en dos láminas. */
export const edificio = {
  bloque: shape(120, 160, '<path d="M0 160 V40 H30 V20 H60 V0 H90 V30 H120 V160 Z"/>'),
  ventanas: shape(
    120,
    160,
    Array.from({ length: 5 }, (_, r) =>
      Array.from(
        { length: 4 },
        (_, c) => `<rect x="${12 + c * 26}" y="${52 + r * 20}" width="12" height="10"/>`,
      ).join(''),
    ).join('') + '<rect x="64" y="8" width="10" height="10"/>',
  ),
}

/** Una chimenea de fábrica. */
export const chimenea = shape(
  40,
  160,
  '<path d="M10 160 L14 10 H26 L30 160 Z M8 30 H32 V36 H8 Z"/>',
)
