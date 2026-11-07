import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router'
import { login } from '../api/authApi.js'
import { useAuth } from '../context/AuthContext.jsx'

export default function Login() {
  const { dispatch } = useAuth()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from?.pathname ?? '/'

  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  async function handleSubmit(event) {
    event.preventDefault()
    setLoading(true)
    setError(null)
    try {
      const user = await login(username, password)
      dispatch({ type: 'LOGGED_IN', payload: user })
      // replace: the login page must not stay in the history.
      navigate(from, { replace: true })
    } catch (err) {
      setError(err.message)
      setLoading(false)
    }
  }

  return (
    <section>
      <h1>Login</h1>
      <form onSubmit={handleSubmit} className="form">
        <label>
          Username
          <input
            type="email"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            required
          />
        </label>
        <label>
          Password
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />
        </label>
        <button type="submit" disabled={loading}>
          {loading ? 'Signing in...' : 'Sign in'}
        </button>
        {loading && <p role="status">Checking credentials...</p>}
        {error && <p role="alert">{error}</p>}
      </form>
    </section>
  )
}
