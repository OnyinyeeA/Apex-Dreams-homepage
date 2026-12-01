import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient.js'

const emptyForm = {
  title: '', department: '', location: '', employment_type: 'Full-time',
  description: '', requirements: '', status: 'open',
}

export default function CareersTab() {
  const [jobs, setJobs] = useState([])
  const [form, setForm] = useState(emptyForm)
  const [editingId, setEditingId] = useState(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    setLoading(true)
    const { data, error: loadError } = await supabase
      .from('job_openings')
      .select('*')
      .order('created_at', { ascending: false })
    if (!loadError) setJobs(data ?? [])
    setLoading(false)
  }

  useEffect(() => { load() }, [])

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const { error: saveError } = editingId
      ? await supabase.from('job_openings').update(form).eq('id', editingId)
      : await supabase.from('job_openings').insert(form)
    setSaving(false)
    if (saveError) { setError(saveError.message); return }
    setForm(emptyForm)
    setEditingId(null)
    load()
  }

  const handleEdit = (j) => {
    setEditingId(j.id)
    setForm({
      title: j.title ?? '', department: j.department ?? '', location: j.location ?? '',
      employment_type: j.employment_type ?? 'Full-time', description: j.description ?? '',
      requirements: j.requirements ?? '', status: j.status ?? 'open',
    })
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const handleCancel = () => { setEditingId(null); setForm(emptyForm) }

  const handleDelete = async (id) => {
    if (!window.confirm('Delete this job opening? This cannot be undone.')) return
    const { error: deleteError } = await supabase.from('job_openings').delete().eq('id', id)
    if (!deleteError) load()
  }

  return (
    <div className="admin-panel">
      <form className="admin-form" onSubmit={handleSubmit}>
        <h3>{editingId ? 'Edit Job Opening' : 'Post New Job Opening'}</h3>
        <div className="admin-form-grid">
          <div className="field">
            <label htmlFor="j-title">Job Title *</label>
            <input id="j-title" name="title" value={form.title} onChange={handleChange} required />
          </div>
          <div className="field">
            <label htmlFor="j-department">Department</label>
            <input id="j-department" name="department" value={form.department} onChange={handleChange} />
          </div>
          <div className="field">
            <label htmlFor="j-location">Location</label>
            <input id="j-location" name="location" value={form.location} onChange={handleChange} placeholder="e.g. Lagos, Nigeria" />
          </div>
          <div className="field">
            <label htmlFor="j-type">Employment Type</label>
            <select id="j-type" name="employment_type" value={form.employment_type} onChange={handleChange}>
              <option>Full-time</option>
              <option>Part-time</option>
              <option>Contract</option>
              <option>Internship</option>
            </select>
          </div>
          <div className="field">
            <label htmlFor="j-status">Status</label>
            <select id="j-status" name="status" value={form.status} onChange={handleChange}>
              <option value="open">Open — visible on Careers page</option>
              <option value="closed">Closed — hidden</option>
            </select>
          </div>
        </div>
        <div className="field">
          <label htmlFor="j-description">Description</label>
          <textarea id="j-description" name="description" rows="3" value={form.description} onChange={handleChange} />
        </div>
        <div className="field">
          <label htmlFor="j-requirements">Requirements</label>
          <textarea id="j-requirements" name="requirements" rows="3" value={form.requirements} onChange={handleChange} placeholder="One requirement per line" />
        </div>
        {error && <p style={{ color: '#e0a15c' }}>{error}</p>}
        <div className="btn-row">
          <button className="btn btn-gold" type="submit" disabled={saving}>
            {saving ? 'Saving…' : editingId ? 'Update Job' : 'Post Job'}
          </button>
          {editingId && (
            <button type="button" className="btn btn-outline" onClick={handleCancel}>Cancel</button>
          )}
        </div>
      </form>

      <h3 style={{ marginTop: '2.5rem' }}>All Job Openings</h3>
      {loading ? (
        <p>Loading…</p>
      ) : jobs.length === 0 ? (
        <p>No job openings yet — post your first one above.</p>
      ) : (
        <div className="admin-table">
          {jobs.map((j) => (
            <div className="admin-row" key={j.id}>
              <div>
                <strong>{j.title}</strong>
                <span className={`status-pill status-${j.status}`}>{j.status}</span>
              </div>
              <div className="btn-row">
                <button className="btn btn-outline" onClick={() => handleEdit(j)}>Edit</button>
                <button className="btn btn-outline" onClick={() => handleDelete(j.id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
