import { Link } from 'react-router'
import { useCartStore } from '../store/cartStore.js'

export default function Cart() {
  // items is an existing reference; actions are selected one at a time.
  const items = useCartStore((s) => s.items)
  const total = useCartStore((s) =>
    s.items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  )
  const setQuantity = useCartStore((s) => s.setQuantity)
  const removeItem = useCartStore((s) => s.removeItem)
  const clear = useCartStore((s) => s.clear)

  if (items.length === 0) {
    return (
      <section>
        <h1>Your cart</h1>
        <p>Your cart is empty.</p>
        <Link to="/products">Browse products</Link>
      </section>
    )
  }

  return (
    <section>
      <h1>Your cart</h1>
      <ul className="cart-list">
        {items.map((item) => (
          <li key={item.id}>
            <span className="cart-title">{item.title}</span>
            <span>${item.price}</span>
            <span className="qty">
              <button
                type="button"
                aria-label={`Decrease quantity of ${item.title}`}
                onClick={() => setQuantity(item.id, item.quantity - 1)}
              >
                -
              </button>
              {item.quantity}
              <button
                type="button"
                aria-label={`Increase quantity of ${item.title}`}
                onClick={() => setQuantity(item.id, item.quantity + 1)}
              >
                +
              </button>
            </span>
            <button type="button" onClick={() => removeItem(item.id)}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      <p className="total">Total: ${total.toFixed(2)}</p>
      <button type="button" onClick={clear}>
        Clear cart
      </button>
    </section>
  )
}
