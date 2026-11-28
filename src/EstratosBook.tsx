import type { ReactNode } from 'react'
import { Book, Spread, useT } from 'pliego'
import { leafThickness, STRATA } from './data/strata'
import { CoverTitle } from './fx/CoverTitle'
import { PrintedTitle } from './fx/PrintedTitle'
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

/** Tinta del rótulo de cada capa: que destaque sobre su fondo sin gritar. */
const INK: Record<string, string> = {
  superficie: '#3f5a2acc',
  antropoceno: '#4a4541cc',
  cuaternario: '#5d7f95cc',
  paleogeno: '#b8642acc',
  'k-pg': '#a0642ecc',
  jurasico: '#9a4a2ecc',
  permico: '#f2c8a0b0',
  carbonifero: '#2f4a2acc',
  devonico: '#3f6f7ccc',
  cambrico: '#e8f0e0b0',
  arcaico: '#fff0d8b0',
  hadeico: '#f2b45ab0',
}

/**
 * El nombre de la capa rotulado junto al borde de arriba de la página de
 * arriba (donde las piezas pop-up casi no tapan), en el idioma activo.
 */
function Rotulo({ id }: { id: string }) {
  const t = useT()
  return <PrintedTitle text={t('name', id)} side="left" edge={-0.9} width={1.1} color={INK[id]!} />
}

/** La tapa: el título rotulado y, debajo, el testigo de roca. */
function Portada() {
  const t = useT()
  return (
    <>
      <CoverTitle
        title={t('title', '_')}
        subtitle={t('subtitle', '_')}
        x={0.26}
        width={1.05}
        color="#e8d8b8"
      />
      <Testigo />
    </>
  )
}

/**
 * Estratos: un libro con la bisagra arriba. Cada hoja que pasas hacia
 * arriba es una capa de roca más abajo y más atrás en el tiempo, y el canto
 * del libro es el corte geológico: una franja por hoja, con su color y un
 * grosor que crece con lo que dura la capa.
 */
export function EstratosBook() {
  return (
    <Book hinge="top" size={[1.4, 0.9]} coverColor="#2e2620" cover={<Portada />}>
      {STRATA.map((stratum) => (
        <Spread
          key={stratum.id}
          id={stratum.id}
          thickness={leafThickness(stratum)}
          edgeColor={stratum.color}
          pageColor={stratum.color}
        >
          <Rotulo id={stratum.id} />
          {scenes[stratum.id]}
        </Spread>
      ))}
    </Book>
  )
}
