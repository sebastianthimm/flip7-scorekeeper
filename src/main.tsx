import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initInstallPrompt } from './lib/install'
import { applyTheme, getSettings } from './lib/settings'

// Apply the theme before the first render to avoid a flash
applyTheme(getSettings().theme)
initInstallPrompt()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
