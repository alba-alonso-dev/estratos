import { OnPage, ParallelFold, PopUp, PrintedLayer, Sway, tentFold, useT } from 'pliego'
import { Follaje } from '../art/Follaje'
import { Recorte } from '../art/Recorte'
import { cieloPaleogeno, cocodrilo, palmera, pantanoPaleogeno } from '../art/selvas'
import { Termometro } from '../fx/Termometro'

/** Tumbado sobre el papel y de cara al lector, con la bisagra arriba. */
const flat = [-Math.PI / 2, 0, Math.PI / 2] as const

const palmeraLaminas = (tono: string) => [
  { src: palmera.tronco, color: '#7a5a34' },
  { src: palmera.penacho, color: tono },
  { src: palmera.luz, color: '#8ab14a' },
]

/**
 * Paleógeno, hace 56 millones de años: el último gran calentamiento (PETM).
 * Selva tropical en el Ártico: palmeras y cocodrilos donde hoy hay hielo.
 * La selva son dos pliegues en tienda, uno delante de otro, con su
 * follaje recortado. La rueda termómetro sube la temperatura.
 */
export function Paleogeno() {
  const t = useT()
  return (
    <>
      <PrintedLayer src={cieloPaleogeno} side="left" parallax={0.01} />
      <PrintedLayer src={pantanoPaleogeno} side="right" parallax={0.01} />
      <PopUp x={-0.2} at={0.6}>
        <Sway amplitude={3} period={4}>
          <Recorte height={0.46} laminas={palmeraLaminas('#3f6a2c')} />
        </Sway>
      </PopUp>
      <PopUp x={-0.22} at={-0.6}>
        <Sway amplitude={3} period={4.6} phase={1}>
          <Recorte height={0.38} laminas={palmeraLaminas('#4f7a34')} />
        </Sway>
      </PopUp>
      <ParallelFold {...tentFold(0.12, 0.2)} at={0.12} width={0.7} color="#3f6a34">
        <Follaje width={0.7} height={0.24} fondo="#2f5a2a" hojas="#5f8a34" />
      </ParallelFold>
      <ParallelFold {...tentFold(0.06, 0.12)} at={-0.3} width={0.42} color="#5f8a3c">
        <Follaje width={0.42} height={0.16} fondo="#4f7a34" hojas="#8ab14a" />
      </ParallelFold>
      <OnPage side="right" lift={0.005}>
        <group position={[0.5, 0, 0.32]}>
          <Recorte
            rotation={flat}
            width={0.28}
            depth={0.0015}
            laminas={[
              { src: cocodrilo.cuerpo, color: '#4e5a2e' },
              { src: cocodrilo.lomo, color: '#353f1e' },
            ]}
          />
        </group>
      </OnPage>
      <Termometro x={0.58} at={-0.42} radius={0.15} label={t('wheel', 'paleogeno')} />
    </>
  )
}
