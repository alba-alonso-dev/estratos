import { useBook, useBookStore } from 'pliego'
import type { CSSProperties } from 'react'
import { formatRange, gaugeOffset } from '../data/ages'
import { relativeThickness, STRATA } from '../data/strata'

/**
 * Indicador de profundidad y mini-corte geológico: las franjas del canto en
 * vertical, cada una un botón para saltar a su capa, y una aguja que baja
 * mientras pasas las hojas.
 */
export function DepthGauge({ className }: { className?: string }) {
  const { current, goTo } = useBook()
  // La posición cambia en cada fotograma mientras gira una hoja: la aguja la sigue.
  const position = useBookStore((s) => s.position)
  const open = current > 0 ? STRATA[current - 1] : undefined

  // La aguja va por una variable CSS: en vertical (escritorio) es `top`; en
  // el móvil el corte se tumba y pasa a ser `left`.
  const style = { '--offset': gaugeOffset(position) } as CSSProperties

  return (
    <nav className={className} aria-label="Corte geológico: salta a una capa" style={style}>
      <ol className="gauge-strata">
        {STRATA.map((stratum, i) => (
          <li key={stratum.id} style={{ flexGrow: relativeThickness(stratum) }}>
            <button
              type="button"
              style={{ background: stratum.color }}
              aria-current={current === i + 1 ? 'page' : undefined}
              aria-label={`${stratum.name}, ${formatRange(stratum)}`}
              title={stratum.name}
              onClick={() => goTo(i + 1)}
            />
          </li>
        ))}
      </ol>
      <div className="gauge-needle" aria-hidden="true" />
      <p className="gauge-label" aria-live="polite">
        {open ? (
          <>
            <strong>{open.name}</strong>
            <span>{formatRange(open)}</span>
          </>
        ) : (
          <strong>Superficie</strong>
        )}
      </p>
    </nav>
  )
}
