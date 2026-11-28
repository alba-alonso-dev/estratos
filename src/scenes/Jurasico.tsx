import {
  HandDrawn,
  Linked,
  Paper,
  ParallelFold,
  PopUp,
  PrintedLayer,
  PullTab,
  tentFold,
  useT,
  Valley,
} from 'pliego'
import cielo from '../printed/cielo-jurasico.svg?url'
import suelo from '../printed/suelo-rojo.svg?url'
import continenteA from '../shapes/continente-a.svg?raw'
import continenteB from '../shapes/continente-b.svg?raw'
import continenteC from '../shapes/continente-c.svg?raw'
import helecho from '../shapes/helecho.svg?raw'
import sauropodo from '../shapes/sauropodo.svg?raw'
import huellas from '../strokes/huellas.svg?raw'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const
/** Dónde está Pangea en la página de abajo, antes de abrirse. */
const PANGEA = { x: 0.55, at: -0.3 }

/**
 * Triásico–Jurásico, de hace 252 a 143 millones de años. Bosque de
 * helechos en capas (una tienda pequeña en el valle de la grande), un
 * saurópodo y huellas que se dibujan solas. La lengüeta separa los
 * continentes de Pangea: nada es fijo.
 */
export function Jurasico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={suelo} side="right" />
      <PopUp x={-0.22} at={0.1}>
        <Paper src={sauropodo} width={0.6} color="#7a6a4a" />
      </PopUp>
      <ParallelFold {...tentFold(0.12, 0.2)} at={0.3} width={0.5} color="#4f7a34">
        <Valley side="right">
          <ParallelFold {...tentFold(0.05, 0.09)} width={0.3} color="#7aa04a" />
        </Valley>
      </ParallelFold>
      <PopUp x={0.18} at={-0.15} angle={85}>
        <Paper src={helecho} height={0.2} color="#3f6a2c" />
      </PopUp>
      {/* Tinta clara sobre el suelo rojo, para que se vea. */}
      <HandDrawn
        src={huellas}
        x={0.4}
        at={0.25}
        width={0.4}
        rotate={-8}
        color="#f4ead5"
        lineWidth={0.007}
        reveal
      />
      <PullTab side="right" at={-0.62} label={t('tab', 'jurasico')}>
        <Linked
          from={[PANGEA.x - 0.03, 0.001, PANGEA.at + 0.04]}
          to={[PANGEA.x - 0.1, 0.001, PANGEA.at + 0.14]}
        >
          <Paper
            src={continenteA}
            width={0.12}
            anchor="center"
            depth={0.002}
            rotation={flat}
            color="#6f8a3c"
          />
        </Linked>
        <Linked
          from={[PANGEA.x + 0.05, 0.001, PANGEA.at]}
          to={[PANGEA.x + 0.12, 0.001, PANGEA.at + 0.08]}
        >
          <Paper
            src={continenteB}
            width={0.09}
            anchor="center"
            depth={0.002}
            rotation={flat}
            color="#7d9444"
          />
        </Linked>
        <Linked
          from={[PANGEA.x, 0.001, PANGEA.at - 0.06]}
          to={[PANGEA.x + 0.02, 0.001, PANGEA.at - 0.16]}
        >
          <Paper
            src={continenteC}
            width={0.1}
            anchor="center"
            depth={0.002}
            rotation={flat}
            color="#5f7a34"
          />
        </Linked>
      </PullTab>
    </>
  )
}
