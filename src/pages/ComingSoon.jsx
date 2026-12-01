import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient.js'

export default function ComingSoon() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'coming_soon')
        .order('display_order', { ascending: true })
      if (!error) setProducts(data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Coming Soon</span>
          <h1 style={{ maxWidth: '20ch' }}>More brands. More experiences.</h1>
          <p className="lead" style={{ maxWidth: '62ch' }}>
            RootMax is only the beginning. Apex Dreams is working towards
            expanding its beverage portfolio with additional brands across
            alcoholic and non-alcoholic categories — each developed with
            the same philosophy that guides RootMax.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <p className="lead" style={{ fontFamily: 'var(--font-display)', fontStyle: 'italic', maxWidth: '46ch' }}>
            Distinctive identity. Thoughtful development. Quality. Value. Excellence.
          </p>

          {loading ? null : products.length === 0 ? (
            <div className="empty-state" style={{ marginTop: '2rem' }}>
              <p style={{ margin: 0 }}>
                We're not ready to share details yet — follow Apex Dreams on
                social media to be the first to know when our next brand is
                announced.
              </p>
            </div>
          ) : (
            <div className="icon-feature-grid cols-3" style={{ marginTop: '2rem' }}>
              {products.map((p) => (
                <div className="icon-feature job-card" key={p.id}>
                  <h4>{p.name}</h4>
                  {p.tagline && <p style={{ color: 'var(--gold-300)', fontStyle: 'italic' }}>{p.tagline}</p>}
                  <p>{p.description}</p>
                </div>
              ))}
            </div>
          )}

          <div className="btn-row" style={{ marginTop: '2.5rem' }}>
            <Link to="/contact" className="btn btn-gold">Get in Touch</Link>
            <Link to="/our-bitters" className="btn btn-outline">Explore RootMax</Link>
          </div>
        </div>
      </section>
    </>
  )
}
