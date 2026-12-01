import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import RootDivider from '../components/RootDivider.jsx'
import { supabase } from '../lib/supabaseClient.js'

export default function OurBitters() {
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('products')
        .select('*')
        .eq('status', 'published')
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
          <span className="section-label">Our Bitters</span>
          <h1 style={{ maxWidth: '18ch' }}>RootMax Bitters — a different expression of bitters</h1>
          <p className="lead" style={{ maxWidth: '62ch' }}>
            An alcoholic bitters crafted with selected African botanical and
            root extracts, carefully developed to deliver a distinctive and
            enjoyable bitters experience.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div className="image-frame">
            <img src="/images/bottle-still.jpeg" alt="RootMax Bitters bottle, 200ml, Alc 30%" />
          </div>
          <div>
            <h2 style={{ fontSize: 'var(--step-2)' }}>Rooted in nature. Crafted for excellence.</h2>
            <p className="lead">
              RootMax was born from the idea of creating a bitters brand
              that feels familiar to the Nigerian consumer while offering a
              distinctive identity of its own.
            </p>
            <p>
              Inspired by the rich heritage of African roots and botanicals,
              RootMax brings together selected botanical extracts and
              quality alcohol in a carefully developed bitters formulation.
              Its identity is inspired by the richness of African botanicals
              while its presentation is designed for the modern consumer.
            </p>
            <Link to="/contact" className="btn btn-gold">Become a Distributor</Link>
          </div>
        </div>
      </section>

      <section className="section panel-dark">
        <div className="container">
          <RootDivider className="root-divider--section" />
        </div>
        <div className="container">
          <span className="section-label">What Makes RootMax Distinctive</span>
          <div className="values-list" style={{ marginTop: '2rem' }}>
            <div className="value-row">
              <h4>African botanical inspiration</h4>
              <p>Selected root and botanical extracts form part of the character and identity of the product.</p>
            </div>
            <div className="value-row">
              <h4>Distinctive brand identity</h4>
              <p>RootMax is designed to stand apart from the crowded bitters market through its name, presentation and overall brand experience.</p>
            </div>
            <div className="value-row">
              <h4>Carefully developed formulation</h4>
              <p>Developed with professional expertise and produced through carefully selected manufacturing partners to achieve consistency and quality.</p>
            </div>
            <div className="value-row">
              <h4>Modern, premium presentation</h4>
              <p>RootMax combines the familiar character of bitters with a contemporary presentation designed to appeal across different consumer segments.</p>
            </div>
            <div className="value-row">
              <h4>Quality &amp; consistency</h4>
              <p>From formulation through production and packaging, we are focused on maintaining consistent standards as the brand grows.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container two-col">
          <div>
            <span className="section-label">Ingredients</span>
            <h2 style={{ fontSize: 'var(--step-2)', maxWidth: '18ch' }}>
              Selected African roots and botanicals
            </h2>
            <p>
              The name RootMax reflects the character of the product — a
              brand inspired by roots, botanicals and the natural richness
              associated with traditional bitters, presented through a
              modern beverage brand.
            </p>
          </div>
          <div className="image-frame">
            <img src="/images/botanicals.jpeg" alt="Roots, star anise and botanicals used in RootMax Bitters" />
          </div>
        </div>
      </section>

      {!loading && products.length > 0 && (
        <section className="section panel-dark">
          <div className="container">
            <span className="section-label">More From Apex Dreams</span>
            <h2 style={{ maxWidth: '20ch' }}>Other products in our range</h2>
            <div className="icon-feature-grid cols-3" style={{ marginTop: '2rem' }}>
              {products.map((p) => (
                <div className="icon-feature job-card" key={p.id}>
                  <h4>{p.name}</h4>
                  {p.tagline && <p style={{ color: 'var(--gold-300)', fontStyle: 'italic' }}>{p.tagline}</p>}
                  <p>{p.description}</p>
                  {(p.abv || p.volume) && (
                    <p style={{ fontSize: 'var(--step--1)', color: 'var(--ash-500)' }}>
                      {[p.abv, p.volume].filter(Boolean).join(' · ')}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="coming-soon-strip">
            <p style={{ margin: 0, color: 'var(--bone-200)' }}>
              RootMax is only the beginning — Apex Dreams is building a
              portfolio of beverage brands for Nigeria and beyond.
            </p>
            <Link to="/coming-soon" className="btn btn-outline">See What's Coming</Link>
          </div>
        </div>
      </section>
    </>
  )
}
