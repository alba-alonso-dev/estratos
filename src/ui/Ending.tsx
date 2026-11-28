import { useBook, useT, useTexts } from 'pliego'

/**
 * Contratapa (versión sencilla): al llegar al origen de la Tierra aparece el
 * mensaje final y un botón para volver a subir. El libro se cierra hoja a
 * hoja mientras la cámara sube por el canto (`onClimb`).
 *
 * Los tres gestos están pendientes de decidir; de momento, como preguntas.
 */
export function Ending({ className, onClimb }: { className?: string; onClimb?: () => void }) {
  const { current, count, goTo } = useBook()
  const t = useT()
  const texts = useTexts()
  if (count === 0 || current !== count) return null
  return (
    <section className={className} aria-labelledby="ending-title">
      <h2 id="ending-title">{t('endingTitle', '_')}</h2>
      <p>{t('endingText', '_')}</p>
      <ul>
        {texts('endingQuestions', '_').map((question) => (
          <li key={question}>{question}</li>
        ))}
      </ul>
      <button
        type="button"
        onClick={() => {
          goTo(0)
          onClimb?.()
        }}
      >
        {t('climb', '_')}
      </button>
    </section>
  )
}
