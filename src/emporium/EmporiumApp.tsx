import { useState } from 'react'
import { RouterProvider } from 'react-router/dom'
import { createStoreRouter } from './app/router.ts'
import CartProvider from './cart/CartProvider.tsx'
import './emporium.css'

function EmporiumApp() {
  const [router] = useState(createStoreRouter)

  return (
    <CartProvider>
      <RouterProvider router={router} />
    </CartProvider>
  )
}

export default EmporiumApp
