import { Link, NavLink } from 'react-router-dom'

interface NavigationProps {
  favoriteCount: number
}

export default function Navigation({ favoriteCount }: NavigationProps) {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6">
        <Link to="/" className="text-lg font-bold tracking-tight text-slate-900">Каталог товаров</Link>
        <nav aria-label="Основная навигация" className="flex flex-wrap items-center gap-2">
          <NavLink end to="/" className={({ isActive }) => isActive ? 'rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white' : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}>
            Каталог
          </NavLink>
          <NavLink to="/favorites" className={({ isActive }) => isActive ? 'rounded-lg bg-slate-900 px-3 py-2 text-sm font-medium text-white' : 'rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100'}>
            Избранное <span aria-live="polite">({favoriteCount})</span>
          </NavLink>
        </nav>
      </div>
    </header>
  )
}
