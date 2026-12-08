import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6">
      <p className="mb-2 text-sm font-semibold text-slate-500">404</p>
      <h1 className="mb-4 text-2xl font-bold">Маршрут не найден</h1>
      <Link to="/" className="font-medium text-blue-700 hover:underline">Вернуться в каталог</Link>
    </section>
  )
}
