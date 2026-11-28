import {
  FloatingLayer,
  Linked,
  Paper,
  ParallelFold,
  PopUp,
  PrintedLayer,
  PullTab,
  tentFold,
  useT,
} from 'pliego'
import { Particles } from '../fx/Particles'
import ciudad from '../shapes/ciudad.svg?raw'
import hueso from '../shapes/hueso.svg?raw'
import lata from '../shapes/lata.svg?raw'
import humo from '../printed/humo.svg?url'
import plastiglomerado from '../printed/plastiglomerado.svg?url'

/**
 * Piezas tumbadas sobre el papel (los movibles son planos, como en un
 * libro) y giradas para leerse de frente con la bisagra arriba.
 */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/**
 * Antropoceno, desde ~1950. Una losa de ciudad flota sobre la capa que
 * estamos escribiendo: roca con plástico fundido, hormigón y latas. Al
 * tirar de la lengüeta se excava y salen los «fósiles guía» de nuestra
 * época: una lata y un hueso de pollo.
 */
export function Antropoceno() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={humo} side="left" />
      <PrintedLayer src={plastiglomerado} side="right" parallax={0.01} />
      <PopUp x={-0.17} at={0}>
        <Paper src={ciudad} width={1.1} color="#6e6964" />
      </PopUp>
      <FloatingLayer distance={0.15} height={0.07} width={1.2} color="#a39d96">
        <ParallelFold {...tentFold(0.04, 0.1)} at={-0.3} width={0.3} color="#c9c2b8" />
        <ParallelFold {...tentFold(0.03, 0.07)} at={0.25} width={0.22} color="#b8b0a6" />
      </FloatingLayer>
      <PullTab side="right" at={-0.55} label={t('tab', 'antropoceno')}>
        <Linked from={[0.1, 0.001, 0.25]} to={[0.5, 0.001, 0.25]}>
          <Paper src={lata} height={0.12} anchor="center" rotation={flat} color="#c0392b" />
        </Linked>
        <Linked from={[0.1, 0.001, -0.1]} to={[0.56, 0.001, -0.1]} delay={0.35}>
          <Paper src={hueso} width={0.18} anchor="center" rotation={flat} color="#efe6d2" />
        </Linked>
      </PullTab>
      {/* Microplástico en el aire. */}
      <Particles
        motion="drift"
        count={60}
        x={[0.05, 0.8]}
        y={[0.04, 0.3]}
        z={[-0.65, 0.65]}
        speed={0.06}
        size={0.028}
        color={['#d94f3d', '#3a7bd5', '#f2b45a', '#5bb37a', '#e86aa6']}
      />
    </>
  )
}
