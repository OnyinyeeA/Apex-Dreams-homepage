import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Navbar from './components/Navbar.jsx'
import Footer from './components/Footer.jsx'
import AgeGate from './components/AgeGate.jsx'
import RequireAdmin from './components/RequireAdmin.jsx'
import { AdminAuthProvider } from './lib/adminAuth.jsx'

import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import OurBitters from './pages/OurBitters.jsx'
import ComingSoon from './pages/ComingSoon.jsx'
import Careers from './pages/Careers.jsx'
import Contact from './pages/Contact.jsx'
import Privacy from './pages/Privacy.jsx'
import Terms from './pages/Terms.jsx'

import AdminLogin from './pages/admin/AdminLogin.jsx'
import AdminDashboard from './pages/admin/AdminDashboard.jsx'

function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

export default function App() {
  const { pathname } = useLocation()
  const isAdminRoute = pathname.startsWith('/admin')

  return (
    <>
      <ScrollToTop />
      {!isAdminRoute && <AgeGate />}
      {!isAdminRoute && <Navbar />}
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/our-bitters" element={<OurBitters />} />
          <Route path="/coming-soon" element={<ComingSoon />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />
          <Route path="/terms" element={<Terms />} />

          {/* Admin — not linked from any public nav, only reachable by direct URL */}
          <Route
            path="/admin/login"
            element={
              <AdminAuthProvider>
                <AdminLogin />
              </AdminAuthProvider>
            }
          />
          <Route
            path="/admin"
            element={
              <AdminAuthProvider>
                <RequireAdmin>
                  <AdminDashboard />
                </RequireAdmin>
              </AdminAuthProvider>
            }
          />
        </Routes>
      </main>
      {!isAdminRoute && <Footer />}
    </>
  )
}
