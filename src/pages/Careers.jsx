import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient.js'

export default function Careers() {
  const [jobs, setJobs] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      const { data, error } = await supabase
        .from('job_openings')
        .select('*')
        .eq('status', 'open')
        .order('created_at', { ascending: false })
      if (!error) setJobs(data ?? [])
      setLoading(false)
    }
    load()
  }, [])

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Careers</span>
          <h1 style={{ maxWidth: '18ch' }}>Build the next generation of Apex Dreams with us</h1>
          <p className="lead" style={{ maxWidth: '58ch' }}>
            We're building more than products — we're building a team.
            If you want to help create distinctive, high-quality beverage
            brands, take a look at our current openings below.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {loading ? null : jobs.length === 0 ? (
            <div className="empty-state">
              <p style={{ margin: 0 }}>
                We don't have any open positions right now, but we're
                growing. Check back soon, or reach out via our{' '}
                <Link to="/contact" style={{ color: 'var(--gold-300)' }}>Contact page</Link>{' '}
                to introduce yourself.
              </p>
            </div>
          ) : (
            jobs.map((j) => (
              <div className="job-card" key={j.id}>
                <div className="job-card-head">
                  <div>
                    <h3>{j.title}</h3>
                    <span className="job-meta">
                      {[j.department, j.location, j.employment_type].filter(Boolean).join(' · ')}
                    </span>
                  </div>
                </div>
                {j.description && <p>{j.description}</p>}
                {j.requirements && (
                  <>
                    <h4 style={{ fontSize: 'var(--step--1)', color: 'var(--gold-300)' }}>Requirements</h4>
                    <p style={{ whiteSpace: 'pre-line' }}>{j.requirements}</p>
                  </>
                )}
                <Link to="/contact" className="btn btn-outline">Apply Now</Link>
              </div>
            ))
          )}
        </div>
      </section>
    </>
  )
}
