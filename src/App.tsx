import {
  BookArrows,
  LanguageSwitcher,
  Languages,
  LoadingScreen,
  MovableControls,
  PageText,
  PliegoCanvas,
  prefersReducedMotion,
  requestRender,
  useT,
} from 'pliego'
import { useCallback, useEffect, useRef, useState } from 'react'
import { EstratosBook } from './EstratosBook'
import { en } from './locales/en'
import { es } from './locales/es'
import { DepthGauge } from './ui/DepthGauge'
import { Ending } from './ui/Ending'
import { HOME, TOUR_DURATION, tourPose } from './ui/tour'

const dictionaries = { es, en }

/** `?foto`: solo el libro, sin interfaz (para capturas como la imagen para compartir). */
const photo = new URLSearchParams(window.location.search).has('foto')

export function App() {
  const t = useT()
  const [camera, setCamera] = useState(HOME)
  const frame = useRef(0)
  useEffect(() => () => cancelAnimationFrame(frame.current), [])

  // Recorrido final: la cámara baja al canto y sube por él mientras el libro se cierra.
  const climb = useCallback(() => {
    if (prefersReducedMotion()) return
    cancelAnimationFrame(frame.current)
    const start = performance.now()
    const step = (now: number) => {
      const progress = (now - start) / 1000 / TOUR_DURATION
      setCamera(progress >= 1 ? HOME : tourPose(progress))
      requestRender(0.1)
      if (progress < 1) frame.current = requestAnimationFrame(step)
    }
    frame.current = requestAnimationFrame(step)
  }, [])

  return (
    <main className={photo ? 'app foto' : 'app'}>
      <Languages dictionaries={dictionaries} fallback="es" />
      <header className="title">
        <h1>{t('title', '_')}</h1>
      </header>
      <PliegoCanvas
        className="canvas"
        // Algo más de frente que un libro normal, para ver el corte de capas.
        cameraPosition={camera.position}
        target={camera.target}
        aria-label={t('canvas', '_')}
        // Una excavación de noche: mesa oscura, luz cálida y rasante, viñeta.
        background="#15110e"
        table={{ light: '#3a2f26', dark: '#221a14', planks: 7 }}
        lights={{ position: [0.9, 3.4, 1.6], intensity: 2.5, color: '#ffe4bd', contactShadow: 0.6 }}
        effects={{ vignette: 0.75 }}
      >
        <EstratosBook />
      </PliegoCanvas>
      <DepthGauge className="gauge" />
      <Ending className="ending" onClimb={climb} />
      <BookArrows
        className="arrows"
        labels={{ prev: t('prev', '_'), next: t('next', '_') }}
        navLabel={t('nav', '_')}
      />
      <PageText className="page-text" />
      <MovableControls className="movables" label={t('movables', '_')} />
      <LanguageSwitcher className="languages" />
      <LoadingScreen className="loading" label={t('loading', '_')} />
    </main>
  )
}
