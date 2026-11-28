import { OnPage, Paper, PrintedLayer, PullTab, useT, VFold } from 'pliego'
import { CambioDeColor } from '../fx/CambioDeColor'
import { Particles } from '../fx/Particles'
import cielo from '../printed/cielo-ceniza.svg?url'
import costa from '../printed/costa.svg?url'
import concha from '../shapes/concha.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/** Conchas vacías en el fondo del mar. */
const SHELLS: [number, number, number][] = [
  [0.48, 0.25, 15],
  [0.6, 0.05, -20],
  [0.52, -0.2, 40],
  [0.66, -0.38, 0],
]

/**
 * Pérmico–Triásico, hace 252 millones de años: la Gran Mortandad. Los
 * volcanes de Siberia (pliegues en V) echan CO₂ durante miles de años; al
 * tirar de la lengüeta del tiempo, el mar se apaga y quedan conchas vacías.
 * El paralelo con hoy se cuenta solo.
 */
export function Permico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={costa} side="right" />
      <VFold at={0.3} glueAngle={40} pieceAngle={70} base={0.18} height={0.22} color="#4a2c24" />
      <VFold at={-0.15} glueAngle={35} pieceAngle={65} base={0.14} height={0.18} color="#5e3a2c" />
      <VFold at={-0.5} glueAngle={40} pieceAngle={70} base={0.1} height={0.13} color="#4a2c24" />
      <PullTab side="right" at={-0.62} label={t('tab', 'permico')}>
        {/* El mar se apaga: de vivo a pardo. */}
        <CambioDeColor x={0.55} at={0} width={1.2} depth={0.5} from="#3f8f9a" to="#5b4a3a" />
      </PullTab>
      <OnPage side="right" lift={0.006}>
        {SHELLS.map(([x, at, turn]) => (
          <group key={`${x}:${at}`} position={[x, 0, at]} rotation={[0, (turn * Math.PI) / 180, 0]}>
            <Paper
              src={concha}
              width={0.05}
              anchor="center"
              depth={0.002}
              rotation={flat}
              color="#e8dcc2"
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
