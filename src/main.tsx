import React from 'react'
import ReactDOM from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { Toaster } from 'react-hot-toast'
import { router } from './router.tsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <RouterProvider router={router} future={{ v7_startTransition: true }} />
    <Toaster 
      position="bottom-center" 
      toastOptions={{
        style: {
          background: '#1e1e1e',
          color: '#fff',
          border: '1px solid #333',
          fontFamily: 'Inter, sans-serif',
          fontSize: '14px'
        }
      }} 
    />
  </React.StrictMode>,
)
