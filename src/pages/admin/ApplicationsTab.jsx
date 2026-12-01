import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient.js'

export default function ApplicationsTab() {
  const [applications, setApplications] = useState([])
  const [loading, setLoading] = useState(true)
  const [openId, setOpenId] = useState(null)

  useEffect(() => {
    const load = async () => {
      setLoading(true)
      const { data, error } = await supabase
        .from('distributor_applications')
        .select('*')
        .order('created_at', { ascending: false })
      if (!error) setApplications(data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <div className="admin-panel">
      <h3>Distributor Applications</h3>
      {loading ? (
        <p>Loading…</p>
      ) : applications.length === 0 ? (
        <p>No applications submitted yet.</p>
      ) : (
        <div className="admin-table">
          {applications.map((a) => (
            <div className="admin-application" key={a.id}>
              <button
                className="admin-application-summary"
                onClick={() => setOpenId(openId === a.id ? null : a.id)}
              >
                <div>
                  <strong>{a.full_name}</strong> — {a.business_name}
                  <div style={{ color: 'var(--ash-400)', fontSize: 'var(--step--1)' }}>
                    {new Date(a.created_at).toLocaleDateString()} · {a.business_type} · {a.state_lga}
                  </div>
                </div>
                <span>{openId === a.id ? '−' : '+'}</span>
              </button>
              {openId === a.id && (
                <div className="admin-application-detail">
                  <p><strong>Phone:</strong> {a.phone}</p>
                  <p><strong>Email:</strong> {a.email}</p>
                  <p><strong>Business Address:</strong> {a.business_address}</p>
                  <p><strong>State / LGA:</strong> {a.state_lga}</p>
                  <p><strong>Business Type:</strong> {a.business_type}</p>
                  <p><strong>Products Interested:</strong> {(a.products_interested || []).join(', ')}</p>
                  <p><strong>Territory:</strong> {a.territory}</p>
                  <p><strong>Sells Competing Products:</strong> {a.sells_competing_products}</p>
                  {a.competing_brands && <p><strong>Competing Brands:</strong> {a.competing_brands}</p>}
                  {a.outlet_count && <p><strong>Retail Outlets Supplied:</strong> {a.outlet_count}</p>}
                  <p><strong>Reason for Partnering:</strong> {a.reason}</p>
                  {a.additional_info && <p><strong>Additional Info:</strong> {a.additional_info}</p>}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
