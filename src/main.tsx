import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { initInstallPrompt } from './lib/install'
import { applyTheme, getSettings } from './lib/settings'

// Theme vor dem ersten Rendern setzen, damit nichts aufblitzt
applyTheme(getSettings().theme)
initInstallPrompt()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
