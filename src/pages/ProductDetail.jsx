import { Link, useNavigate, useParams } from 'react-router'
import { fetchProduct } from '../api/productsApi.js'
import { useCartStore } from '../store/cartStore.js'
import { useFetch } from '../hooks/useFetch.js'

export default function ProductDetail() {
  // useParams always returns strings, even for a numeric-looking id.
  const { id } = useParams()
  const navigate = useNavigate()
  const addItem = useCartStore((s) => s.addItem)
  const { loading, error, data: product } = useFetch(
    (signal) => fetchProduct(id, signal),
    [id],
  )

  const nextId = Number(id) + 1

  let body
  if (loading) {
    body = <p role="status">Loading product...</p>
  } else if (error) {
    body =
      error.status === 404 ? (
        <p role="alert">Product not found: there is no product with id {id}.</p>
      ) : (
        <p role="alert">Could not load the product: {error.message}</p>
      )
  } else {
    body = (
      <article className="detail">
        <img src={product.thumbnail} alt={product.title} />
        <div>
          <h1>{product.title}</h1>
          <p>{product.description}</p>
          <p className="muted">Category: {product.category}</p>
          <p className="price">${product.price}</p>
          <button type="button" onClick={() => addItem(product)}>
            Add to cart
          </button>
        </div>
      </article>
    )
  }

  return (
    <section>
      <div className="toolbar">
        <button type="button" onClick={() => navigate('/products')}>
          Back
        </button>
        {Number.isInteger(nextId) && (
          <Link to={`/products/${nextId}`}>Next product</Link>
        )}
      </div>
      {body}
    </section>
  )
}
