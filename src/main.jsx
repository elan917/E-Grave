import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import { RoomsProvider } from './context/RoomsContext.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <RoomsProvider>
        <App />
      </RoomsProvider>
    </BrowserRouter>
  </React.StrictMode>,
)
