import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { ToDo } from './ui/ToDo'
import { Toaster } from 'react-hot-toast'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToDo />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 1500,
      }}
    />
  </StrictMode>,
)
