import { OnPage, prefersReducedMotion, requestRender, useSpread, useSpreadFrame } from 'pliego'
import { useEffect, useMemo } from 'react'
import { AdditiveBlending, ShaderMaterial } from 'three'

const vertex = /* glsl */ `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`

// Red de luz de agua: dos ondas cruzadas que se mueven despacio y se
// afinan en líneas brillantes, como la luz del sol bajo la superficie.
const fragment = /* glsl */ `
  uniform float uTime;
  uniform float uStrength;
  varying vec2 vUv;
  float waves(vec2 p, float t) {
    float a = sin(p.x * 9.0 + t * 0.9 + sin(p.y * 6.0 + t * 0.6) * 1.4);
    float b = sin(p.y * 11.0 - t * 0.7 + sin(p.x * 7.0 - t * 0.5) * 1.2);
    return a * b;
  }
  void main() {
    float c = waves(vUv * vec2(1.3, 2.1), uTime) * 0.6 + waves(vUv * vec2(2.3, 1.7) + 0.37, uTime * 1.3) * 0.4;
    float lines = pow(1.0 - abs(c), 9.0);
    // Más suave hacia los bordes de la lámina.
    float edge = smoothstep(0.0, 0.12, vUv.x) * smoothstep(1.0, 0.88, vUv.x)
               * smoothstep(0.0, 0.08, vUv.y) * smoothstep(1.0, 0.92, vUv.y);
    gl_FragColor = vec4(vec3(0.75, 0.95, 1.0) * lines * edge * uStrength, 1.0);
  }
`

/**
 * Cáusticas: la luz del agua moviéndose sobre el fondo marino, bajo la
 * superficie. Se suman a lo que hay debajo (mezcla aditiva) y se apagan
 * con el spread cerrándose. Quietas si se prefiere menos movimiento.
 */
export function Causticas({
  x,
  at,
  width,
  depth,
  strength = 0.3,
}: {
  x: number
  at: number
  width: number
  depth: number
  strength?: number
}) {
  const material = useMemo(
    () =>
      new ShaderMaterial({
        vertexShader: vertex,
        fragmentShader: fragment,
        uniforms: { uTime: { value: 0 }, uStrength: { value: strength } },
        transparent: true,
        depthWrite: false,
        blending: AdditiveBlending,
      }),
    [strength],
  )
  useEffect(() => () => material.dispose(), [material])
  const { theta } = useSpread()

  useSpreadFrame((_, delta) => {
    const reduced = prefersReducedMotion()
    if (!reduced) material.uniforms.uTime!.value += Math.min(delta, 0.1)
    material.uniforms.uStrength!.value = strength * Math.min(1, theta() / 150)
    if (!reduced) requestRender(0.1)
  })

  return (
    <OnPage side="right" lift={0.004}>
      <mesh position={[x, 0, at]} rotation={[-Math.PI / 2, 0, 0]} material={material}>
        <planeGeometry args={[depth, width]} />
      </mesh>
    </OnPage>
  )
}
