import { PrintedLayer, useT, VFold } from 'pliego'
import { DiscoDePolvo } from '../fx/DiscoDePolvo'
import { Particles } from '../fx/Particles'
import estrellas from '../printed/estrellas.svg?url'
import magma from '../printed/magma.svg?url'

/**
 * Hadeico, hace 4.540 millones de años: el origen. Roca fundida, un cielo
 * de estrellas y la rueda con el disco de polvo que forma el planeta.
 * Estamos hechos de polvo de estrellas.
 */
export function Hadeico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={estrellas} side="left" />
      <PrintedLayer src={magma} side="right" />
      <VFold at={0.35} glueAngle={40} pieceAngle={70} base={0.14} height={0.16} color="#2a1a16" />
      <VFold at={-0.05} glueAngle={35} pieceAngle={75} base={0.1} height={0.12} color="#4a2a1e" />
      <DiscoDePolvo x={0.5} at={-0.4} radius={0.2} label={t('wheel', 'hadeico')} />
      {/* Polvo girando sobre el disco. */}
      <Particles
        motion="swirl"
        count={90}
        x={[0.25, 0.75]}
        y={[0.03, 0.14]}
        z={[-0.65, -0.15]}
        speed={0.08}
        size={0.022}
        color={['#b07a5a', '#8a6a5a', '#e0602a']}
        seed={9}
      />
    </>
  )
}
