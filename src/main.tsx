import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from '@/app/App'
import '@/styles/index.css'

const container = document.getElementById('root')
if (!container) throw new Error('No se encuentra #root en index.html')

// Retira la descripción estática de index.html: desde aquí la pone cada página.
for (const tag of document.querySelectorAll('meta[data-static]')) {
  tag.remove()
}

createRoot(container).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
