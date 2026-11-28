import { BookArrows, LoadingScreen, MovableControls, PageText, PliegoCanvas } from 'pliego'
import { EstratosBook } from './EstratosBook'
import { DepthGauge } from './ui/DepthGauge'
import { Ending } from './ui/Ending'

export function App() {
  return (
    <main className="app">
      <header className="title">
        <h1>Estratos</h1>
      </header>
      <PliegoCanvas
        className="canvas"
        // Algo más de frente que un libro normal, para ver el corte de capas.
        cameraPosition={[0, 1.9, 2.7]}
        aria-label="Libro Estratos"
      >
        <EstratosBook />
      </PliegoCanvas>
      <DepthGauge className="gauge" />
      <Ending className="ending" />
      <BookArrows className="arrows" />
      <PageText className="page-text" />
      <MovableControls className="movables" label="Piezas que se mueven" />
      <LoadingScreen className="loading" label="Cargando" />
    </main>
  )
}
