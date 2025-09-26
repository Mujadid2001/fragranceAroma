import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'

import { AuthProvider } from './AuthContext/AuthProvider.jsx'
import { CartProvider } from './AuthContext/CartProvider.jsx'


createRoot(document.getElementById('root')).render(
  <StrictMode>
   <AuthProvider>
      <CartProvider>
        <App />
      </CartProvider>
    </AuthProvider>
  </StrictMode>,
)
