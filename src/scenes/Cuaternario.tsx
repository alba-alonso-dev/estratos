import { Flap, OnPage, OnPanel, Paper, PopUp, PrintedLayer, useT, VFold } from 'pliego'
import { cieloCuaternario, cresta, cueva, mamut, tundraCuaternario } from '../art/cuaternario'
import { Recorte } from '../art/Recorte'
import { Particles } from '../fx/Particles'
import mano from '../shapes/mano.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/** Dónde está la cueva en la página de abajo. */
const CAVE = { x: 0.6, at: -0.42 }

/**
 * Una cresta de hielo pegada en los dos paneles de una uve, más alta que
 * el panel: su silueta sobresale por arriba, como en un pop-up de verdad.
 */
function Crestas({ base, height }: { base: number; height: number }) {
  const laminas = [
    { src: cresta.hielo, color: '#f4f7f8' },
    { src: cresta.sombra, color: '#b9cbd6' },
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
 * Cuaternario, desde hace 2,58 millones de años. Crestas de glaciar
 * (pliegues en V de pie), un mamut y una cueva: al levantar la solapa de
 * la entrada aparece una mano en ocre. Somos recién llegados.
 */
export function Cuaternario() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloCuaternario} side="left" parallax={0.01} />
      <PrintedLayer src={tundraCuaternario} side="right" parallax={0.01} />
      <VFold at={0.36} glueAngle={14} pieceAngle={90} base={0.22} height={0.3} color="#e8eef2">
        <Crestas base={0.22} height={0.4} />
      </VFold>
      <VFold at={-0.22} glueAngle={14} pieceAngle={90} base={0.18} height={0.24} color="#e8eef2">
        <Crestas base={0.18} height={0.32} />
      </VFold>
      <PopUp x={0.32} at={0.12} angle={88}>
        <Recorte
          width={0.36}
          laminas={[
            { src: mamut.cuerpo, color: '#5a3a26' },
            { src: mamut.pelo, color: '#7a5034' },
            { src: mamut.colmillo, color: '#efe6d2' },
          ]}
        />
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
          width={0.16}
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
