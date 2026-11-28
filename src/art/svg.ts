/**
 * Kit de ilustración: SVG generados desde código con el mismo lenguaje
 * visual en todas las capas (grano de papel, tramas de puntos, degradados
 * y bandas de roca). Se imprimen con `<PrintedLayer>` como imágenes.
 */

/** Tamaño de las ilustraciones de página, tal como las ve el lector (ancho × alto). */
export const PAGE = { w: 1400, h: 900 }

/** Un SVG como URL de datos, listo para `<PrintedLayer src>`. */
export function svgUrl(body: string, defs = '', size = PAGE): string {
  const svg =
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size.w}" height="${size.h}" ` +
    `viewBox="0 0 ${size.w} ${size.h}"><defs>${defs}</defs>${body}</svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

/** Un SVG suelto (para `<Paper src>`), con su propio viewBox. */
export function shape(w: number, h: number, paths: string): string {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}">${paths}</svg>`
}

/** Filtro de grano de papel: ruido fino que oscurece y aclara un poco. */
export function grainDefs(id = 'grano', strength = 0.18): string {
  return (
    `<filter id="${id}" x="0" y="0" width="100%" height="100%">` +
    `<feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="2" seed="7" result="n"/>` +
    `<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 ${strength} 0"/>` +
    `<feComposite in2="SourceGraphic" operator="in"/>` +
    `</filter>`
  )
}

/** Capa de grano sobre todo el dibujo (usa el filtro de `grainDefs`). */
export function grain(id = 'grano', size = PAGE): string {
  return `<rect width="${size.w}" height="${size.h}" fill="#000" filter="url(#${id})"/>`
}

/** Trama de puntos (semitono) de un color, para sombras y texturas. */
export function dotsDefs(id: string, color: string, gap = 14, r = 2.2, opacity = 0.35): string {
  return (
    `<pattern id="${id}" width="${gap}" height="${gap}" patternUnits="userSpaceOnUse" ` +
    `patternTransform="rotate(30)"><circle cx="${gap / 2}" cy="${gap / 2}" r="${r}" ` +
    `fill="${color}" fill-opacity="${opacity}"/></pattern>`
  )
}

/** Degradado vertical entre varios colores. */
export function vgradDefs(id: string, stops: [number, string][]): string {
  const s = stops.map(([o, c]) => `<stop offset="${o}" stop-color="${c}"/>`).join('')
  return `<linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1">${s}</linearGradient>`
}

/** Degradado radial (luz suave, como un foco o un sol). */
export function glowDefs(id: string, color: string, opacity = 0.7): string {
  return (
    `<radialGradient id="${id}"><stop offset="0" stop-color="${color}" stop-opacity="${opacity}"/>` +
    `<stop offset="1" stop-color="${color}" stop-opacity="0"/></radialGradient>`
  )
}

/**
 * Bandas de roca: franjas horizontales onduladas entre `top` y el fondo,
 * alternando los tonos dados. Es la textura de las páginas de abajo: el
 * suelo de cada capa visto en corte.
 */
export function bands(top: number, tones: string[], seed = 1, size = PAGE): string {
  let y = top
  let k = 0
  let out = ''
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  while (y < size.h) {
    const h = 40 + rnd() * 110
    const wave = (yy: number) => {
      const a = 6 + rnd() * 14
      const pts: string[] = []
      for (let x = 0; x <= size.w; x += 100) {
        pts.push(`${x},${(yy + Math.sin(x / 180 + k + rnd()) * a).toFixed(1)}`)
      }
      return pts
    }
    const upper = wave(y)
    const lower = wave(y + h).reverse()
    out += `<polygon points="${[...upper, ...lower].join(' ')}" fill="${tones[k % tones.length]}"/>`
    y += h
    k++
  }
  return out
}

/** Una silueta de colinas a lo ancho, desde `y` hacia abajo. */
export function hills(y: number, amp: number, color: string, seed = 1, size = PAGE): string {
  let s = seed
  const rnd = () => {
    s = (s * 9301 + 49297) % 233280
    return s / 233280
  }
  let d = `M0 ${size.h} L0 ${y}`
  for (let x = 0; x <= size.w; x += 140) {
    const cx = x + 70
    d += ` Q${cx} ${(y - amp * (0.4 + rnd())).toFixed(1)} ${x + 140} ${(y + (rnd() - 0.5) * amp * 0.4).toFixed(1)}`
  }
  d += ` L${size.w} ${size.h} Z`
  return `<path d="${d}" fill="${color}"/>`
}
