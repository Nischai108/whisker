import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App'
import { WhiskerProvider } from './context/WhiskerContext'
import './styles.css'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <WhiskerProvider>
        <App />
      </WhiskerProvider>
    </BrowserRouter>
  </StrictMode>
)
