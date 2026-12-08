import { Link } from 'react-router-dom'
import type { Product } from '../types'

interface ProductCardProps {
  product: Product
  isFavorite: boolean
  onToggleFavorite: (id: number) => void
}

export default function ProductCard({ product, isFavorite, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <p className="mb-2 break-words text-sm text-slate-600">{product.category}</p>
      <h2 className="mb-3 break-words text-lg font-semibold leading-snug">
        <Link to={`/products/${product.id}`} className="text-slate-900 hover:text-blue-700 hover:underline">{product.title}</Link>
      </h2>
      <p className="mb-5 text-xl font-semibold">{product.price}</p>
      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <Link to={`/products/${product.id}`} className="text-sm font-medium text-blue-700 hover:underline">Подробнее</Link>
        <button
          type="button"
          onClick={() => onToggleFavorite(product.id)}
          className={isFavorite ? 'max-w-full rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm font-medium text-red-700 hover:bg-red-100' : 'max-w-full rounded-lg border border-blue-200 bg-blue-50 px-3 py-2 text-sm font-medium text-blue-700 hover:bg-blue-100'}
        >
          {isFavorite ? 'Удалить из избранного' : 'В избранное'}
        </button>
      </div>
    </article>
  )
}
