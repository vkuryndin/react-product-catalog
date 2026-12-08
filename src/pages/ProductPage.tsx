import { Link, useParams } from 'react-router-dom'
import type { Product, LoadStatus } from '../types'
import RequestState from '../components/RequestState'

interface ProductPageProps {
  products: Product[]
  status: LoadStatus
}

export default function ProductPage({ products, status }: ProductPageProps) {
  const { id } = useParams()
  const product = products.find((item) => String(item.id) === id)

  if (status !== 'success') {
    return <RequestState status={status} />
  }

  if (!product) {
    return (
      <section className="rounded-xl border border-slate-200 bg-white p-6">
        <h1 className="mb-4 text-2xl font-bold">Товар не найден</h1>
        <Link to="/" className="font-medium text-blue-700 hover:underline">Вернуться в каталог</Link>
      </section>
    )
  }

  return (
    <section className="max-w-2xl">
      <Link to="/" className="mb-5 inline-block font-medium text-blue-700 hover:underline">← В каталог</Link>
      <article className="rounded-xl border border-slate-200 bg-white p-6 sm:p-8">
        <h1 className="mb-6 break-words text-3xl font-bold tracking-tight">{product.title}</h1>
        <dl className="space-y-4">
          <div>
            <dt className="text-sm text-slate-600">Категория</dt>
            <dd className="break-words font-medium">{product.category}</dd>
          </div>
          <div>
            <dt className="text-sm text-slate-600">Цена</dt>
            <dd className="text-2xl font-bold">{product.price}</dd>
          </div>
        </dl>
      </article>
    </section>
  )
}
