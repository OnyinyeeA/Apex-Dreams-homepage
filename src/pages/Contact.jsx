import { useState } from 'react'
import { supabase, isSupabaseConfigured } from '../lib/supabaseClient.js'

const businessTypes = ['Distributor', 'Wholesaler', 'Retailer', 'Supermarket', 'Beverage/Drinks Business', 'Other']
const productOptions = ['ROOTMAX Bitters', 'Future Products', 'All Available Products']
const outletRanges = ['1–20', '21–50', '51–100', '100+']

const emptyForm = {
  full_name: '', phone: '', email: '',
  business_name: '', business_address: '', state_lga: '', business_type: '',
  products_interested: [], territory: '', sells_competing_products: '',
  competing_brands: '', outlet_count: '', reason: '', additional_info: '',
}

export default function Contact() {
  const [form, setForm] = useState(emptyForm)
  const [confirmed, setConfirmed] = useState(false)
  const [status, setStatus] = useState('idle') // idle | submitting | done | error
  const [error, setError] = useState('')

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const toggleProduct = (product) => {
    setForm((f) => {
      const already = f.products_interested.includes(product)
      return {
        ...f,
        products_interested: already
          ? f.products_interested.filter((p) => p !== product)
          : [...f.products_interested, product],
      }
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!confirmed) {
      setError('Please confirm the information provided is accurate before submitting.')
      return
    }
    if (!isSupabaseConfigured) {
      setError('This form is not connected to a database yet — see README.md ("Set up Supabase") to enable it.')
      return
    }
    setError('')
    setStatus('submitting')
    const { error: submitError } = await supabase.from('distributor_applications').insert(form)
    if (submitError) {
      setError(submitError.message)
      setStatus('error')
      return
    }
    setStatus('done')
  }

  if (status === 'done') {
    return (
      <section className="section" style={{ minHeight: '60vh', display: 'flex', alignItems: 'center' }}>
        <div className="container" style={{ maxWidth: 560 }}>
          <span className="section-label">Application Received</span>
          <h1 style={{ fontSize: 'var(--step-2)' }}>Thank you for applying</h1>
          <p className="lead">
            We've received your distributor application. Our team will
            review it and reach out to the contact details you provided.
          </p>
        </div>
      </section>
    )
  }

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="section-label">Partner With Us</span>
          <h1 style={{ maxWidth: '18ch' }}>Why Partner With Apex Dreams?</h1>
        </div>
      </section>

      <section className="section section--tight">
        <div className="container">
          <div className="values-list">
            <div className="value-row">
              <h4>Competitive Distributor Discounts</h4>
              <p>Access attractive distributor pricing and volume-based discounts designed to give our partners room to grow.</p>
            </div>
            <div className="value-row">
              <h4>Growing Product Portfolio</h4>
              <p>Become part of the Apex Dreams distribution network and gain access to ROOTMAX and future products as they are introduced.</p>
            </div>
            <div className="value-row">
              <h4>Marketing &amp; Promotional Support</h4>
              <p>Selected distributors may receive marketing materials and promotional support to help drive sales.</p>
            </div>
            <div className="value-row">
              <h4>Business Growth Opportunities</h4>
              <p>Build your distribution business alongside a growing Nigerian consumer-products company.</p>
            </div>
            <div className="value-row">
              <h4>Reliable Partnership</h4>
              <p>We aim to build long-term relationships with distributors, not simply one-off product sales.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section panel-dark">
        <div className="container">
          <span className="section-label">How It Works</span>
          <h2 style={{ maxWidth: '18ch' }}>From application to your first order</h2>
          <div className="step-flow">
            {['Apply', 'We Review', 'We Contact You', 'Approval & Terms', 'Place Your First Order', 'Start Distributing'].map((step, i) => (
              <div className="step-flow-item" key={step}>
                <span className="step-flow-num">{i + 1}</span>
                <span className="label">{step}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container" style={{ maxWidth: 720 }}>
          <span className="section-label">Distributor Application</span>
          <h2 style={{ marginBottom: '0.5rem' }}>Apply to become a distributor</h2>
          <p>Fields marked * are required.</p>

          <form onSubmit={handleSubmit}>
            <div className="form-section-title">Personal Details</div>
            <div className="field">
              <label htmlFor="full_name">Full Name *</label>
              <input id="full_name" name="full_name" value={form.full_name} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="phone">Phone / WhatsApp Number *</label>
              <input id="phone" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="email">Email Address *</label>
              <input id="email" name="email" type="email" value={form.email} onChange={handleChange} required />
            </div>

            <div className="form-section-title">Business Details</div>
            <div className="field">
              <label htmlFor="business_name">Business Name *</label>
              <input id="business_name" name="business_name" value={form.business_name} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="business_address">Business Address *</label>
              <input id="business_address" name="business_address" value={form.business_address} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="state_lga">State / LGA *</label>
              <input id="state_lga" name="state_lga" value={form.state_lga} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>What type of business do you operate? *</label>
              <div className="option-group">
                {businessTypes.map((t) => (
                  <label key={t}>
                    <input
                      type="radio"
                      name="business_type"
                      value={t}
                      checked={form.business_type === t}
                      onChange={handleChange}
                      required
                    />
                    {t}
                  </label>
                ))}
              </div>
            </div>

            <div className="form-section-title">Distribution Details</div>
            <div className="field">
              <label>Which Apex Dreams products are you interested in? *</label>
              <div className="option-group">
                {productOptions.map((p) => (
                  <label key={p}>
                    <input
                      type="checkbox"
                      checked={form.products_interested.includes(p)}
                      onChange={() => toggleProduct(p)}
                    />
                    {p}
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="territory">What area/territory would you like to cover? *</label>
              <input id="territory" name="territory" value={form.territory} onChange={handleChange} required />
            </div>
            <div className="field">
              <label>Do you currently distribute or sell similar/competing products? *</label>
              <div className="option-group">
                {['Yes', 'No'].map((v) => (
                  <label key={v}>
                    <input
                      type="radio"
                      name="sells_competing_products"
                      value={v}
                      checked={form.sells_competing_products === v}
                      onChange={handleChange}
                      required
                    />
                    {v}
                  </label>
                ))}
              </div>
            </div>
            <div className="field">
              <label htmlFor="competing_brands">If yes, please state the main brands/products</label>
              <input id="competing_brands" name="competing_brands" value={form.competing_brands} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="outlet_count">How many retail outlets/customers do you currently supply?</label>
              <select id="outlet_count" name="outlet_count" value={form.outlet_count} onChange={handleChange}>
                <option value="">Select a range</option>
                {outletRanges.map((r) => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
            <div className="field">
              <label htmlFor="reason">Why would you like to partner with Apex Dreams? *</label>
              <textarea id="reason" name="reason" rows="3" value={form.reason} onChange={handleChange} required />
            </div>
            <div className="field">
              <label htmlFor="additional_info">Additional Information / Message</label>
              <textarea id="additional_info" name="additional_info" rows="3" value={form.additional_info} onChange={handleChange} />
            </div>

            <label className="checkbox-confirm">
              <input type="checkbox" checked={confirmed} onChange={(e) => setConfirmed(e.target.checked)} />
              I confirm that the information provided is accurate and understand that submitting this application does not automatically guarantee distributor appointment.
            </label>

            {error && <p style={{ color: '#e0a15c' }}>{error}</p>}

            <button className="btn btn-gold" type="submit" disabled={status === 'submitting'}>
              {status === 'submitting' ? 'Submitting…' : 'Submit Application'}
            </button>
          </form>
        </div>
      </section>
    </>
  )
}
