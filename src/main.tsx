import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

const prerenderPath = root.dataset.prerenderPath
const currentPath = window.location.pathname.replace(/\/+$/, '') || '/'

if (root.hasChildNodes() && (!prerenderPath || prerenderPath === currentPath)) {
  hydrateRoot(root, app)
} else {
  createRoot(root).render(app)
}
