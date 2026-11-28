import { OnPage, OnPanel, PrintedLayer, PullTab, useT, VFold } from 'pliego'
import { concha, costaPermico, cieloPermico, volcan } from '../art/permico'
import { Recorte } from '../art/Recorte'
import { CambioDeColor } from '../fx/CambioDeColor'
import { Particles } from '../fx/Particles'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/** Conchas vacías en el fondo del mar: x, posición a lo largo del lomo y giro. */
const SHELLS: [number, number, number][] = [
  [0.48, 0.25, 15],
  [0.6, 0.05, -20],
  [0.52, -0.2, 40],
  [0.66, -0.38, 0],
  [0.4, 0.5, -60],
]

/** Un volcán recortado en los dos paneles de una uve, más alto que el panel. */
function Volcan({ base, height }: { base: number; height: number }) {
  const laminas = [
    { src: volcan.cono, color: '#2e1c18' },
    { src: volcan.coladas, color: '#e0602a' },
    { src: volcan.crater, color: '#ffb060' },
  ]
  return (
    <>
      {(['left', 'right'] as const).map((side) => (
        <OnPanel key={side} side={side}>
          <Recorte position={[base * 0.5, 0, 0.003]} height={height} laminas={laminas} />
        </OnPanel>
      ))}
    </>
  )
}

/**
 * Pérmico–Triásico, hace 252 millones de años: la Gran Mortandad. Los
 * volcanes de Siberia (pliegues en V con sus coladas de lava) echan CO₂
 * durante miles de años; al tirar de la lengüeta del tiempo, el mar se
 * apaga y quedan conchas vacías. El paralelo con hoy se cuenta solo.
 */
export function Permico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloPermico} side="left" parallax={0.01} />
      <PrintedLayer src={costaPermico} side="right" />
      <VFold at={0.3} glueAngle={14} pieceAngle={80} base={0.24} height={0.24} color="#2e1c18">
        <Volcan base={0.24} height={0.3} />
      </VFold>
      <VFold at={-0.2} glueAngle={14} pieceAngle={78} base={0.2} height={0.2} color="#2e1c18">
        <Volcan base={0.2} height={0.24} />
      </VFold>
      <PullTab side="right" at={-0.62} label={t('tab', 'permico')}>
        {/* El mar se apaga: de vivo a pardo. */}
        <CambioDeColor x={0.55} at={0} width={1.2} depth={0.5} from="#3f8f9a" to="#5b4a3a" waves />
      </PullTab>
      <OnPage side="right" lift={0.006}>
        {SHELLS.map(([x, at, turn]) => (
          <group key={`${x}:${at}`} position={[x, 0, at]} rotation={[0, (turn * Math.PI) / 180, 0]}>
            <Recorte
              rotation={flat}
              width={0.06}
              depth={0.0015}
              laminas={[
                { src: concha.valva, color: '#e8dcc2' },
                { src: concha.costillas, color: '#c9b898' },
              ]}
            />
          </group>
        ))}
      </OnPage>
      {/* Ceniza de los volcanes. */}
      <Particles
        motion="fall"
        count={110}
        x={[-0.85, 0.85]}
        y={[0.02, 0.6]}
        z={[-0.7, 0.7]}
        speed={0.035}
        size={0.024}
        color={['#6b6661', '#4a4541', '#8a8580']}
        seed={3}
      />
    </>
  )
}
