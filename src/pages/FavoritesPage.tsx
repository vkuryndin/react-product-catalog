import type { Product, LoadStatus } from '../types'
import ProductList from '../components/ProductList'
import RequestState from '../components/RequestState'

interface FavoritesPageProps {
  products: Product[]
  status: LoadStatus
  favoriteIds: number[]
  onToggleFavorite: (id: number) => void
}

export default function FavoritesPage({ products, status, favoriteIds, onToggleFavorite }: FavoritesPageProps) {
  const favorites = products.filter((product) => favoriteIds.includes(product.id))
  return (
    <section>
      <h1 className="mb-6 text-3xl font-bold tracking-tight">Избранное</h1>
      {status !== 'success' ? <RequestState status={status} /> : favorites.length === 0 ? (
        <p role="status" className="rounded-xl border border-slate-200 bg-white p-5 text-slate-700">В избранном пока ничего нет</p>
      ) : (
        <ProductList products={favorites} favoriteIds={favoriteIds} onToggleFavorite={onToggleFavorite} />
      )}
    </section>
  )
}
