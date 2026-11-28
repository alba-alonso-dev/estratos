import { OnPanel, PrintedLayer, useT, VFold } from 'pliego'
import { volcan } from '../art/permico'
import { cieloHadeico, magmaHadeico } from '../art/precambrico'
import { Recorte } from '../art/Recorte'
import { DiscoDePolvo } from '../fx/DiscoDePolvo'
import { Particles } from '../fx/Particles'

/** Roca fundida recortada en los dos paneles de una uve. */
function Fuego({ base, height }: { base: number; height: number }) {
  const laminas = [
    { src: volcan.cono, color: '#4a2a20' },
    { src: volcan.coladas, color: '#ff7a2a' },
    { src: volcan.crater, color: '#ffd080' },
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
 * Hadeico, hace 4.540 millones de años: el origen. Roca fundida, un cielo
 * de estrellas y la rueda con el disco de polvo que forma el planeta.
 * Estamos hechos de polvo de estrellas.
 */
export function Hadeico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloHadeico} side="left" parallax={0.012} />
      <PrintedLayer src={magmaHadeico} side="right" />
      <VFold at={0.32} glueAngle={14} pieceAngle={80} base={0.26} height={0.22} color="#4a2a20">
        <Fuego base={0.26} height={0.3} />
      </VFold>
      <VFold at={-0.12} glueAngle={14} pieceAngle={78} base={0.2} height={0.17} color="#4a2a20">
        <Fuego base={0.2} height={0.23} />
      </VFold>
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
