import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { App } from './App'
// Tipografías servidas desde el propio repo (sin peticiones a Google Fonts).
import '@fontsource-variable/fraunces/full.css'
import '@fontsource-variable/fraunces/full-italic.css'
import '@fontsource/ibm-plex-sans/latin-400.css'
import '@fontsource/ibm-plex-sans/latin-500.css'
import './styles.css'

const root = document.getElementById('root')
if (!root) throw new Error('No se encuentra #root')

createRoot(root).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
