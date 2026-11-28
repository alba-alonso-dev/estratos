import { useBook } from 'pliego'

/**
 * Contratapa (versión sencilla): al llegar al origen de la Tierra aparece el
 * mensaje final y un botón para volver a subir. El libro se cierra hoja a
 * hoja mientras la cámara sube por el canto (`onClimb`).
 *
 * Los tres gestos están pendientes de decidir; de momento, como preguntas.
 */
export function Ending({ className, onClimb }: { className?: string; onClimb?: () => void }) {
  const { current, count, goTo } = useBook()
  if (count === 0 || current !== count) return null
  return (
    <section className={className} aria-labelledby="ending-title">
      <h2 id="ending-title">La próxima capa la escribes tú</h2>
      <p>
        Si el canto de este libro fuera a escala, nuestra capa no se vería: toda la historia humana
        cabe en el grosor de un papel.
      </p>
      <ul>
        <li>¿Qué compras y qué tiras?</li>
        <li>¿A quién votas?</li>
        <li>¿Con quién te juntas para cambiar algo?</li>
      </ul>
      <button
        type="button"
        onClick={() => {
          goTo(0)
          onClimb?.()
        }}
      >
        ↑ Subir a la superficie
      </button>
    </section>
  )
}
