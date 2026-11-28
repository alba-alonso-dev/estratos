import {
  BookArrows,
  LoadingScreen,
  MovableControls,
  PageText,
  PliegoCanvas,
  prefersReducedMotion,
  requestRender,
} from 'pliego'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EstratosBook } from './EstratosBook'
import { DepthGauge } from './ui/DepthGauge'
import { Ending } from './ui/Ending'
import { HOME, TOUR_DURATION, tourPose } from './ui/tour'

export function App() {
  const [camera, setCamera] = useState(HOME)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Recorrido final: la cámara baja al canto y sube por él mientras el libro se cierra.
  const climb = useCallback(() => {
    if (prefersReducedMotion()) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const step = (now: number) => {
      const t = (now - start) / 1000 / TOUR_DURATION
      setCamera(t >= 1 ? HOME : tourPose(t))
      requestRender(0.1)
      if (t < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }, [])

  return (
    <main className="app">
      <header className="title">
        <h1>Estratos</h1>
      </header>
      <PliegoCanvas
        className="canvas"
        // Algo más de frente que un libro normal, para ver el corte de capas.
        cameraPosition={camera.position}
        target={camera.target}
        aria-label="Libro Estratos"
      >
        <EstratosBook />
      </PliegoCanvas>
      <DepthGauge className="gauge" />
      <Ending className="ending" onClimb={climb} />
      <BookArrows className="arrows" />
      <PageText className="page-text" />
      <MovableControls className="movables" label="Piezas que se mueven" />
      <LoadingScreen className="loading" label="Cargando" />
    </main>
  )
}
