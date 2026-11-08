import { NavLink } from 'react-router'
import { useCartStore } from '../store/cartStore.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function NavBar({ theme, onToggleTheme }) {
  const { user, dispatch } = useAuth()
  // Selector returns a primitive, so the bar re-renders only when the count changes.
  const count = useCartStore((s) => s.items.reduce((n, item) => n + item.quantity, 0))

  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        Online Shop
      </NavLink>
      <nav>
        <NavLink to="/" end>
          Home
        </NavLink>
        <NavLink to="/products">Products</NavLink>
        <NavLink to="/cart">Cart ({count})</NavLink>
        <button type="button" onClick={onToggleTheme}>
          {theme === 'light' ? 'Dark mode' : 'Light mode'}
        </button>
        {user ? (
          <>
            <span className="user">{user.username}</span>
            <button type="button" onClick={() => dispatch({ type: 'LOGGED_OUT' })}>
              Logout
            </button>
          </>
        ) : (
          <NavLink to="/login">Login</NavLink>
        )}
      </nav>
    </header>
  )
}
