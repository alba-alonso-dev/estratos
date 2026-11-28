import { useBook, useBookStore } from 'pliego'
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

  return (
    <nav className={className} aria-label="Corte geológico: salta a una capa">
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
      <div className="gauge-needle" style={{ top: `${gaugeOffset(position) * 100}%` }}>
        <p aria-live="polite">
          {open ? (
            <>
              <strong>{open.name}</strong>
              <span>{formatRange(open)}</span>
            </>
          ) : (
            <strong>Superficie</strong>
          )}
        </p>
      </div>
    </nav>
  )
}
