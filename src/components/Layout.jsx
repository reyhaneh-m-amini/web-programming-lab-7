import { Outlet } from 'react-router'
import NavBar from './NavBar.jsx'
import { useLocalStorage } from '../hooks/useLocalStorage.js'

export default function Layout() {
  // Called once here: separate calls of the hook would not share state.
  const [theme, setTheme] = useLocalStorage('shop-theme', 'light')

  return (
    <div className={`app theme-${theme}`}>
      <NavBar
        theme={theme}
        onToggleTheme={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      />
      <main className="content">
        <Outlet />
      </main>
      <footer className="footer">Web Programming - Assignment 7</footer>
    </div>
  )
}
