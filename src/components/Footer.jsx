import { Link } from 'react-router-dom'

const social = [
  { label: 'Instagram', href: 'https://instagram.com' },
  { label: 'Facebook', href: 'https://facebook.com' },
  { label: 'LinkedIn', href: 'https://linkedin.com' },
]

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <div className="brand" style={{ marginBottom: '1rem' }}>
              <img src="/images/logo.jpeg" alt="Apex Dreams Ltd" />
              <span className="brand-text">
                Apex Dreams Ltd
                <small>Building Value. Delivering Excellence.</small>
              </span>
            </div>
            <p style={{ maxWidth: '32ch' }}>
              A Nigerian beverage company building distinctive brands,
              beginning with RootMax Bitters.
            </p>
            <div className="footer-social" style={{ display: 'flex', gap: '0.9rem', marginTop: '1rem' }}>
              {social.map((s) => (
                <a key={s.label} href={s.href} target="_blank" rel="noreferrer" aria-label={s.label}>
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          <div>
            <h5>Quick Links</h5>
            <Link to="/">Home</Link>
            <Link to="/our-bitters">Our Bitters</Link>
            <Link to="/about">About Apex</Link>
            <Link to="/coming-soon">Coming Soon</Link>
            <Link to="/careers">Careers</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div>
            <h5>Our Products</h5>
            <Link to="/our-bitters">RootMax Bitters</Link>
            <Link to="/coming-soon">Coming Soon</Link>
          </div>

          <div>
            <h5>Contact Us</h5>
            <p>hello@apexdreamsltd.com</p>
            <p>+234 (0) 800 000 0000</p>
            <p>Lagos, Nigeria</p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>&copy; {new Date().getFullYear()} Apex Dreams Ltd. All rights reserved.</span>
          <span style={{ display: 'flex', gap: '1rem' }}>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/terms">Terms &amp; Conditions</Link>
          </span>
        </div>
        <div className="footer-bottom" style={{ marginTop: '0.5rem', borderTop: 'none', paddingTop: 0 }}>
          <span>RootMax Bitters is an alcoholic beverage. Please drink responsibly. 18+ only.</span>
        </div>
      </div>
    </footer>
  )
}
