import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import State from './contexts/State.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <State>
     <App />
    </State>
  </StrictMode>,
)
