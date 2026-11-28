/**
 * Temblor y fogonazo de todo el lienzo, para el impacto del asteroide.
 * Se hace con la Web Animations API sobre el elemento del lienzo: no toca la
 * cámara, que la lleva pliego. No hace nada si se prefiere menos movimiento.
 */
export function sacudida(selector = '.canvas'): void {
  if (typeof document === 'undefined') return
  if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
  const canvas = document.querySelector<HTMLElement>(selector)
  if (!canvas?.animate) return
  canvas.animate(
    [
      { transform: 'translate(0, 0)', filter: 'brightness(1)' },
      { transform: 'translate(-6px, 3px)', filter: 'brightness(2.4)', offset: 0.08 },
      { transform: 'translate(5px, -4px)', filter: 'brightness(1.8)', offset: 0.2 },
      { transform: 'translate(-4px, 2px)', filter: 'brightness(1.4)', offset: 0.35 },
      { transform: 'translate(3px, -1px)', filter: 'brightness(1.15)', offset: 0.55 },
      { transform: 'translate(0, 0)', filter: 'brightness(1)' },
    ],
    { duration: 900, easing: 'ease-out' },
  )
}
