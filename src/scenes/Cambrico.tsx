import {
  Bob,
  Flap,
  OnPage,
  Paper,
  ParallelFold,
  PopUp,
  PrintedLayer,
  Sway,
  tentFold,
  useT,
  Valley,
} from 'pliego'
import lecho from '../printed/lecho-cambrico.svg?url'
import mar from '../printed/mar-cambrico.svg?url'
import anomalocaris from '../shapes/anomalocaris.svg?raw'
import esponja from '../shapes/esponja.svg?raw'
import hallucigenia from '../shapes/hallucigenia.svg?raw'
import trilobites from '../shapes/trilobites.svg?raw'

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

/**
 * Cámbrico, hace unos 539 millones de años: la explosión de la vida. Un
 * fondo marino en capas con esponjas, trilobites y *Anomalocaris*. La
 * solapa lleva a *Hallucigenia* del revés, como se reconstruyó en 1977;
 * al levantarla aparece como era de verdad.
 */
export function Cambrico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={mar} side="left" />
      <PrintedLayer src={lecho} side="right" />
      <ParallelFold {...tentFold(0.1, 0.15)} at={0.2} width={0.7} color="#6b7559">
        <Valley side="right">
          <ParallelFold {...tentFold(0.04, 0.08)} width={0.4} color="#8a9470" />
        </Valley>
      </ParallelFold>
      <PopUp x={-0.2} at={-0.3}>
        <Sway amplitude={4} period={3.5}>
          <Paper src={esponja} height={0.22} color="#c98b5a" />
        </Sway>
      </PopUp>
      <PopUp x={-0.22} at={0.45}>
        <Bob amplitude={0.02} period={3}>
          <Paper src={anomalocaris} width={0.32} position={[0, 0.22, 0]} color="#8a4a3a" />
        </Bob>
      </PopUp>
      <OnPage side="right" lift={0.005}>
        {TRILOBITES.map(([x, at, turn]) => (
          <group key={`${x}:${at}`} position={[x, 0, at]} rotation={[0, (turn * Math.PI) / 180, 0]}>
            <Paper
              src={trilobites}
              height={0.08}
              anchor="center"
              depth={0.002}
              rotation={flat}
              color="#4a4a3a"
            />
          </group>
        ))}
        {/* Bajo la solapa: Hallucigenia como era (las patas abajo). */}
        <group position={[HALLUCIGENIA.x, 0, HALLUCIGENIA.at]}>
          <Paper
            src={hallucigenia}
            width={0.2}
            anchor="center"
            depth={0.002}
            rotation={flat}
            color="#b5543c"
          />
        </group>
      </OnPage>
      <Flap
        side="right"
        x={HALLUCIGENIA.x}
        at={HALLUCIGENIA.at}
        width={0.22}
        height={0.3}
        label={t('flap', 'cambrico')}
        color="#e8dcc2"
      >
        <Paper
          src={hallucigenia}
          width={0.18}
          anchor="center"
          depth={0.002}
          rotation={upsideDown}
          color="#8a7a6a"
        />
      </Flap>
    </>
  )
}
