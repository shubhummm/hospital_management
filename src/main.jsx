import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import 'bootstrap/dist/css/bootstrap.min.css'
import CssBaseline from '@mui/material/CssBaseline'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { AppProvider } from './context/AppContext'

// Start MSW in development to simulate API
if (import.meta.env.DEV) {
  import('./mocks/browser').then(({ worker }) => worker.start())
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProvider>
        <CssBaseline />
        <App />
      </AppProvider>
    </BrowserRouter>
  </StrictMode>,
)
