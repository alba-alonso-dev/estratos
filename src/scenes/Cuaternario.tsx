import { Flap, OnPage, Paper, PopUp, PrintedLayer, useT, VFold } from 'pliego'
import { Particles } from '../fx/Particles'
import cielo from '../printed/cielo-hielo.svg?url'
import tundra from '../printed/tundra.svg?url'
import cueva from '../shapes/cueva.svg?raw'
import mamut from '../shapes/mamut.svg?raw'
import mano from '../shapes/mano.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/** Dónde está la cueva en la página de abajo. */
const CAVE = { x: 0.6, at: -0.42 }

/**
 * Cuaternario, desde hace 2,58 millones de años. Crestas de glaciar
 * (pliegues en V de pie), un mamut y una cueva: al levantar la solapa de
 * la entrada aparece una mano en ocre. Somos recién llegados.
 */
export function Cuaternario() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={tundra} side="right" />
      <VFold at={0.4} glueAngle={35} pieceAngle={90} base={0.16} height={0.32} color="#e6eef2" />
      <VFold at={-0.1} glueAngle={30} pieceAngle={90} base={0.12} height={0.24} color="#d3e1e8" />
      <PopUp x={0.32} at={0.12} angle={88}>
        <Paper src={mamut} width={0.34} color="#6b4a32" />
      </PopUp>
      {/* Bajo la solapa (y sobre lo impreso): la mano pintada en la pared de la cueva. */}
      <OnPage side="right" lift={0.005}>
        <group position={[CAVE.x, 0, CAVE.at]}>
          <Paper
            src={mano}
            height={0.09}
            anchor="center"
            depth={0.001}
            rotation={flat}
            color="#b5543c"
          />
        </group>
      </OnPage>
      <Flap
        side="right"
        x={CAVE.x}
        at={CAVE.at}
        width={0.24}
        height={0.22}
        label={t('flap', 'cuaternario')}
        color="#8c8478"
      >
        <Paper
          src={cueva}
          width={0.14}
          anchor="center"
          depth={0.002}
          rotation={flat}
          color="#3b3530"
        />
      </Flap>
      {/* Nieve cayendo. */}
      <Particles
        motion="fall"
        count={140}
        x={[-0.85, 0.85]}
        y={[0.02, 0.65]}
        z={[-0.7, 0.7]}
        speed={0.06}
        size={0.026}
        color="#ffffff"
      />
    </>
  )
}
