import type { ReactNode } from 'react'
import { Book, Spread } from 'pliego'
import { leafThickness, STRATA } from './data/strata'
import { Antropoceno } from './scenes/Antropoceno'
import { Arcaico } from './scenes/Arcaico'
import { Cambrico } from './scenes/Cambrico'
import { Carbonifero } from './scenes/Carbonifero'
import { Cuaternario } from './scenes/Cuaternario'
import { Devonico } from './scenes/Devonico'
import { Hadeico } from './scenes/Hadeico'
import { Jurasico } from './scenes/Jurasico'
import { KPg } from './scenes/KPg'
import { Paleogeno } from './scenes/Paleogeno'
import { Permico } from './scenes/Permico'
import { Superficie } from './scenes/Superficie'
import { Testigo } from './scenes/Testigo'

/** La escena de cada capa (las que aún no tienen, solo su papel). */
const scenes: Partial<Record<string, ReactNode>> = {
  superficie: <Superficie />,
  antropoceno: <Antropoceno />,
  cuaternario: <Cuaternario />,
  paleogeno: <Paleogeno />,
  'k-pg': <KPg />,
  jurasico: <Jurasico />,
  permico: <Permico />,
  carbonifero: <Carbonifero />,
  devonico: <Devonico />,
  cambrico: <Cambrico />,
  arcaico: <Arcaico />,
  hadeico: <Hadeico />,
}

/**
 * Estratos: un libro con la bisagra arriba. Cada hoja que pasas hacia
 * arriba es una capa de roca más abajo y más atrás en el tiempo, y el canto
 * del libro es el corte geológico: una franja por hoja, con su color y un
 * grosor que crece con lo que dura la capa.
 */
export function EstratosBook() {
  return (
    <Book hinge="top" size={[1.4, 0.9]} coverColor="#5b4a3c" cover={<Testigo />}>
      {STRATA.map((stratum) => (
        <Spread
          key={stratum.id}
          id={stratum.id}
          thickness={leafThickness(stratum)}
          edgeColor={stratum.color}
          pageColor={stratum.color}
        >
          {scenes[stratum.id]}
        </Spread>
      ))}
    </Book>
  )
}
