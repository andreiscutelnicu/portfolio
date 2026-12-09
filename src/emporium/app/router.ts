import { createBrowserRouter, type RouteObject } from 'react-router'
import StoreLayout from '../layout/StoreLayout.tsx'
import CartPage from '../pages/CartPage.tsx'
import CheckoutPage from '../pages/CheckoutPage.tsx'
import ConfirmationPage from '../pages/ConfirmationPage.tsx'
import CollectionPage from '../pages/CollectionPage.tsx'
import HomePage from '../pages/HomePage.tsx'
import NotFoundPage from '../pages/NotFoundPage.tsx'
import ProductPage from '../pages/ProductPage.tsx'
import RouteErrorPage from '../pages/RouteErrorPage.tsx'
import { BASE_PATH } from './config.ts'

const routes: RouteObject[] = [
  {
    Component: StoreLayout,
    children: [
      {
        ErrorBoundary: RouteErrorPage,
        children: [
          { index: true, Component: HomePage },
          { path: 'collections/all', Component: CollectionPage },
          { path: 'collections/:slug', Component: CollectionPage },
          { path: 'products/:slug', Component: ProductPage },
          { path: 'cart', Component: CartPage },
          { path: 'checkout', Component: CheckoutPage },
          { path: 'checkout/confirmed', Component: ConfirmationPage },
          { path: '*', Component: NotFoundPage },
        ],
      },
    ],
  },
]

export function createStoreRouter() {
  return createBrowserRouter(routes, { basename: BASE_PATH })
}
