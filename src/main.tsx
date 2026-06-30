import { createRoot } from 'react-dom/client'
import { Toaster } from 'react-hot-toast'
import './index.css'
import App from './App.tsx'

createRoot(document.getElementById('root')!).render(
  <>
    <App />
    <Toaster
      position="top-center"
      toastOptions={{
        style: {
          fontFamily: "'Poppins', sans-serif",
          borderRadius: '60px',
          background: '#ffffff',
          color: '#0f172a',
          border: '1px solid #e2e8f0',
          fontSize: '12px', 
          padding: '12px 12px',
        },
        success: {
          iconTheme: {
            primary: '#0f172a',
            secondary: '#ffffff',
          },
        },
        error: {
          iconTheme: {
            primary: '#dc2626',
            secondary: '#ffffff',
          },
        },
      }}
    />
  </>
)