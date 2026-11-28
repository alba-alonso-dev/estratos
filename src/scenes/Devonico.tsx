import { FloatingLayer, OnPage, Paper, PopUp, PrintedLayer, Sway } from 'pliego'
import { Causticas } from '../fx/Causticas'
import fondo from '../printed/fondo-marino.svg?url'
import orilla from '../printed/orilla.svg?url'
import arbol from '../shapes/archaeopteris.svg?raw'
import tiburon from '../shapes/tiburon.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

/**
 * Ordovícico–Devónico, de hace 487 a 359 millones de años. En la orilla,
 * los primeros árboles (~385 Ma); bajo la superficie del agua (una
 * plataforma flotante), un tiburón. Los tiburones ya llevaban unos 60
 * millones de años nadando cuando aparecieron los árboles.
 */
export function Devonico() {
  return (
    <>
      <PrintedLayer src={orilla} side="left" />
      <PrintedLayer src={fondo} side="right" parallax={0.015} />
      <PopUp x={-0.2} at={0.35}>
        <Paper src={arbol} height={0.4} color="#3f6a34" />
      </PopUp>
      <PopUp x={-0.24} at={0.05}>
        <Paper src={arbol} height={0.3} color="#4f7a3c" />
      </PopUp>
      {/* La luz del agua sobre el fondo, bajo la superficie. */}
      <Causticas x={0.5} at={0} width={1.35} depth={0.75} />
      {/* La superficie del agua: una lámina azul que flota sobre el fondo. */}
      <FloatingLayer distance={0.14} height={0.06} width={1.3} color="#7fb3c0" />
      <OnPage side="right" lift={0.005}>
        <group position={[0.5, 0, -0.15]}>
          <Sway axis="y" amplitude={10} period={3}>
            <Paper
              src={tiburon}
              width={0.3}
              anchor="center"
              depth={0.002}
              rotation={flat}
              color="#2f4650"
            />
          </Sway>
        </group>
      </OnPage>
    </>
  )
}
