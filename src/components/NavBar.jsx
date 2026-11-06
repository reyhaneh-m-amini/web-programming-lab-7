import { NavLink } from 'react-router'

export default function NavBar() {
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
      </nav>
    </header>
  )
}
