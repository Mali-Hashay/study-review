import { Navigate } from 'react-router'
import { Spinner } from '../components/Spinner.jsx'
import { useAuth } from './useAuth.js'

export function RequireAuth({ children }) {
  const { user, checking } = useAuth()

  if (checking) return <Spinner />
  if (!user) return <Navigate to="/login" replace />

  return children
}
