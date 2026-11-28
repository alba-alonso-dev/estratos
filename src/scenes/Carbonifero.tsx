import {
  Bob,
  Paper,
  ParallelFold,
  PopUp,
  PrintedLayer,
  PullTab,
  tentFold,
  useT,
  Valley,
} from 'pliego'
import { Aplastar, type Arbol } from '../fx/Aplastar'
import cielo from '../printed/pantano.svg?url'
import turba from '../printed/turba.svg?url'
import libelula from '../shapes/libelula.svg?raw'
import licofita from '../shapes/licofita.svg?raw'

const ARBOLES: Arbol[] = [
  { x: 0.42, at: 0.4, height: 0.34, color: '#3f6a34' },
  { x: 0.5, at: 0.12, height: 0.28, color: '#4f7a3c' },
  { x: 0.44, at: -0.18, height: 0.36, color: '#355e2c' },
  { x: 0.52, at: -0.42, height: 0.3, color: '#4a7438' },
]

/**
 * Carbonífero, de hace 359 a 299 millones de años. Un bosque de licofitas
 * gigantes en capas y una libélula de 70 cm. Al tirar de la lengüeta, los
 * árboles se tumban y se convierten en una franja de carbón: el que
 * quemamos hoy. Tardó 60 millones de años en guardarse.
 */
export function Carbonifero() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={turba} side="right" />
      <ParallelFold {...tentFold(0.12, 0.22)} at={0.1} width={1} color="#2f5a2c">
        <Valley side="right">
          <ParallelFold {...tentFold(0.05, 0.1)} width={0.6} color="#4a7a3a" />
        </Valley>
      </ParallelFold>
      <PopUp x={-0.2} at={-0.2}>
        <Bob amplitude={0.02} period={2.4}>
          <Paper src={libelula} width={0.2} position={[0, 0.35, 0]} color="#3a5a6a" />
        </Bob>
      </PopUp>
      <PullTab side="right" at={-0.62} label={t('tab', 'carbonifero')}>
        <Aplastar src={licofita} arboles={ARBOLES} coal={{ x: 0.33, width: 1.1, depth: 0.36 }} />
      </PullTab>
    </>
  )
}
