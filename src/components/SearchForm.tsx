import { useState } from 'react'
import type { FormEvent } from 'react'

interface SearchFormProps {
  onSearch: (query: string) => void
  onReset: () => void
}

export default function SearchForm({ onSearch, onReset }: SearchFormProps) {
  const [value, setValue] = useState('')
  const [error, setError] = useState('')

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const query = value.trim()
    if (query.length === 0) {
      setError('Введите название товара')
      return
    }
    if (query.length === 1) {
      setError('Введите минимум 2 символа')
      return
    }
    setError('')
    onSearch(query)
  }

  function handleReset() {
    setValue('')
    setError('')
    onReset()
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="mb-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-5">
      <label htmlFor="product-search" className="mb-2 block text-sm font-medium">Поиск по названию</label>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
        <div className="min-w-0 flex-1">
          <input
            id="product-search"
            type="search"
            value={value}
            onChange={(event) => setValue(event.target.value)}
            placeholder="Введите название"
            aria-invalid={Boolean(error)}
            aria-describedby={error ? 'search-error' : undefined}
            className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-base outline-none focus:border-blue-600 focus:ring-2 focus:ring-blue-200"
          />
          {error && <p id="search-error" role="alert" className="mt-2 text-sm text-red-700">{error}</p>}
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="submit" className="rounded-lg bg-blue-700 px-5 py-2.5 font-medium text-white hover:bg-blue-800">Найти</button>
          <button type="button" onClick={handleReset} className="rounded-lg border border-slate-300 px-4 py-2.5 font-medium text-slate-700 hover:bg-slate-100">Сбросить</button>
        </div>
      </div>
    </form>
  )
}
