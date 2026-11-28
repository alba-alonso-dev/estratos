import { Paper, Volvelle } from 'pliego'
import roca from '../shapes/roca.svg?raw'

/** Tumbado sobre el disco de la rueda. */
const flat = [-Math.PI / 2, 0, 0] as const

/** Trozos de roca y polvo en anillos alrededor de la Tierra que se forma. */
const ROCKS = Array.from({ length: 18 }, (_, i) => {
  const ring = i % 3
  const angle = (i * 2.4) % (2 * Math.PI)
  return {
    angle,
    r: 0.07 + ring * 0.035,
    size: 0.018 + ((i * 7) % 5) * 0.004,
    color: ['#8a6a5a', '#b07a5a', '#6a5a52'][ring]!,
  }
})

/**
 * Rueda con el disco de polvo: al girarla, los trozos de roca dan vueltas
 * alrededor del planeta que se está formando.
 */
export function DiscoDePolvo({
  x,
  at,
  radius,
  label,
}: {
  x: number
  at: number
  radius: number
  /** Texto accesible: qué pasa al girarla. */
  label: string
}) {
  return (
    <Volvelle
      side="right"
      x={x}
      at={at}
      radius={radius}
      label={label}
      color="#2a1a22"
      cover={false}
      turns={1.5}
    >
      <Paper
        src={roca}
        width={0.07}
        anchor="center"
        depth={0.002}
        rotation={flat}
        color="#c0614b"
      />
      {ROCKS.map((rock, i) => (
        <group key={i} rotation={[0, rock.angle, 0]}>
          <Paper
            src={roca}
            width={rock.size}
            anchor="center"
            depth={0.002}
            rotation={flat}
            position={[rock.r, 0, 0]}
            color={rock.color}
          />
        </group>
      ))}
    </Volvelle>
  )
}
