import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { ApiApp } from './ApiApp.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ApiApp/>
  </StrictMode>,
)
