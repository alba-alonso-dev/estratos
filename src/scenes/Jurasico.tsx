import {
  HandDrawn,
  Linked,
  ParallelFold,
  PopUp,
  PrintedLayer,
  PullTab,
  Sway,
  tentFold,
  useT,
  Valley,
} from 'pliego'
import { sauropodo } from '../art/cretacico'
import { Follaje } from '../art/Follaje'
import { areniscasJurasico, cieloJurasico, continentes } from '../art/jurasico'
import { Recorte } from '../art/Recorte'
import { helecho } from '../art/selvas'
import huellas from '../strokes/huellas.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const
/** Dónde está Pangea en la página de abajo, antes de abrirse. */
const PANGEA = { x: 0.55, at: -0.3 }

/** Cada trozo de Pangea: desde dónde sale, hasta dónde se aleja, su tamaño y su verde. */
const TROZOS = [
  { from: [-0.03, 0.04], to: [-0.11, 0.15], width: 0.13, tierra: '#6f8a3c' },
  { from: [0.05, 0], to: [0.13, 0.08], width: 0.1, tierra: '#7d9444' },
  { from: [0, -0.06], to: [0.02, -0.17], width: 0.11, tierra: '#5f7a34' },
] as const

/**
 * Triásico–Jurásico, de hace 252 a 143 millones de años. Areniscas rojas
 * de dunas antiguas, un bosque de helechos en capas (una tienda pequeña en
 * el valle de la grande), un saurópodo y huellas que se dibujan solas. La
 * lengüeta separa los trozos de Pangea: nada es fijo.
 */
export function Jurasico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloJurasico} side="left" parallax={0.01} />
      <PrintedLayer src={areniscasJurasico} side="right" parallax={0.01} />
      <PopUp x={-0.22} at={-0.1}>
        <Recorte
          width={0.62}
          laminas={[
            { src: sauropodo.cuerpo, color: '#6a5a3a' },
            { src: sauropodo.vientre, color: '#a8946a' },
          ]}
        />
      </PopUp>
      <ParallelFold {...tentFold(0.12, 0.2)} at={0.3} width={0.5} color="#3f6a2c">
        <Follaje width={0.5} height={0.24} fondo="#3f6a2c" hojas="#7aa04a" />
        <Valley side="right">
          <ParallelFold {...tentFold(0.05, 0.09)} width={0.3} color="#5f8a3c">
            <Follaje width={0.3} height={0.12} fondo="#5f8a3c" hojas="#9ab85a" />
          </ParallelFold>
        </Valley>
      </ParallelFold>
      {[-0.5, -0.32].map((at, i) => (
        <PopUp key={at} x={0.16 + i * 0.04} at={at} angle={85}>
          <Sway amplitude={2} period={4 + i}>
            <Recorte height={0.2 - i * 0.04} laminas={[{ src: helecho, color: '#3f6a2c' }]} />
          </Sway>
        </PopUp>
      ))}
      {/* Tinta clara sobre el suelo rojo, para que se vea. */}
      <HandDrawn
        src={huellas}
        x={0.4}
        at={0.25}
        width={0.4}
        rotate={-8}
        color="#f4ead5"
        lineWidth={0.007}
        reveal
      />
      <PullTab side="right" at={-0.62} label={t('tab', 'jurasico')}>
        {TROZOS.map((trozo, i) => (
          <Linked
            key={i}
            from={[PANGEA.x + trozo.from[0], 0.001, PANGEA.at + trozo.from[1]]}
            to={[PANGEA.x + trozo.to[0], 0.001, PANGEA.at + trozo.to[1]]}
          >
            <Recorte
              rotation={flat}
              position={[0, 0, 0]}
              width={trozo.width}
              depth={0.0015}
              laminas={[
                { src: continentes[i]!.costa, color: '#d9c48a' },
                { src: continentes[i]!.tierra, color: trozo.tierra },
              ]}
            />
          </Linked>
        ))}
      </PullTab>
    </>
  )
}
