import { Linked, Paper, ParallelFold, PopUp, PrintedLayer, PullTab, tentFold, useT } from 'pliego'
import { Impact } from '../fx/Impact'
import asteroide from '../shapes/asteroide.svg?raw'
import sauropodo from '../shapes/sauropodo.svg?raw'
import trex from '../shapes/trex.svg?raw'
import cielo from '../printed/cielo-cretacico.svg?url'
import creta from '../printed/creta.svg?url'

/** Dónde cae el asteroide, en el horizonte del fondo. */
const IMPACT: [number, number, number] = [-0.32, 0.002, -0.35]

/**
 * Límite K-Pg, hace 66 millones de años. Arriba, una línea fina de iridio;
 * abajo, dinosaurios mirando al cielo. Una colina de cartulina (un pliegue
 * en tienda) los separa del fondo. Al tirar de la lengüeta cae el asteroide.
 */
export function KPg() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={creta} side="right" />
      <ParallelFold {...tentFold(0.1, 0.16)} at={0.05} width={0.9} color="#a7a05a" />
      <PopUp x={0.3} at={0.35} angle={88}>
        <Paper src={sauropodo} width={0.42} color="#6f7d4e" />
      </PopUp>
      <PopUp x={0.34} at={-0.3} angle={88}>
        <Paper src={trex} width={0.22} color="#8a5a3a" />
      </PopUp>
      <PullTab side="right" at={-0.55} label={t('tab', 'k-pg')}>
        <Linked from={[-0.75, 0.6, 0.2]} to={[IMPACT[0], 0.02, IMPACT[2]]}>
          {/* De cara al lector, como las piezas pop-up con la bisagra arriba. */}
          <Paper
            src={asteroide}
            width={0.08}
            anchor="center"
            rotation={[0, Math.PI / 2, 0]}
            color="#4a4038"
          />
        </Linked>
        <Impact position={IMPACT} />
      </PullTab>
    </>
  )
}
