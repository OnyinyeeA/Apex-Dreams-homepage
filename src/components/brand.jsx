import React from 'react'
import { Link } from 'react-router-dom'

function brand() {
  return (
    <div>
        <Link to="/" className="brand" style={{ marginBottom: '1rem' }}>
            <img src="/images/logo.jpeg" alt="Apex Dreams Ltd" />
            <span className="brand-text">
                Apex Dreams Ltd
                <small>Building Value. Delivering Excellence.</small>
            </span>
        </Link>
    </div>
  )
}

export default brand