import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import '@fontsource/inter/900.css'
import '@fontsource-variable/figtree'
import '@fontsource/ibm-plex-mono/400.css'
import './index.css'

import App from './App.tsx'
import { initAnalytics, trackClicks } from './lib/analytics'

initAnalytics()
trackClicks()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
