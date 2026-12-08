import { useState } from 'react'
import type { Product, LoadStatus } from '../types'
import ProductList from '../components/ProductList'
import SearchForm from '../components/SearchForm'
import RequestState from '../components/RequestState'

interface CatalogPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function CatalogPage({ products, status, favoriteIds, onToggleFavorite }: CatalogPageProps) {
  const [query, setQuery] = useState('')
  const filteredProducts = products.filter((product) => product.title.toLowerCase().includes(query.toLowerCase()))

  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Каталог</h1>
      {status !== 'success' ? <RequestState status={status} /> : (
        <>
          <SearchForm onSearch={setQuery} onReset={() => setQuery('')} />
          {filteredProducts.length === 0 ? (
            <p role="status" className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700">Ничего не найдено</p>
          ) : (
            <>
              <p role="status" className="mb-4 text-sm text-slate-600">Товаров: {filteredProducts.length}</p>
              <ProductList products={filteredProducts} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
            </>
          )}
        </>
      )}
    </section>
  )
}
