import { useEffect, useState } from 'react'
import { Route, Routes } from 'react-router-dom'
import type { Product, ProductsResponse, LoadStatus } from './types'
import Navigation from './components/Navigation'
import CatalogPage from './pages/CatalogPage'
import FavoritesPage from './pages/FavoritesPage'
import ProductPage from './pages/ProductPage'
import NotFoundPage from './pages/NotFoundPage'

const PRODUCTS_URL = 'https://dummyjson.com/products?limit=30'

export default function App() {
  const [products, setProducts] = useState<Product[]>([])
  const [status, setStatus] = useState<LoadStatus>('loading')
  const [favoriteIds, setFavoriteIds] = useState<number[]>([])

  useEffect(() => {
    const controller = new AbortController()

    async function loadProducts() {
      try {
        const response = await fetch(PRODUCTS_URL, { signal: controller.signal })
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`)
        }
        const data: ProductsResponse = await response.json()
        if (!controller.signal.aborted) {
          setProducts(data.products)
          setStatus('success')
        }
      } catch {
        if (!controller.signal.aborted) {
          setStatus('error')
        }
      }
    }

    void loadProducts()
    return () => controller.abort()
  }, [])

  function toggleFavorite(id: number) {
    setFavoriteIds((previous) =>
      previous.includes(id)
        ? previous.filter((favoriteId) => favoriteId !== id)
        : [...previous, id],
    )
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <Navigation favoriteCount={favoriteIds.length} />
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <Routes>
          <Route path="/" element={<CatalogPage products={products} status={status} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />} />
          <Route path="/favorites" element={<FavoritesPage products={products} status={status} favoriteIds={favoriteIds} onToggleFavorite={toggleFavorite} />} />
          <Route path="/products/:id" element={<ProductPage products={products} status={status} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </main>
    </div>
  )
}
