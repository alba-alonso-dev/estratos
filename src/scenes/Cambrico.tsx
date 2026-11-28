import {
  Bob,
  Flap,
  OnPage,
  ParallelFold,
  PopUp,
  PrintedLayer,
  Sway,
  tentFold,
  useT,
  Valley,
} from 'pliego'
import { Follaje } from '../art/Follaje'
import {
  anomalocaris,
  arrecife,
  esponja,
  hallucigenia,
  lechoCambrico,
  marCambrico,
  trilobites,
} from '../art/precambrico'
import { Recorte } from '../art/Recorte'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const
/** Lo mismo, pero del revés: como se reconstruyó al principio. */
const upsideDown = [-Math.PI / 2, 0, -Math.PI / 2] as const

const HALLUCIGENIA = { x: 0.6, at: -0.35 }
const TRILOBITES: [number, number, number][] = [
  [0.45, 0.4, 20],
  [0.62, 0.22, -30],
  [0.38, 0.05, 70],
]

const hallucigeniaLaminas = (cuerpo: string, espinas: string) => [
  { src: hallucigenia.cuerpo, color: cuerpo },
  { src: hallucigenia.espinas, color: espinas },
]

/**
 * Cámbrico, hace unos 539 millones de años: la explosión de la vida. Un
 * arrecife de esponjas en capas (una tienda en el valle de otra), rayos de
 * sol en el agua, trilobites y *Anomalocaris*. La solapa lleva a
 * *Hallucigenia* del revés, como se reconstruyó en 1977; al levantarla
 * aparece como era.
 */
export function Cambrico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={marCambrico} side="left" parallax={0.01} />
      <PrintedLayer src={lechoCambrico} side="right" />
      <ParallelFold {...tentFold(0.1, 0.15)} at={0.2} width={0.7} color="#4f6a5a">
        <Follaje width={0.7} height={0.2} fondo="#4f6a5a" hojas="#c98b5a" formas={arrecife} />
        <Valley side="right">
          <ParallelFold {...tentFold(0.04, 0.08)} width={0.4} color="#6a8a6a">
            <Follaje width={0.4} height={0.11} fondo="#6a8a6a" hojas="#e0a070" formas={arrecife} />
          </ParallelFold>
        </Valley>
      </ParallelFold>
      <PopUp x={-0.2} at={-0.3}>
        <Sway amplitude={4} period={3.5}>
          <Recorte
            height={0.24}
            laminas={[
              { src: esponja.cuerpo, color: '#c98b5a' },
              { src: esponja.luz, color: '#e8b080' },
              { src: esponja.boca, color: '#5a3a2a' },
            ]}
          />
        </Sway>
      </PopUp>
      <PopUp x={-0.22} at={0.45}>
        <Bob amplitude={0.02} period={3}>
          <Recorte
            width={0.34}
            position={[0, 0.22, 0]}
            laminas={[
              { src: anomalocaris.cuerpo, color: '#8a4a3a' },
              { src: anomalocaris.aletas, color: '#c0705a' },
              { src: anomalocaris.ojos, color: '#1f1612' },
            ]}
          />
        </Bob>
      </PopUp>
      <OnPage side="right" lift={0.005}>
        {TRILOBITES.map(([x, at, turn]) => (
          <group key={`${x}:${at}`} position={[x, 0, at]} rotation={[0, (turn * Math.PI) / 180, 0]}>
            <Recorte
              rotation={flat}
              height={0.08}
              depth={0.0015}
              laminas={[
                { src: trilobites.caparazon, color: '#4a4a3a' },
                { src: trilobites.segmentos, color: '#6a6a52' },
              ]}
            />
          </group>
        ))}
        {/* Bajo la solapa: Hallucigenia como era (las patas abajo). */}
        <group position={[HALLUCIGENIA.x, 0, HALLUCIGENIA.at]}>
          <Recorte
            rotation={flat}
            width={0.2}
            depth={0.0015}
            laminas={hallucigeniaLaminas('#b5543c', '#f2c27a')}
          />
        </group>
      </OnPage>
      <Flap
        side="right"
        x={HALLUCIGENIA.x}
        at={HALLUCIGENIA.at}
        width={0.24}
        height={0.32}
        label={t('flap', 'cambrico')}
        color="#d9cfb4"
      >
        <Recorte
          rotation={upsideDown}
          width={0.18}
          depth={0.0015}
          laminas={hallucigeniaLaminas('#8a7a6a', '#b8a888')}
        />
      </Flap>
    </>
  )
}
