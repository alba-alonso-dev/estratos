import { OnPanel } from 'pliego'
import { follaje } from './selvas'
import { Recorte } from './Recorte'

/** En el panel de una tienda: lo que se pega sube por el panel, de cara al lector. */
const onPanel = [0, 0, -Math.PI / 2] as const

/**
 * Una fila de matas de follaje que cubre todo el ancho del panel de una
 * tienda y sobresale por arriba: así la tienda se lee como una loma de
 * selva y no como un panel de color.
 */
export function Follaje({
  width,
  height,
  fondo,
  hojas,
  side = 'right',
  formas = follaje,
}: {
  /** Ancho del panel, a lo largo del lomo. */
  width: number
  /** Alto de las matas (mejor algo más que el panel). */
  height: number
  fondo: string
  hojas: string
  side?: 'left' | 'right'
  /** Las dos láminas de cada mata (por defecto, follaje de selva). */
  formas?: { fondo: string; hojas: string }
}) {
  // Cada mata mide unas 1,8 veces su alto de ancho; se solapan un poco.
  const each = height * 1.75
  const count = Math.max(1, Math.round(width / (each * 0.8)))
  const step = count > 1 ? (width - each) / (count - 1) : 0
  return (
    <OnPanel side={side}>
      {Array.from({ length: count }, (_, i) => (
        <Recorte
          key={i}
          rotation={onPanel}
          // Las del centro, un poco más altas y por delante.
          position={[0, -width / 2 + each / 2 + i * step, 0.004 + (i % 2) * 0.003]}
          height={height * (i % 2 ? 1.08 : 0.94)}
          laminas={[
            { src: formas.fondo, color: fondo },
            { src: formas.hojas, color: hojas },
          ]}
        />
      ))}
    </OnPanel>
  )
}
