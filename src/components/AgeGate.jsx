import { useEffect, useState } from 'react'

const STORAGE_KEY = 'apexdreams_age_verified'

export default function AgeGate() {
  const [status, setStatus] = useState('checking') // checking | ask | verified | blocked

  useEffect(() => {
    const stored = sessionStorage.getItem(STORAGE_KEY)
    setStatus(stored === 'yes' ? 'verified' : 'ask')
  }, [])

  useEffect(() => {
    document.body.style.overflow = status === 'ask' || status === 'blocked' ? 'hidden' : ''
  }, [status])

  if (status === 'checking' || status === 'verified') return null

  const confirmAge = () => {
    sessionStorage.setItem(STORAGE_KEY, 'yes')
    setStatus('verified')
  }

  return (
    <div className="age-gate" role="dialog" aria-modal="true" aria-label="Age verification">
      <div className="age-gate-card">
        <img src="/images/logo.jpeg" alt="Apex Dreams Ltd" />
        {status === 'ask' && (
          <>
            <h3>Are you 18 or older?</h3>
            <p>
              RootMax Bitters is an alcoholic beverage. You must be of legal
              drinking age in your country to enter this site.
            </p>
            <div className="age-gate-actions">
              <button className="btn btn-gold" onClick={confirmAge}>Yes, I am 18+</button>
              <button className="btn btn-outline" onClick={() => setStatus('blocked')}>No</button>
            </div>
          </>
        )}
        {status === 'blocked' && (
          <div className="age-gate-blocked">
            <h3>Access restricted</h3>
            <p>
              This site contains information about an alcoholic beverage and
              is only intended for visitors of legal drinking age. Please
              come back when you meet the age requirement in your country.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
