import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Home from './Home' 
import About from './Aboutus'
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Home/>
    
  </StrictMode>,
)
