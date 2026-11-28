import { FloatingLayer, OnPanel, ParallelFold, PopUp, PrintedLayer, Sway, tentFold } from 'pliego'
import { Recorte } from '../art/Recorte'
import { arbol, cieloSuperficie, mata, persona, subsueloSuperficie } from '../art/superficie'

/** En el panel de una tienda: lo que se pega sube por el panel, de cara al lector. */
const onPanel = [0, 0, -Math.PI / 2] as const

/**
 * Superficie, hoy. Estás de pie sobre la hierba al atardecer; debajo, el
 * suelo en corte con raíces y una tubería. El suelo es una plataforma
 * flotante (un mecanismo de papel de verdad) con dos lomas en tienda
 * encima: en una crece un árbol y en la otra estás tú.
 */
export function Superficie() {
  return (
    <>
      <PrintedLayer src={cieloSuperficie} side="left" parallax={0.01} />
      <PrintedLayer src={subsueloSuperficie} side="right" parallax={0.015} />
      <FloatingLayer distance={0.17} height={0.07} width={1.25} color="#5f7f34">
        <ParallelFold {...tentFold(0.05, 0.09)} at={0.32} width={0.42} color="#6f9440">
          <OnPanel side="right">
            <Sway amplitude={1.5} period={6}>
              <Recorte
                rotation={onPanel}
                position={[0.01, 0, 0.004]}
                height={0.34}
                laminas={[
                  { src: arbol.tronco, color: '#4a3020' },
                  { src: arbol.copa, color: '#3f6a2c' },
                  { src: arbol.luz, color: '#6f9a44' },
                ]}
              />
            </Sway>
          </OnPanel>
        </ParallelFold>
        <ParallelFold {...tentFold(0.04, 0.07)} at={-0.18} width={0.36} color="#76a046">
          <OnPanel side="right">
            <Recorte
              rotation={onPanel}
              position={[0.01, 0, 0.004]}
              height={0.15}
              laminas={[
                { src: persona.cuerpo, color: '#2b2420' },
                { src: persona.abrigo, color: '#b5543c' },
              ]}
            />
          </OnPanel>
        </ParallelFold>
      </FloatingLayer>
      {/* Hierba alta delante de la plataforma. */}
      {[-0.45, -0.05, 0.45].map((at, i) => (
        <PopUp key={at} x={0.2} at={at} angle={80}>
          <Sway amplitude={3} period={3 + i * 0.7} phase={i}>
            <Recorte width={0.16} laminas={[{ src: mata, color: i % 2 ? '#4f7a2c' : '#5f8a34' }]} />
          </Sway>
        </PopUp>
      ))}
    </>
  )
}
