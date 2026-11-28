import {
  FloatingLayer,
  Linked,
  OnPanel,
  Paper,
  ParallelFold,
  PopUp,
  PrintedLayer,
  PullTab,
  tentFold,
  useT,
} from 'pliego'
import { chimenea, cieloAntropoceno, edificio, sueloAntropoceno } from '../art/antropoceno'
import { Recorte } from '../art/Recorte'
import { Particles } from '../fx/Particles'
import hueso from '../shapes/hueso.svg?raw'
import lata from '../shapes/lata.svg?raw'

/**
 * Piezas tumbadas sobre el papel (los movibles son planos, como en un
 * libro) y giradas para leerse de frente con la bisagra arriba.
 */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/** En el panel de una tienda: lo que se pega sube por el panel, de cara al lector. */
const onPanel = [0, 0, -Math.PI / 2] as const

/** Un edificio con las ventanas encendidas. */
const bloque = (color: string) => [
  { src: edificio.bloque, color },
  { src: edificio.ventanas, color: '#f2c27a' },
]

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
      <PrintedLayer src={cieloAntropoceno} side="left" parallax={0.01} />
      <PrintedLayer src={sueloAntropoceno} side="right" parallax={0.01} />
      {/* Una chimenea detrás de la ciudad. */}
      <PopUp x={-0.24} at={0.42}>
        <Recorte height={0.36} laminas={[{ src: chimenea, color: '#4a4541' }]} />
      </PopUp>
      <FloatingLayer distance={0.15} height={0.07} width={1.25} color="#8f8a84">
        <ParallelFold {...tentFold(0.04, 0.1)} at={-0.32} width={0.34} color="#a39d96">
          <OnPanel side="right">
            <Recorte
              rotation={onPanel}
              position={[0.005, 0, 0.004]}
              height={0.24}
              laminas={bloque('#5d5752')}
            />
          </OnPanel>
        </ParallelFold>
        <ParallelFold {...tentFold(0.05, 0.12)} at={0.05} width={0.3} color="#b0a9a1">
          <OnPanel side="right">
            <Recorte
              rotation={onPanel}
              position={[0.005, 0, 0.004]}
              height={0.3}
              laminas={bloque('#6e6964')}
            />
          </OnPanel>
        </ParallelFold>
        <ParallelFold {...tentFold(0.03, 0.07)} at={0.36} width={0.26} color="#a39d96">
          <OnPanel side="right">
            <Recorte
              rotation={onPanel}
              position={[0.005, 0, 0.004]}
              height={0.18}
              laminas={bloque('#4f4a46')}
            />
          </OnPanel>
        </ParallelFold>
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
