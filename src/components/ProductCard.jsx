import { Link } from 'react-router'

export default function ProductCard({ product }) {
  return (
    <article className="card">
      <img src={product.thumbnail} alt={product.title} loading="lazy" />
      <h3>
        <Link to={`/products/${product.id}`}>{product.title}</Link>
      </h3>
      <p className="muted">{product.category}</p>
      <p className="price">${product.price}</p>
    </article>
  )
}
