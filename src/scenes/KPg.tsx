import { Linked, ParallelFold, PopUp, PrintedLayer, PullTab, tentFold, useT } from 'pliego'
import { asteroide, cieloCretacico, cretaCretacico, sauropodo, trex } from '../art/cretacico'
import { Follaje } from '../art/Follaje'
import { Recorte } from '../art/Recorte'
import { helecho } from '../art/selvas'
import { Impact } from '../fx/Impact'

/** Dónde cae el asteroide, en el horizonte del fondo. */
const IMPACT: [number, number, number] = [-0.32, 0.002, -0.35]

/**
 * Límite K-Pg, hace 66 millones de años. Abajo, la creta blanca con
 * ammonites y, arriba del todo, la línea fina de iridio. Dinosaurios ante
 * una colina de helechos (un pliegue en tienda). Al tirar de la lengüeta
 * cae el asteroide.
 */
export function KPg() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloCretacico} side="left" parallax={0.01} />
      <PrintedLayer src={cretaCretacico} side="right" parallax={0.01} />
      <ParallelFold {...tentFold(0.1, 0.16)} at={0.02} width={0.9} color="#6f7a3c">
        <Follaje width={0.9} height={0.2} fondo="#55602c" hojas="#8a9a44" />
      </ParallelFold>
      {[-0.42, 0.44].map((at, i) => (
        <PopUp key={at} x={-0.2} at={at}>
          <Recorte height={0.2 + i * 0.05} laminas={[{ src: helecho, color: '#4f5a28' }]} />
        </PopUp>
      ))}
      <PopUp x={0.3} at={0.32} angle={88}>
        <Recorte
          width={0.46}
          laminas={[
            { src: sauropodo.cuerpo, color: '#5f6e42' },
            { src: sauropodo.vientre, color: '#a7b07a' },
          ]}
        />
      </PopUp>
      <PopUp x={0.36} at={-0.28} angle={88}>
        <Recorte
          width={0.24}
          laminas={[
            { src: trex.cuerpo, color: '#8a5a3a' },
            { src: trex.franjas, color: '#5a3a24' },
          ]}
        />
      </PopUp>
      <PullTab side="right" at={-0.55} label={t('tab', 'k-pg')}>
        <Linked from={[-0.75, 0.6, 0.2]} to={[IMPACT[0], 0.02, IMPACT[2]]}>
          {/* De cara al lector, como las piezas pop-up con la bisagra arriba. */}
          <Recorte
            rotation={[0, Math.PI / 2, 0]}
            position={[0, -0.045, 0]}
            width={0.09}
            laminas={[
              { src: asteroide.roca, color: '#3b3028' },
              { src: asteroide.crateres, color: '#6a5a4a' },
            ]}
          />
        </Linked>
        <Impact position={IMPACT} />
      </PullTab>
    </>
  )
}
