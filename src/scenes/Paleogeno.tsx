import { OnPage, Paper, ParallelFold, PopUp, PrintedLayer, Sway, tentFold, useT } from 'pliego'
import { Termometro } from '../fx/Termometro'
import cielo from '../printed/artico-calido.svg?url'
import suelo from '../printed/selva-suelo.svg?url'
import cocodrilo from '../shapes/cocodrilo.svg?raw'
import palmera from '../shapes/palmera.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/**
 * Paleógeno, hace 56 millones de años: el último gran calentamiento (PETM).
 * Selva tropical en el Ártico: palmeras y cocodrilos donde hoy hay hielo.
 * La selva son dos pliegues en tienda, uno delante de otro. La rueda
 * termómetro sube la temperatura.
 */
export function Paleogeno() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={suelo} side="right" />
      <PopUp x={-0.2} at={0.4}>
        <Sway amplitude={3} period={4}>
          <Paper src={palmera} height={0.42} color="#4f7a34" />
        </Sway>
      </PopUp>
      <PopUp x={-0.22} at={-0.05}>
        <Sway amplitude={3} period={4.6} phase={1}>
          <Paper src={palmera} height={0.34} color="#5f8a3c" />
        </Sway>
      </PopUp>
      <ParallelFold {...tentFold(0.12, 0.2)} at={0.15} width={0.8} color="#3f6a34" />
      <ParallelFold {...tentFold(0.06, 0.12)} at={-0.35} width={0.4} color="#6f9a44" />
      <OnPage side="right" lift={0.005}>
        <group position={[0.5, 0, 0.3]}>
          <Paper
            src={cocodrilo}
            width={0.26}
            anchor="center"
            depth={0.002}
            rotation={flat}
            color="#4e5a2e"
          />
        </group>
      </OnPage>
      <Termometro x={0.58} at={-0.42} radius={0.15} label={t('wheel', 'paleogeno')} />
    </>
  )
}
