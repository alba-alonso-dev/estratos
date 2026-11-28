import { FloatingLayer, PrintedLayer, PullTab, useT } from 'pliego'
import { CambioDeColor } from '../fx/CambioDeColor'
import { Particles } from '../fx/Particles'
import costa from '../printed/costa-arcaica.svg?url'
import mar from '../printed/mar-arcaico.svg?url'

/** Bandas de hierro: aparecen en el mar al oxidarse. */
const BANDS = [0.32, 0.42, 0.52, 0.62, 0.72]

/**
 * Arcaico–Proterozoico, de hace 3.500 a 2.100 millones de años. Los
 * estromatolitos crecen en capas (plataformas flotantes apiladas). Al
 * tirar de la lengüeta, el oxígeno que fabrican oxida el mar y aparecen
 * las bandas de hierro: la Gran Oxidación. Unas bacterias cambiaron el
 * clima del planeta.
 */
export function Arcaico() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={mar} side="left" />
      <PrintedLayer src={costa} side="right" />
      <FloatingLayer distance={0.16} height={0.05} at={0.3} width={0.34} color="#6a7a5a">
        <FloatingLayer distance={0.11} height={0.05} width={0.26} color="#7f8f66">
          <FloatingLayer distance={0.06} height={0.04} width={0.18} color="#95a277" />
        </FloatingLayer>
      </FloatingLayer>
      <FloatingLayer distance={0.12} height={0.04} at={-0.25} width={0.26} color="#6a7a5a">
        <FloatingLayer distance={0.07} height={0.04} width={0.18} color="#86956c" />
      </FloatingLayer>
      <PullTab side="right" at={-0.62} label={t('tab', 'arcaico')}>
        {/* El mar verdoso, cargado de hierro, se oxida. */}
        <CambioDeColor x={0.52} at={0} width={1.2} depth={0.5} from="#5d7d6a" to="#b5654a" />
        {BANDS.map((x, i) => (
          <CambioDeColor
            key={x}
            x={x}
            at={0}
            width={1.2}
            depth={0.03}
            from="#5d7d6a"
            to={i % 2 ? '#8a8580' : '#7a2a22'}
            lift={0.0015}
            edge="rect"
          />
        ))}
      </PullTab>
      {/* Burbujas de oxígeno subiendo desde los estromatolitos. */}
      <Particles
        motion="rise"
        count={50}
        x={[0.3, 0.75]}
        y={[0.005, 0.22]}
        z={[-0.6, 0.6]}
        speed={0.05}
        size={0.03}
        color="#e8f4f0"
        opacity={0.75}
        seed={5}
      />
    </>
  )
}
