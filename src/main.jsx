import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './styles.css'

// Ao recarregar, volta para o topo (sem restaurar a rolagem nem pular para #âncora)
if ('scrollRestoration' in window.history) window.history.scrollRestoration = 'manual'
if (window.location.hash) window.history.replaceState(null, '', window.location.pathname + window.location.search)
window.scrollTo(0, 0)

createRoot(document.getElementById('root')).render(
  <React.StrictMode><App /></React.StrictMode>
)