import { hashSeed, seededRandom } from 'pliego'

/** Puntos de grano [x, y, radio, opacidad], siempre los mismos para el mismo texto. */
export function seedNoise(
  text: string,
  width: number,
  height: number,
  count: number,
): [number, number, number, number][] {
  const random = seededRandom(hashSeed(text))
  return Array.from({ length: count }, () => [
    random() * width,
    random() * height,
    1 + random() * 3.5,
    0.25 + random() * 0.6,
  ])
}
