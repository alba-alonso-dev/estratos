import { FloatingLayer, OnPage, PopUp, PrintedLayer, Sway } from 'pliego'
import { archaeopteris, marDevonico, orillaDevonico, tiburon } from '../art/paleozoico'
import { Recorte } from '../art/Recorte'
import { Causticas } from '../fx/Causticas'

const arbol = (tono: string) => [
  { src: archaeopteris.tronco, color: '#5a4030' },
  { src: archaeopteris.ramas, color: tono },
  { src: archaeopteris.luz, color: '#7a9a5a' },
]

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
      <PrintedLayer src={orillaDevonico} side="left" parallax={0.01} />
      <PrintedLayer src={marDevonico} side="right" parallax={0.015} />
      <PopUp x={-0.2} at={0.35}>
        <Recorte height={0.42} laminas={arbol('#3f6a34')} />
      </PopUp>
      <PopUp x={-0.24} at={0.05}>
        <Recorte height={0.32} laminas={arbol('#4f7a3c')} />
      </PopUp>
      {/* La luz del agua sobre el fondo, bajo la superficie. */}
      <Causticas x={0.5} at={0} width={1.35} depth={0.75} />
      {/* La superficie del agua: una lámina azul que flota sobre el fondo. */}
      <FloatingLayer distance={0.14} height={0.06} width={1.3} color="#6aa8b4" />
      <OnPage side="right" lift={0.005}>
        <group position={[0.5, 0, -0.15]}>
          <Sway axis="y" amplitude={10} period={3}>
            <Recorte
              rotation={flat}
              width={0.32}
              depth={0.0015}
              laminas={[
                { src: tiburon.cuerpo, color: '#2f4650' },
                { src: tiburon.lomo, color: '#4f6a72' },
              ]}
            />
          </Sway>
        </group>
      </OnPage>
    </>
  )
}
