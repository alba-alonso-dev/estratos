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

/** Cielo de tarde con colinas lejanas, para la página de arriba. */
export const cieloSuperficie = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="url(#cielo)"/>` +
    `<circle cx="1050" cy="520" r="320" fill="url(#sol)"/>` +
    `<circle cx="1050" cy="520" r="70" fill="#fbe3b0"/>` +
    hills(640, 90, '#a9b98a', 3) +
    hills(700, 70, '#8ea66c', 5) +
    `<rect y="560" width="${PAGE.w}" height="${PAGE.h - 560}" fill="url(#puntos)"/>` +
    hills(780, 50, '#6f8f3a', 8) +
    grain(),
  vgradDefs('cielo', [
    [0, '#e9d8b8'],
    [0.55, '#f2cf9c'],
    [1, '#e8b98a'],
  ]) +
    glowDefs('sol', '#fff1c8', 0.75) +
    dotsDefs('puntos', '#4f6a2e', 16, 2.4, 0.25) +
    grainDefs(),
)

/**
 * El suelo en corte, para la página de abajo: hierba arriba, tierra en
 * bandas, raíces, una tubería y piedras.
 */
export const subsueloSuperficie = svgUrl(
  `<rect width="${PAGE.w}" height="${PAGE.h}" fill="#6b4a2e"/>` +
    bands(70, ['#7a5434', '#6b4a2e', '#80603c', '#5d3f27', '#74513a'], 4) +
    `<rect width="${PAGE.w}" height="80" fill="#5f7f34"/>` +
    `<path d="M0 80 Q 60 96 120 80 T 240 80 T 360 80 T 480 80 T 600 80 T 720 80 T 840 80 T 960 80 T 1080 80 T 1200 80 T 1320 80 T 1440 80 V 60 H 0 Z" fill="#5f7f34"/>` +
    // Raíces: trazos que bajan desde la hierba y se abren.
    `<g fill="none" stroke="#3b2618" stroke-linecap="round">` +
    `<path stroke-width="12" d="M330 80 C 340 170 300 230 320 330 C 330 380 300 430 310 480"/>` +
    `<path stroke-width="7" d="M325 160 C 380 200 430 210 470 270"/>` +
    `<path stroke-width="6" d="M318 260 C 260 300 230 310 200 370"/>` +
    `<path stroke-width="4" d="M312 400 C 350 430 370 460 380 510"/>` +
    `<path stroke-width="10" d="M980 80 C 990 160 1030 230 1010 320 C 1000 370 1040 420 1030 470"/>` +
    `<path stroke-width="6" d="M985 170 C 930 200 900 250 860 270"/>` +
    `<path stroke-width="5" d="M1012 290 C 1070 320 1100 330 1140 390"/>` +
    `</g>` +
    // La tubería y su brillo.
    `<rect x="0" y="590" width="${PAGE.w}" height="46" fill="#4d4a47"/>` +
    `<rect x="0" y="598" width="${PAGE.w}" height="9" fill="#8c8781"/>` +
    `<g fill="#3b3836"><rect x="420" y="578" width="34" height="70" rx="5"/><rect x="900" y="578" width="34" height="70" rx="5"/></g>` +
    // Piedras.
    `<g fill="#9a8466">` +
    `<ellipse cx="180" cy="720" rx="34" ry="18"/><ellipse cx="610" cy="780" rx="22" ry="12"/>` +
    `<ellipse cx="760" cy="470" rx="28" ry="14"/><ellipse cx="1240" cy="700" rx="40" ry="20"/>` +
    `<ellipse cx="1120" cy="820" rx="18" ry="10"/>` +
    `</g>` +
    `<rect y="80" width="${PAGE.w}" height="${PAGE.h - 80}" fill="url(#puntos)"/>` +
    grain(),
  dotsDefs('puntos', '#2a1b10', 12, 1.8, 0.22) + grainDefs('grano', 0.25),
)

/** Árbol en tres láminas: tronco, copa y la luz de la copa. */
export const arbol = {
  tronco: shape(
    100,
    150,
    '<path d="M44 150 L46 96 C40 88 30 84 24 80 L28 76 C36 80 42 84 47 88 L48 70 L53 70 L53 90 C58 84 66 80 74 78 L76 82 C68 86 60 92 56 98 L57 150 Z"/>',
  ),
  copa: shape(
    100,
    150,
    '<path d="M50 6 C66 4 80 14 82 28 C96 32 100 48 92 60 C98 74 88 90 72 90 C64 100 44 100 36 92 C20 94 6 82 10 68 C0 58 4 40 18 34 C18 18 34 6 50 6 Z"/>',
  ),
  luz: shape(
    100,
    150,
    '<path d="M44 16 C56 14 66 22 66 32 C76 36 78 48 70 54 C60 58 48 52 44 44 C34 46 26 38 30 30 C30 22 36 16 44 16 Z"/>',
  ),
}

/** Una persona de pie, de espaldas al libro, mirando el paisaje. */
export const persona = {
  cuerpo: shape(
    40,
    100,
    '<path d="M20 2 C27 2 31 8 31 14 C31 20 27 25 20 25 C13 25 9 20 9 14 C9 8 13 2 20 2 Z M8 30 C12 27 28 27 32 30 L36 60 L31 61 L29 46 L29 100 L22 100 L21 68 L19 68 L18 100 L11 100 L11 46 L9 61 L4 60 Z"/>',
  ),
  abrigo: shape(40, 100, '<path d="M8 30 C12 27 28 27 32 30 L34 62 L6 62 Z"/>'),
}

/** Una mata de hierba alta, para el borde de la plataforma. */
export const mata = shape(
  60,
  40,
  '<path d="M0 40 L8 12 L12 40 L18 4 L22 40 L28 14 L32 40 L38 2 L42 40 L48 16 L52 40 L58 8 L60 40 Z"/>',
)
