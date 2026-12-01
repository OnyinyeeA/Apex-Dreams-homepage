import { Navigate } from 'react-router-dom'
import { useAdminAuth } from '../lib/adminAuth.jsx'

export default function RequireAdmin({ children }) {
  const { session, isAdmin, loading } = useAdminAuth()

  if (loading) {
    return (
      <section className="section">
        <div className="container">
          <p>Checking access…</p>
        </div>
      </section>
    )
  }

  if (!session || !isAdmin) {
    return <Navigate to="/admin/login" replace />
  }

  return children
}
