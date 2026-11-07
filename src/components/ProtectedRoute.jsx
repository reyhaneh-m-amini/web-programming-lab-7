import { Navigate, useLocation } from 'react-router'
import { useAuth } from '../context/AuthContext.jsx'

// UX only: this hides a page, it does not protect any data (see README).
export default function ProtectedRoute({ children }) {
  const { user } = useAuth()
  const location = useLocation()

  if (!user) {
    return <Navigate to="/login" replace state={{ from: location }} />
  }
  return children
}
