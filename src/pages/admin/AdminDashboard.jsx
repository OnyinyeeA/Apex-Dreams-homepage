import { useState } from 'react'
import { useAdminAuth } from '../../lib/adminAuth.jsx'
import ProductsTab from './ProductsTab.jsx'
import CareersTab from './CareersTab.jsx'
import ApplicationsTab from './ApplicationsTab.jsx'

const tabs = ['Products', 'Careers', 'Applications']

export default function AdminDashboard() {
  const [tab, setTab] = useState('Products')
  const { signOut, session } = useAdminAuth()

  return (
    <section className="section">
      <div className="container">
        <div className="admin-header">
          <div>
            <span className="section-label">Apex Dreams</span>
            <h1 style={{ fontSize: 'var(--step-2)', margin: 0 }}>Admin Dashboard</h1>
            <p style={{ margin: '0.3rem 0 0' }}>{session?.user?.email}</p>
          </div>
          <button className="btn btn-outline" onClick={signOut}>Sign Out</button>
        </div>

        <div className="admin-tabs">
          {tabs.map((t) => (
            <button
              key={t}
              type="button"
              className={`admin-tab ${tab === t ? 'active' : ''}`}
              onClick={() => setTab(t)}
            >
              {t}
            </button>
          ))}
        </div>

        {tab === 'Products' && <ProductsTab />}
        {tab === 'Careers' && <CareersTab />}
        {tab === 'Applications' && <ApplicationsTab />}
      </div>
    </section>
  )
}
