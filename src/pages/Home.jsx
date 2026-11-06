import { Link } from 'react-router'

export default function Home() {
  return (
    <section>
      <h1>Welcome to the Online Shop</h1>
      <p>Browse our catalogue, filter it, and share the filtered view by link.</p>
      <Link to="/products">Browse products</Link>
    </section>
  )
}
