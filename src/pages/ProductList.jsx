import { useSearchParams } from 'react-router'
import ProductCard from '../components/ProductCard.jsx'
import { fetchProducts } from '../api/productsApi.js'
import { useFetch } from '../hooks/useFetch.js'

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { loading, error, data: products } = useFetch(
    (signal) => fetchProducts(signal),
    [],
  )

  // The URL is the single source of truth for the filters.
  const q = searchParams.get('q') ?? ''
  const category = searchParams.get('category') ?? ''

  // Update one parameter and keep every other one untouched.
  function updateParam(name, value) {
    setSearchParams(
      (prev) => {
        const next = new URLSearchParams(prev)
        if (value) next.set(name, value)
        else next.delete(name)
        return next
      },
      { replace: true },
    )
  }

  if (loading) return <p role="status">Loading products...</p>
  if (error) return <p role="alert">Could not load products: {error.message}</p>

  // Everything below is derived during render, not stored in state.
  const categories = [...new Set(products.map((p) => p.category))].sort()
  const needle = q.trim().toLowerCase()
  const visible = products.filter(
    (p) =>
      (!category || p.category === category) &&
      p.title.toLowerCase().includes(needle),
  )

  return (
    <section>
      <h1>Products</h1>

      <div className="filters">
        <input
          type="search"
          placeholder="Search by title"
          aria-label="Search by title"
          value={q}
          onChange={(e) => updateParam('q', e.target.value)}
        />
        <select
          aria-label="Filter by category"
          value={category}
          onChange={(e) => updateParam('category', e.target.value)}
        >
          <option value="">All categories</option>
          {categories.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      {visible.length === 0 ? (
        <p>No products match your filters.</p>
      ) : (
        <div className="grid">
          {visible.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </section>
  )
}
