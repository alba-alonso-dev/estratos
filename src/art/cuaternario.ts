import { bands, dotsDefs, grain, grainDefs, PAGE, shape, svgUrl, vgradDefs } from './svg'

/** Cordillera nevada: picos con su cara de sombra. */
function picos(base: number, height: number, light: string, shade: string, seed: number): string {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  let out = ''
  for (let x = -100; x < PAGE.w + 100; x += 180 + rnd() * 120) {
    const w = 220 + rnd() * 180
    const h = height * (0.55 + rnd() * 0.45)
    const top = `${x + w / 2},${base - h}`
    out += `<polygon points="${x},${base} ${top} ${x + w},${base}" fill="${light}"/>`
    out += `<polygon points="${top} ${x + w},${base} ${x + w * 0.62},${base}" fill="${shade}"/>`
  }
  return out
}

/** Cielo helado con cordilleras, para la página de arriba. */
export const cieloCuaternario = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    picos(640, 330, '#e8eef2', '#b9cbd6', 3) +
    `<rect y="420" width="${PAGE.w}" height="${PAGE.h - 420}" fill="url(#puntos)"/>` +
    picos(760, 220, '#f4f7f8', '#c9d8e0', 9) +
    `<rect y="740" width="${PAGE.w}" height="${PAGE.h - 740}" fill="#f2f5f5"/>` +
    grain(),
  vgradDefs('cielo', [
    [0, '#9fb6c6'],
    [0.6, '#cfdde4'],
    [1, '#e8eef0'],
  ]) +
    dotsDefs('puntos', '#6f8fa3', 14, 2.2, 0.25) +
    grainDefs(),
)

/** Tundra en corte: nieve arriba, limo y grava en bandas, cuñas de hielo. */
export const tundraCuaternario = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#cdbb92"/>` +
    bands(110, ['#d9c8a0', '#c4b088', '#d2c19a', '#b8a47c', '#cbb890'], 3) +
    `<path d="M0 0 H${PAGE.w} V110 Q 1200 140 1000 112 T 600 118 T 200 110 T 0 120 Z" fill="#f3f6f6"/>` +
    // Cuñas de hielo en el permafrost.
    `<g fill="#e4eef2" opacity="0.85"><polygon points="260,118 300,118 282,420"/>` +
    `<polygon points="820,118 870,118 846,470"/><polygon points="1180,118 1214,118 1198,360"/></g>` +
    // Un colmillo de mamut enterrado.
    `<path d="M520 620 C 600 560 720 560 790 640 C 730 600 640 600 560 650 Z" fill="#efe6d2"/>` +
    `<g fill="#9a8a6a"><ellipse cx="160" cy="700" rx="30" ry="14"/><ellipse cx="1000" cy="760" rx="26" ry="12"/>` +
    `<ellipse cx="1290" cy="560" rx="20" ry="10"/></g>` +
    `<rect y="110" width="${PAGE.w}" height="${PAGE.h - 110}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#5a4a30', 12, 1.8, 0.2) + grainDefs('grano', 0.25),
)

/** Una cresta de hielo para los paneles de las uves: luz y sombra. */
export const cresta = {
  hielo: shape(120, 100, '<path d="M0 100 L30 40 L48 58 L70 6 L92 50 L104 36 L120 100 Z"/>'),
  sombra: shape(120, 100, '<path d="M70 6 L92 50 L104 36 L120 100 L80 100 L74 60 Z"/>'),
}

/** Mamut en tres láminas: cuerpo, pelo y colmillo. */
export const mamut = {
  cuerpo: shape(
    160,
    110,
    '<path d="M60 10 C90 2 124 8 138 26 C150 40 150 56 146 70 L146 108 H134 L132 78 L118 80 L116 108 H104 L102 80 C90 82 78 82 68 80 L66 108 H54 L52 78 C46 76 42 72 40 66 C34 74 32 86 36 96 C38 102 32 106 28 100 C22 90 22 74 28 62 C18 66 8 62 4 54 C14 56 24 52 30 44 C34 26 44 14 60 10 Z"/>',
  ),
  pelo: shape(
    160,
    110,
    '<path d="M62 14 C88 8 118 12 132 28 C140 38 142 52 140 66 L128 74 L120 64 L110 74 L100 64 L90 74 L80 64 L70 74 L60 64 L54 72 C46 58 46 30 62 14 Z"/>',
  ),
  colmillo: shape(160, 110, '<path d="M36 62 C20 70 16 86 26 98 C22 84 28 74 42 70 Z"/>'),
}

/** La boca de la cueva, dibujada en la solapa. */
export const cueva = shape(100, 70, '<path d="M0 70 C6 40 24 8 50 6 C76 8 94 40 100 70 Z"/>')
