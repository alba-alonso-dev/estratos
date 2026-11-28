import { FloatingLayer, Paper, PopUp, PrintedLayer, Sway } from 'pliego'
import arbol from '../shapes/arbol.svg?raw'
import persona from '../shapes/persona.svg?raw'
import cielo from '../printed/cielo.svg?url'
import subsuelo from '../printed/subsuelo.svg?url'

/**
 * Superficie, hoy. Tú, de pie sobre la hierba; debajo se intuyen raíces y
 * tuberías. El suelo es una plataforma flotante (un mecanismo de papel de
 * verdad) y lo de debajo va impreso en la página, con algo de parallax. El
 * árbol y la persona se levantan justo detrás, como si pisaran la hierba.
 */
export function Superficie() {
  return (
    <>
      <PrintedLayer src={cielo} side="left" />
      <PrintedLayer src={subsuelo} side="right" parallax={0.015} />
      <FloatingLayer distance={0.16} height={0.1} width={1.2} color="#6f8f3a" />
      <PopUp x={-0.19} at={0.3}>
        <Sway amplitude={2} period={5}>
          <Paper src={arbol} height={0.42} color="#4f7a34" />
        </Sway>
      </PopUp>
      <PopUp x={-0.18} at={-0.15}>
        <Paper src={persona} height={0.24} color="#3b3530" />
      </PopUp>
    </>
  )
}
